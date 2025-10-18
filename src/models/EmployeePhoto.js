const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const EmployeePhoto = sequelize.define(
  "EmployeePhoto",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.STRING, allowNull: false },
    photoUrl: { type: DataTypes.STRING, allowNull: false },
  },
  { tableName: "employee_photos", timestamps: true }
);

module.exports = EmployeePhoto;
