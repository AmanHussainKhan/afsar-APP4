// src/utils/otp.js
const crypto = require("crypto");

const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
};

module.exports = { generateOtp };
