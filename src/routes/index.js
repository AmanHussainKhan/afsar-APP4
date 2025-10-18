// routes/index.js placeholder

const express = require("express");
const router = express.Router();

// Import module routes

const authRoutes = require("../modules/auth/auth.routes");
const officeRoutes = require("../modules/office/office.routes");
const verificationAadhaar = require("../modules/verification/verification.routes");
const otpRoutes = require("../modules/otp/otp.routes");
// const uploadPhotos = require("../modules/camera/camera.routes");

// const employeeRoutes = require("../modules/employee/employee.routes");

// Use module routes

router.use("/auth", authRoutes);

router.use("/office", officeRoutes);

router.use("/verification", verificationAadhaar);

router.use("/otp", otpRoutes);

// router.use("/upload", uploadPhotos);

// You can add more modules later

module.exports = router;
