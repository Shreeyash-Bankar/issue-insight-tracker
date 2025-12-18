const mongoose = require("mongoose")

const dailyStatsSchema = new mongoose.Schema({
    date: {
        type: String,
        required: true
    },

    open: {
        type: Number,
    },

    triaged: {
        type: Number,
    },

    inProcess: {
        type: Number,
    },

    done: {
        type: Number,
    },

    total: {
        type: Number,
    },

}, { timestamps: true })

module.exports = mongoose.model("DailyStats", dailyStatsSchema)