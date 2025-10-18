const axios = require("axios");
const DummyId  = require("../../models/DummyId");
const sequalize = require("../../models/index");

exports.validateAadhaar = async (req, res) => {
  try {
    const { aadhaar } = req.body;
    
    if (!aadhaar) {
      return res.status(400).json({
        success: false,
        message: "Aadhaar is required",
      });
    }
    const trimmed = aadhaar.toString().trim();

    if (!/^\d{12}$/.test(trimmed)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Aadhaar format. Must be 12 digits.",
      });
    }

    // Call external eKYC API

    // const eKycResponse = await axios.post(
    //   'https://ekyc.aiwati.com/api/v1/aadhar/validate',
    //   { aadhar: trimmed },
    //   {
    //     headers: { 'x-api-key': process.env.EKYC_API_KEY },
    //     timeout: 30000
    //   }
    // );

    // 2️⃣ Fetch from dummy table
    const record = await DummyId.findOne({ where: { aadhaarNumber: trimmed } });
    

    if (!record) {
      return res
        .status(404)
        .json({ success: false, message: "Aadhaar not found in our records" });
    }

    // 3️⃣ Return the full record (except maybe sensitive fields)
    const responseData = {
      aadhaarNumber: record.aadhaarNumber,
      panNumber: record.panNumber,
      name: record.name,
      fatherName: record.fatherName,
      dateOfBirth: record.dateOfBirth,
      gender: record.gender,
      phone: record.phone,
      address: record.address,
      photo: record.photo,
    };

    return res.status(200).json({ success: true, data: responseData });
  } catch (error) {
    console.error("Aadhaar validation error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
    console.log("seeeeeeeeeeee---------",DummyId)
  }
};

exports.validatePan = async (req, res) => {
  try {
    const { panNumber } = req.body;

    if (!panNumber) {
      return res.status(400).json({
        success: false,
        message: "PAN is required",
      });
    }
    const trimmed = panNumber.toString().trim();
if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(trimmed)) {
  return res.status(400).json({
    success: false,
    message: "Invalid PAN format. Must be 5 letters, 4 digits, and 1 letter (e.g., ABCDE1234F).",
  });
}

    // Call external eKYC API

    // const eKycResponse = await axios.post(
    //   'https://ekyc.aiwati.com/api/v1/aadhar/validate',
    //   { aadhar: trimmed },
    //   {
    //     headers: { 'x-api-key': process.env.EKYC_API_KEY },
    //     timeout: 30000
    //   }
    // );

    // 2️⃣ Fetch from dummy table
    const record = await DummyId.findOne({ where: { panNumber: trimmed } });
    

    if (!record) {
      return res
        .status(404)
        .json({ success: false, message: "PAN not found in our records" });
    }

    // 3️⃣ Return the full record (except maybe sensitive fields)
    const responseData = {
      aadhaarNumber: record.aadhaarNumber,
      panNumber: record.panNumber,
      name: record.name,
      fatherName: record.fatherName,
      dateOfBirth: record.dateOfBirth,
      gender: record.gender,
      phone: record.phone,
      address: record.address,
      photo: record.photo,
    };

    return res.status(200).json({ success: true, data: responseData });
  } catch (error) {
    console.error("PAN validation error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
    console.log("seeeeeeeeeeee---------",DummyId)
  }
};

