const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Employee, User } = require("../../models");

require("dotenv").config();

// Register employee (for testing, normally only admin)

// Generate custom Employee ID: AF01, AF02, ...
const generateEmployeeId = async () => {
  const lastEmployee = await Employee.findOne({
    order: [["createdAt", "DESC"]], // get last created
  });

  if (!lastEmployee) return "AF01";

  const lastId = lastEmployee.id; // e.g., 'AF09'
  const numericPart = parseInt(lastId.replace("AF", ""), 10) + 1;
  return "AF" + numericPart.toString().padStart(2, "0"); // pad 2 digits
};

const register = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    // Validate input
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if email already exists
    const existingEmployee = await Employee.findOne({ where: { email } });
    if (existingEmployee) {
      return res.status(409).json({ message: "Email already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    const customId = await generateEmployeeId();

    // Create employee
    const employee = await Employee.create({
      id: customId,
      name,
      email,
      password: hashedPassword,
      role,
    });

    // Remove sensitive fields before sending response
    const safeEmployee = {
      id: employee.id,
      name: employee.name,
      email: employee.email,
      role: employee.role,
      createdAt: employee.createdAt,
    };

    console.log("Employee registered successfully----", safeEmployee);
    return res.status(201).json({
      message: "Employee registered successfully",
      employee: safeEmployee,
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      message: "Internal server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// Login
const login = async (req, res) => {
  const { id, password } = req.body;

  try {
    if (!id || !password) {
      console.warn("Login attempt missing fields", { id });
      return res.status(400).json({ message: "ID and password are required" });
    }

    const employee = await Employee.findOne({ where: { id } });
    if (!employee) {
      console.warn("Login failed: invalid ID", { id });
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, employee.password);
    if (!isMatch) {
      console.warn("Login failed: incorrect password", { id });
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: employee.id, role: employee.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" } // adjust expiration as needed
    );

    console.log("Employee logged in successfully", {
      id: employee.id,
      role: employee.role,
    });

    return res.status(200).json({
      message: "Login successful",
      token,
      employee: {
        id: employee.id,
        name: employee.name,
        email: employee.email,
        role: employee.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      message: "Internal server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

const employeeProfile = (req, res) => {
  // req.employee is available here
  res.json({ message: "Hello " + req.employee.id });
};

const adminDashboard = (req, res) => {
  if (req.employee.role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }
  res.json({ message: "Welcome to admin dashboard" });
};

const userRegister = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if email already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create employee
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // Remove sensitive fields before sending response
    const safeUser = {
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    };

    console.log("User registered successfully----", safeUser);
    return res.status(201).json({
      message: "User registered successfully",
      employee: safeUser,
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      message: "Internal server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// Login
const userLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      console.warn("Login attempt missing fields", { email });
      return res.status(400).json({ message: "email and password are required" });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      console.warn("Login failed: invalid email", { email });
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.warn("Login failed: incorrect password", { user });
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, name:user.name,email:user.email},
      process.env.JWT_SECRET,
      { expiresIn: "7d" } // adjust expiration as needed
    );

    console.log("Employee logged in successfully", {
      id: user.id,
      name: user.name,
       email: user.email,
    });

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      message: "Internal server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

const userProfile = (req, res) => {
  // req.employee is available here
  res.json({ message: "Hello " + req.user.id });
};

module.exports = {
  register,
  login,
  employeeProfile,
  adminDashboard,
  userRegister,
  userLogin,
  userProfile
};
