const cron = require("node-cron");
const aggregateIssues = require("./issueAggregator");

console.log(" Scheduler loaded");

//  Run once immediately on server start
(async () => {
  try {
    console.log("Running initial aggregation on startup...");
    await aggregateIssues();
    console.log(" Initial aggregation completed");
  } catch (err) {
    console.error(" Initial aggregation failed:", err.message);
  }
})();

//  Schedule to run every 30 minutes
cron.schedule("*/30 * * * *", async () => {
  try {
    console.log(" Cron triggered: running aggregation job...");
    await aggregateIssues();
    console.log(" Cron aggregation completed");
  } catch (err) {
    console.error(" Cron aggregation failed:", err.message);
  }
});

console.log(" Cron job scheduled: every 30 minutes");
