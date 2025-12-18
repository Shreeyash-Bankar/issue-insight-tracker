const { OAuth2Client } = require("google-auth-library")
const jwt = require('jsonwebtoken')
const User = require("../models/User")

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)

async function googleAuth(req, res) {
    try {
        const { token } = req.body;

        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID,
        })

        const payload = ticket.getPayload();

        const { sub, email, name, picture } = payload

        let user = await User.findOne({ email: email })

        if (!user) {
            user = new User({
                name: name,
                email: email
            })

            user.save();
        }

        const appToken = jwt.sign(
            { id: user._id, email: user.email, name: user.name, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        res.cookie("token", appToken, {
            httpOnly: true,
            secure: false
        })

        res.status(200).json({ message: "google login successful", user: user })
    } catch (error) {
        console.log(error)
        res.status(400).json({ error: "google authentication failed" })
    }
}

module.exports = { googleAuth }