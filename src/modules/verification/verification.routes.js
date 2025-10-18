const express = require("express");
const router = express.Router();
const {validateAadhaar,validatePan} = require("../../modules/verification/verification.controller.js")

// This APIs is only for mobile app.


router.post("/aadhaar/validate", validateAadhaar);

router.post("/pan/validate", validatePan);

// router.post("/user/login", login);

module.exports = router;
