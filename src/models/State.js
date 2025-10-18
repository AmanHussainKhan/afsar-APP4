const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const State = sequelize.define(
  "State",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
    stateId: { type: DataTypes.STRING, allowNull: false },
  },
  {
    tableName: "states",  // this line explicitly sets name to states in sql workbench (ni to State ka States ho jata hai!!!)
    // timestamps: true,  // this line will create createdAt and updatedAt column automatically
    // timestamps: true,  // ( this will apply by default to make it disable you have to make it FALSE ) --took my 15 mins
    timestamps:false
  }
);

module.exports = State;

// data added using this script -------------------------->

