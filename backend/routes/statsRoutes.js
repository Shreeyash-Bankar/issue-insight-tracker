const express = require("express")
const router = express.Router()
const DailyStats = require("../models/DailyStats")

router.get("/stats", async (req, res) => {
    try {
        const stats = await DailyStats.find().sort({ date: 1 });
        res.status(200).json(stats)
    }catch(error){
        res.status(500).json({error: "Failed to fetch stats"})
    }
})

module.exports = router;