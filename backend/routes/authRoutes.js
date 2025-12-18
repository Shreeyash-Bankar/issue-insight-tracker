const express = require("express");
const router = express.Router();
const { register, login, logout } = require("../controlers/authController")
const { googleAuth } = require("../controlers/googleAuthController")

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.post("/auth/google", googleAuth)
// router.post("/profile", getProfile);

module.exports = router;