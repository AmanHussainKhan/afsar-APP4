// JUST SEE THE FORMAT --------------------->




const express = require("express");
const router = express.Router();
const {authenticate}= require('../../middlewares/authMiddleware.js');
const {
  register,
  login,
  employeeProfile,
  userRegister,
  userLogin,
  userProfile,
  adminDashboard,
} = require("./auth.controller.js");

// auth for employeee who are in Police Dept.

router.post("/employee/register", register);

router.post("/employee/login", login);

router.get("/employee/profile", authenticate, employeeProfile);

router.get("/employee/admin-dashboard", authenticate, adminDashboard);

// auth for user who are Civilians.

router.post("/user/register", userRegister);

router.post("/user/login", userLogin);

router.get("/user/profile", authenticate, userProfile);

module.exports = router;
