import express from "express";
const router = express.Router();
import registerController from "../authController/registerController.js"
import loginController from "../authController/loginController.js";
import authMiddleware from "../middleware/authMiddleware.js"
import userShopController from "../authController/userShopController.js"

import getUserwithShop from "../authController/getUserShopController.js"
//simple user Register route
router.post("/register", registerController);
//user shop Register route
router.post("/user_shop_registration", userShopController);
//get user with shop route
router.get("/get_user_with_shop/:id", authMiddleware, getUserwithShop)


//login route
router.post("/login", loginController)
//get user
router.get("/", authMiddleware, (req, res) => {
    res.send("All user")
})
// module.exports = router
export default router