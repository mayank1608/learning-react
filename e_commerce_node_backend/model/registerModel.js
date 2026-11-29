// const { DataTypes } = require('sequelize');
// const { sequelize } = require('../config/dbConnection')
import DataTypes from "sequelize";
import { sequelize } from "../config/dbConnection.js"
const RegisterUser = sequelize.define(
    'RegisterUser',
    {
        // Model attributes are defined here
        FirstName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        LastName: {
            type: DataTypes.STRING,
            // allowNull defaults to true
        },
        Phone: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        Email: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        Password: {
            type: DataTypes.STRING,
            allowNull: false,
        }
    },
    {
        tableName: "users",
        timestamps: false
    },
);

// module.exports = RegisterUser;
export default RegisterUser
