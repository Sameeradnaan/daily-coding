require('dotenv').config();

const config = {
  github: {
    username: process.env.GITHUB_USERNAME || 'Siddhartha23-stack',
    repo: process.env.GITHUB_REPO || 'daily-coding',
    token: process.env.GITHUB_TOKEN || '',
    remote: process.env.GITHUB_REMOTE || 'https://github.com/Siddhartha23-stack/daily-coding.git',
    localPath: process.env.DAILY_CODING_PATH || process.cwd() + '/../daily-coding',
  },
  platforms: process.env.PLATFORMS ? process.env.PLATFORMS.split(',').map(s => s.trim()) : ['leetcode', 'codeforces'],
  preferredLanguage: process.env.PREFERRED_LANGUAGE || 'python',
  dailyTime: process.env.DAILY_PROBLEM_TIME || '09:00',
};

module.exports = config;
