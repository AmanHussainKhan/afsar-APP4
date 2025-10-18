// routes/complaint.routes.js
const express = require("express");
const router = express.Router();
const { createComplaint } = require("../complaints/Complaint.controller");
const multer = require("multer");

const storage = multer.memoryStorage(); // keep in memory for S3 upload
const upload = multer({ storage });

router.post("/file-complaint", upload.array("photos", 10), createComplaint);

module.exports = router;
