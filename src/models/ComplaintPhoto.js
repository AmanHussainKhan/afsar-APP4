// models/ComplaintPhoto.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Complaint = require("./Complaint");

const ComplaintPhoto = sequelize.define(
  "ComplaintPhoto",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    complaintId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: Complaint, key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    photoUrl: { type: DataTypes.STRING, allowNull: false }, // S3/URL
  },
  {
    tableName: "complaint_photos",
    timestamps: true,
  }
);

// Associations
Complaint.hasMany(ComplaintPhoto, { foreignKey: "complaintId", as: "photos" });
ComplaintPhoto.belongsTo(Complaint, { foreignKey: "complaintId", as: "complaint" });

module.exports = ComplaintPhoto;
