const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const State = require("./State"); // required for references

const District = sequelize.define(
  "District",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false }, // district name
    stateId: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: State, // references "states" table
        key: "id", // matches column in State model
      },
      onUpdate: "CASCADE", // if stateId changes in states, update districts
      onDelete: "RESTRICT", // restrict deletion of state if districts exist
    },
  },
  {
    tableName: "districts",
    timestamps: false,
  }
);

module.exports = District;
