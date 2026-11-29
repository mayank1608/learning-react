const jwt_secret = process.env.JWT_SECRET || "your_jwt_secret";
// const jwt = require("jsonwebtoken")
import jwt from "jsonwebtoken"
const authMiddleware = async (req, res, next) => {
    try {
        // 1. get token from header
        const authHeader = req.headers.authorization;

        // 2. extract token (bearer token);
        const token = authHeader.split(" ")[1] //{"bearar {token}"}
        if (!token) {
            return res.status(401).json("Invalid Token")
        }
        //3. verify the token
        const decode_token = jwt.verify(token, jwt_secret);
        res.user = decode_token

        //move to next 
        next();

    }
    catch (error) {
        console.log("Middleware error", error)
        return res.status(401).json({ message: "Unauthorized user,need to be login" })
    }
}
// module.exports = authMiddleware

export default authMiddleware