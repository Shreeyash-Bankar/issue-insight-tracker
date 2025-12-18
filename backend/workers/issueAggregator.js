const Issue = require("../models/Issue")
const DailyStats = require("../models/DailyStats")

async function aggregateIssues() {
    const result = await Issue.aggregate([
        {
            $group: {
                _id: "$status",
                count: { $sum: 1 },
            }
        }
    ])

    const stats = {
        open: 0,
        triaged: 0,
        inProcess: 0,
        done: 0,
    };

    result.forEach((r) => {
        stats[r._id] = r.count;
    })

    const today = new Date().toISOString().split('T')[0]

    await DailyStats.findOneAndUpdate(
        {date: today},
        {
            ...stats,
            total: 
            stats.open +
            stats.triaged + 
            stats.inProcess + 
            stats.done,
        },
        {upsert: true, new:true}
    )

    console.log("Issue stats updated")
}

module.exports = aggregateIssues