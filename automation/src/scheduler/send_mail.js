
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

async function sendDailyProblemMail() {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;  
  const recipient = process.env.EMAIL_TO;

  if (!user || !pass || !recipient) {
    throw new Error('Missing email configuration');
  }

  const statusFile = path.resolve(__dirname, '..', '..', 'daily_problem.json');

  let subject = 'Daily Coding Report';
  let html = '<h2>Daily Coding Report</h2><p>No problem solved today.</p>';

  if (fs.existsSync(statusFile)) {
    const data = JSON.parse(fs.readFileSync(statusFile, 'utf8'));
    subject = `Daily Coding - ${data.platform}: ${data.name}`;
    html = `
      <h2>Daily Coding Report</h2>
      <p>Platform: ${data.platform}</p>
      <p>Problem: ${data.name}</p>
      <p>Difficulty: ${data.difficulty || 'Unknown'}</p>
      <p><a href="${data.url}">Open Problem</a></p>
      <p><b>Problem Link:</b> ${data.url}</p>
    `;
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user, pass }
  });

  const info = await transporter.sendMail({
    from: user,
    to: recipient,
    subject,
    html
  });

  console.log('Email sent:', info.messageId);
}

sendDailyProblemMail().catch(error => {
  console.error('Email failed:', error);
  process.exit(1);
});
