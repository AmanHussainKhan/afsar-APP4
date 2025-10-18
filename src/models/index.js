// models/index.js placeholder

const Sequelize = require('sequelize');
const sequelize = require('../config/db');

// Import your models here
const User = require('../models/User');
const Employee = require('../models/Employees');
const State = require('./State');
const District = require('./District');
const PoliceOffice = require('./PoliceOffice');
const NotificationToken = require("./NotificationToken");

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Add models
db.Employee = Employee;
db.State = State;
db.District = District;
db.User=User;
db.NotificationToken = NotificationToken;


// Define associations here------------->

State.hasMany(District, { foreignKey: 'stateId', as: 'districts' });
District.belongsTo(State, { foreignKey: 'stateId', as: 'state' });


PoliceOffice.hasMany(Employee, { foreignKey: 'officeId', as: 'employees' });
Employee.belongsTo(PoliceOffice, { foreignKey: 'officeId', as: 'office' });



module.exports = db;
