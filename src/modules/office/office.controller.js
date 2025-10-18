// src/modules/office/office.controller.js
const PoliceOffice = require("../../models/PoliceOffice");

// Create office
const createOffice = async (req, res) => {
  try {
    const { name, type, pincode, state, district, area, population } = req.body;

    if (!name || !type || !pincode || !state || !district || !area || !population) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const office = await PoliceOffice.create({
      name,
      type,
      pincode,
      state,
      district,
      area,
      population,
      officeCreated: true,
    });

    return res.status(201).json({
      message: "Police office created successfully",
      office,
    });
  } catch (err) {
    console.error("Error creating office:", err);
    return res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

const assignEmployeeToOffice = async (req, res) => {
  try {
    const { officeId } = req.params; // from URL
    const { employeeId, post } = req.body; // from request body

    if (!employeeId || !post) {
      return res.status(400).json({ message: "Employee ID and post are required" });
    }

    const office = await PoliceOffice.findByPk(officeId);
    if (!office) return res.status(404).json({ message: "Office not found" });

    if (!office.officeCreated) {
      return res.status(403).json({ message: "Cannot assign employee: office not yet created" });
    }

    const employee = await Employee.findByPk(employeeId);
    if (!employee) return res.status(404).json({ message: "Employee not found" });

    // Assign employee to office
    employee.officeId = officeId;
    employee.role = post;
    await employee.save();

    return res.status(200).json({
      message: `Employee ${employee.name} assigned to ${office.name} as ${post}`,
      employee,
    });
  } catch (err) {
    console.error("Error assigning employee:", err);
    return res.status(500).json({ message: "Internal server error", error: err.message });
  }
};


module.exports = { createOffice,assignEmployeeToOffice };

