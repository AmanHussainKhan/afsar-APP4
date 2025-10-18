// src/modules/otp/otp.routes.js
const express = require("express");
const router = express.Router();
const { sendOtp, verifyOtp } = require("./otp.controller");

router.post("/send", sendOtp);
router.post("/verify", verifyOtp);

module.exports = router;
