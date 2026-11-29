
import resgiterModel from "../model/registerModel.js";
import shopModel from "../model/shopModel.js"
import bcrypt from "bcrypt"

const userShopController = async (req, res) => {
    try {
        console.log("request body", req.body)
        const { userId, Email, Password, FirstName, Phone, shopName, gstNumber, address } = req.body
        //bcrypt the password
        const saltRound = 10;
        const hashPassword = await bcrypt.hash(Password, saltRound)

        //Deuplicate Email
        const existedUser = await resgiterModel.findOne({
            where: { Email: req.body.Email }
        })
        if (existedUser) {
            return res.status(400).json({ message: "Email id already existed" })
        }
        //create user
        const user = await resgiterModel.create({ userId, Email, FirstName, Phone, Password: hashPassword });

        //create shop
        const shop = await shopModel.create({
            userId: user.id,
            shopName, gstNumber, address
        })
        return res.status(201).json({ message: "User and shop are added Successfully", user, shop })
    }
    catch (error) {
        console.log("error", error);
        return res.status(500).json({ message: "Network error" })
    }
}


export default userShopController