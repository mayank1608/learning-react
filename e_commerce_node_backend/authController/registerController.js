// const resgiterModel = require('../model/registerModel')
import resgiterModel from "../model/registerModel.js";
import bcrypt from "bcrypt"
// const bcrypt = require('bcrypt')
const registerController = async (req, res) => {
    try {
        console.log("request body", req.body)
        //bcrypt the password
        const saltRound = 10;
        const hashPassword = await bcrypt.hash(req.body.Password, saltRound)

        //Deuplicate Email
        const existedUser = await resgiterModel.findOne({
            where: { Email: req.body.Email }
        })
        if (existedUser) {
            return res.status(400).json({ message: "Email id already existed" })
        }
        const data = await resgiterModel.create({ ...req.body, Password: hashPassword });
        return res.status(201).json({ message: "User is added Successfully", data })
    }
    catch (error) {
        console.log("error", error);
        return res.status(500).json({ message: "Network error" })
    }
}

// module.exports = registerController
export default registerController