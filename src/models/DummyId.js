// models/DummyId.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const DummyId = sequelize.define(
  "DummyId",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    aadhaarNumber: {
      type: DataTypes.STRING(12),
      allowNull: true,
      unique: true,
    },
    panNumber: { type: DataTypes.STRING(10), allowNull: true, unique: true },
    name: { type: DataTypes.STRING, allowNull: false },
    fatherName: { type: DataTypes.STRING, allowNull: true },
    dateOfBirth: { type: DataTypes.DATEONLY, allowNull: true },
    gender: {
      type: DataTypes.ENUM("Male", "Female", "Other"),
      allowNull: true,
    },
    phone: { type: DataTypes.STRING, allowNull: true },
    address: { type: DataTypes.STRING, allowNull: true },
    photo: { type: DataTypes.STRING, allowNull: true }, // URL or base64
  },
  {
    tableName: "dummy_ids",
    timestamps: true,
  }
);

module.exports = DummyId;


// CREATE TABLE IF NOT EXISTS `dummy_ids` (
//   `id` INT NOT NULL AUTO_INCREMENT,
//   `aadhaarNumber` VARCHAR(12) UNIQUE,
//   `panNumber` VARCHAR(10) UNIQUE,
//   `name` VARCHAR(255) NOT NULL,
//   `fatherName` VARCHAR(255),
//   `dateOfBirth` DATE,
//   `gender` ENUM('Male', 'Female', 'Other'),
//   `phone` VARCHAR(20),
//   `address` VARCHAR(500),
//   `photo` VARCHAR(500),
//   `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
//   `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
//   PRIMARY KEY (`id`)
// ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;



// INSERT INTO `dummy_ids` 
// (`aadhaarNumber`, `panNumber`, `name`, `fatherName`, `dateOfBirth`, `gender`, `phone`, `address`, `photo`)
// VALUES
// ('000000000000', 'AAAAA1234A', 'Ramesh Kumar', 'Suresh Kumar', '1990-05-15', 'Male', '9876543210', '123 MG Road, Raipur, CG', 'https://example.com/photos/ramesh.jpg'),
// ('111111111111', 'BBBBB1234B', 'Sita Verma', 'Rajesh Verma', '1992-08-20', 'Female', '9123456780', '45 Indira Colony, Bilaspur, CG', 'https://example.com/photos/sita.jpg'),
// ('222222222222', 'CCCCC1234C', 'Anil Sharma', 'Harish Sharma', '1985-12-10', 'Male', '9988776655', '78 Gandhi Nagar, Durg, CG', 'https://example.com/photos/anil.jpg');



