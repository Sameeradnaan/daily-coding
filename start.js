const { startScheduler } = require('./src/scheduler/cron');

startScheduler();
console.log('Daily coding automation is running in background.');
console.log('Keep this terminal open for automation to work.');
console.log('Press Ctrl+C to stop.');

process.on('SIGINT', () => {
  console.log('\nStopping automation scheduler...');
  process.exit(0);
});