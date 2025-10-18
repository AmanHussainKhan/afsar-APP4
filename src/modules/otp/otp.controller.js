// src/modules/otp/otp.controller.js
const redisClient = require("../../config/redis");
const { generateOtp } = require("../../utils/services/otp");
const { sendSms } = require("../../utils/services/smsService");

// TTL in seconds (e.g., 5 minutes)
const OTP_TTL = 5 * 60;

exports.sendOtp = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone)
      return res.status(400).json({ message: "Phone number required" });

    const otp = generateOtp();

    // Save OTP in Redis with TTL
    await redisClient.setEx(`otp:${phone}`, OTP_TTL, otp);

    // Send OTP (SMS)
    await sendSms(phone, `Your OTP is: ${otp}`);

    res.status(200).json({ message: "OTP sent successfully", ttl: OTP_TTL });
  } catch (error) {
    console.error("Send OTP error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;
    if (!phone || !otp)
      return res.status(400).json({ message: "Phone and OTP are required" });

    const storedOtp = await redisClient.get(`otp:${phone}`);

    if (!storedOtp)
      return res.status(400).json({ message: "OTP expired or not found" });
    if (storedOtp !== otp)
      return res.status(400).json({ message: "Invalid OTP" });

    // OTP verified → delete from Redis to prevent reuse
    await redisClient.del(`otp:${phone}`);

    res.status(200).json({ message: "OTP verified successfully" });
  } catch (error) {
    console.error("Verify OTP error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
