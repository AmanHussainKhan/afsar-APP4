// models/Complaint.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User"); // the user filing complaint

const Complaint = sequelize.define(
  "Complaint",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: User, key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    title: { type: DataTypes.STRING, allowNull: false }, // short title
    description: { type: DataTypes.TEXT, allowNull: true }, // optional detailed info
    latitude: { type: DataTypes.DECIMAL(10, 7), allowNull: true },
    longitude: { type: DataTypes.DECIMAL(10, 7), allowNull: true },
    status: { 
      type: DataTypes.ENUM("pending", "in-progress", "resolved"), 
      defaultValue: "pending" 
    },
  },
  {
    tableName: "complaints",
    timestamps: true,
  }
);

module.exports = Complaint;
