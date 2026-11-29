
import DataTypes from "sequelize";
import { sequelize } from "../config/dbConnection.js"
const shopModel = sequelize.define(
    'shopModel',
    {
        // Model attributes are defined here

        shopName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        gstNumber: {
            type: DataTypes.STRING,
            allowNull: false,

            // allowNull defaults to true
        },
        phoneNumber: {
            type: DataTypes.STRING,

        },
        address: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        }
    },
    {
        tableName: "shops",
        timestamps: false
    },
);

export default shopModel
