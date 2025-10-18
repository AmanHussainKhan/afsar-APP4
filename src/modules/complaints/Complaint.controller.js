// controllers/complaint.controller.js

const { Op } = require("sequelize");
const Complaint = require("../../models/Complaint");
const ComplaintPhoto = require("../../models/ComplaintPhoto");
const redisClient = require("../../config/redis"); // optional cache
const { uploadFilesToS3 } = require("../../utils/s3Service"); // assume you have S3 utils

exports.createComplaint = async (req, res) => {
  try {
    const { userId, title, description, latitude, longitude } = req.body;
    const files = req.files; // multer multiple upload middleware

    // Validations
    if (!userId || !title)
      return res
        .status(400)
        .json({ message: "User ID and title are required" });

    if (files.length > 10)
      return res.status(400).json({ message: "Maximum 10 photos allowed" });

    // Create complaint
    const complaint = await Complaint.create({
      userId,
      title,
      description,
      latitude,
      longitude,
    });

    // Upload photos to S3 and save URLs
    if (files && files.length > 0) {
      const uploadedUrls = await uploadFilesToS3(files); // returns array of URLs
      const photoPromises = uploadedUrls.map((url) =>
        ComplaintPhoto.create({ complaintId: complaint.id, photoUrl: url })
      );
      await Promise.all(photoPromises);
    }

    res.status(201).json({
      message: "Complaint filed successfully",
      complaintId: complaint.id,
    });
  } catch (err) {
    console.error("Error creating complaint:", err);
    res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

exports.getComplaints = async (req, res) => {
  try {
    // Query params
    const {
      page = 1, // Default page
      limit = 10, // Default results per page
      region, // Filter by region or area
      userId, // Filter by specific user
      status, // e.g., pending/resolved
      startDate,
      endDate,
      keyword, // search in title/description
    } = req.query;

    const offset = (page - 1) * limit;

    // Build filter conditions
    const where = {};

    if (region) where.region = region; // assuming complaint has region field
    if (userId) where.userId = userId;
    if (status) where.status = status;

    if (startDate && endDate) {
      where.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)],
      };
    } else if (startDate) {
      where.createdAt = { [Op.gte]: new Date(startDate) };
    } else if (endDate) {
      where.createdAt = { [Op.lte]: new Date(endDate) };
    }

    if (keyword) {
      where[Op.or] = [
        { title: { [Op.like]: `%${keyword}%` } },
        { description: { [Op.like]: `%${keyword}%` } },
      ];
    }

    // Fetch complaints with photos
    const { rows, count } = await Complaint.findAndCountAll({
      where,
      include: [
        { model: ComplaintPhoto, as: "photos", attributes: ["photoUrl"] },
      ],
      order: [["createdAt", "DESC"]],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    return res.status(200).json({
      success: true,
      total: count,
      page: parseInt(page),
      perPage: parseInt(limit),
      complaints: rows,
    });
  } catch (err) {
    console.error("Error fetching complaints:", err);
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};
