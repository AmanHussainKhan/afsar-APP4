const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Employee = require("./Employees");
const PoliceOffice = require("./PoliceOffice");

const EmployeeAssignment = sequelize.define(
  "EmployeeAssignment",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    officeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: PoliceOffice, key: "id" },
      onDelete: "CASCADE",
    },
    employeeId: {
      type: DataTypes.STRING,
      allowNull: false,
      references: { model: Employee, key: "id" },
      onDelete: "CASCADE",
    },
    post: {
      type: DataTypes.STRING,
      allowNull: false, // post-constable/headconst/asi/si/ins/dsp/sp
    },
  },
  {
    tableName: "employee_assignments",
    timestamps: true,
  }
);

module.exports = EmployeeAssignment;
