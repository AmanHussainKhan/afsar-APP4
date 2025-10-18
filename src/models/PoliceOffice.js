const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const PoliceOffice = sequelize.define(
  "PoliceOffice",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    type: { type: DataTypes.STRING, allowNull: false }, // thana/chowki/kotwali etc
    pincode: { type: DataTypes.STRING, allowNull: false },
    state: { type: DataTypes.STRING, allowNull: false },
    district: { type: DataTypes.STRING, allowNull: false },
    area: { type: DataTypes.STRING, allowNull: false },
    population: { type: DataTypes.INTEGER, allowNull: false },
    officeCreated: { type: DataTypes.BOOLEAN, defaultValue: false }, // draft mode initially
  },
  {
    tableName: "PoliceOffice",
    timestamps: true,
  }
);

module.exports = PoliceOffice;
