// const registerModel = require("../model/registerModel.js")
import registerModel from "../model/registerModel.js"
const jwt_secret = process.env.JWT_SECRET || "your_jwt_secret";
// const jwt = require('jsonwebtoken')
// const bcrypt = require("bcrypt");
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt"


const loginController = async (req, res) => {
    try {
        const { Email, Password } = req.body;
        //Check Email
        const user = await registerModel.findOne({ where: { Email } })
        if (!user) {
            return res.status(401).json({ message: "Invalid Email" })
        }
        //compare password
        const isPasswordValid = await bcrypt.compare(Password, user.Password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid Password" })
        }
        //create token
        const token = jwt.sign({ id: user.id, Email: user.Email, FirstName: user.FirstName }, jwt_secret, { expiresIn: "24hr" });
        return res.status(200).json({
            message: "Login Successfully",
            data: {
                id: user.id, Email: user.Email, FirstName: user.FirstName,
                token
            }
        })

    }
    catch (error) {
        console.log("Login error", error)
        return res.status(400).json("Token is invalid")
    }
}
// module.exports = loginController
export default loginController