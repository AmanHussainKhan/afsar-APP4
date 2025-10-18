// src/utils/services/smsService.js
const axios = require("axios");
require("dotenv").config();

const sendSms = async (to, message) => {
  try {
    const response = await axios.get("https://www.fast2sms.com/dev/bulkV2", {
      params: {
        route: "v3",
        sender_id: "FSTSMS",
        message,
        language: "english",
        flash: 0,
        numbers: to
      },
      headers: {
        authorization: process.env.FAST2SMS_API_KEY,
      },
    });
    console.log("SMS sent:", response.data);
    return response.data;
  } catch (err) {
    console.error("SMS send error:", err);
    throw new Error("Failed to send SMS");
  }
};

module.exports = { sendSms };
