const cron = require('node-cron');
const path = require('path');
const { execSync } = require('child_process');

const AUTOMATION_DIR = path.resolve(__dirname, '..', '..');

function startScheduler() {
  // Run daily automation at 09:00
  cron.schedule('0 9 * * *', () => {
    console.log('=== Daily Automation Triggered ===');
    console.log(`Time: ${new Date().toISOString()}`);

    try {
      const result = execSync('node src/main.js', {
        stdio: 'inherit',
        cwd: AUTOMATION_DIR,
      });
      console.log('Automation completed successfully.');
    } catch (error) {
      console.error('Automation failed:', error.message);
    }
  });

  // Send email notification at 08:30 (or as soon as computer turns on after)
  cron.schedule('30 8 * * *', () => {
    console.log('=== Sending Daily Problem Email ===');
    console.log(`Time: ${new Date().toISOString()}`);

    try {
      const result = execSync('node src/scheduler/send_mail.js', {
        stdio: 'inherit',
        cwd: AUTOMATION_DIR,
      });
      console.log('Email sent successfully.');
    } catch (error) {
      console.error('Failed to send email:', error.message);
    }
  });

  console.log('[Cron] Scheduler started:');
  console.log('  - Daily automation at 09:00');
  console.log('  - Email notification at 08:30');
  console.log('  - Keep this process running for automation to work.');
  return cron.schedule;
}

module.exports = { startScheduler };