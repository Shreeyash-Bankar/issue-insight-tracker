const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const authMiddleware = function (req, res, next) {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(400).json({ message: "No token authorization declined" })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decoded;




        next()
    } catch (error) {
        res.status(400).json({ error: "Invalid or expired token" })
    }

};

module.exports = authMiddleware;
