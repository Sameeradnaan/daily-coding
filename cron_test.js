const cron = require('node-cron');
const config = require('./src/config');

function scheduleDailyRun() {
  // Run at specified time daily
  cron.schedule(config.dailyTime, () => {
    console.log('=== Daily Automation Triggered ===');
    // TODO: Implement runDailyAutomation()
    console.log('Running automation... (TODO)');
  });

  console.log(`[Cron] Scheduled daily run at ${config.dailyTime}`);
  return cron.schedule;
}

module.exports = { scheduleDailyRun };