import { registerModel, shopModel } from "../model/userShopJoin.js"

const getUserwithShop = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await registerModel.findOne({
            where: { id },
            attributes: {
                exclude: ["Password"]
            },
            include: [{
                model: shopModel
            }]

        })
        if (!user) {
            return res.status(404).json({ message: "user not found" })
        }
        return res.status(200).json({
            message: "user with shop fetched Sucessfully",
            data: user,

        })
    }

    catch (error) {
        console.log(error);
        return res.status(401).json({
            message: "network isssue",

        })
    }
}
export default getUserwithShop
