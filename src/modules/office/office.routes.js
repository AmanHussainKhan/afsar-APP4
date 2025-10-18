// src/modules/office/office.routes.js
const express = require("express");
const router = express.Router();
const { authenticate } = require("../../middlewares/authMiddleware");
const { createOffice,assignEmployeeToOffice } = require("./office.controller");

// Routes

router.post("/create-office", authenticate, createOffice);
router.post("/:officeId/assign-employee", authenticate, assignEmployeeToOffice);

module.exports = router;
