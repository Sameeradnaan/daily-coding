const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const config = require('../config');

class GitManager {
  constructor() {
    this.repoPath = config.github.localPath;
  }

  commitAndPush(platform, problemName, files) {
    try {
      console.log(`[Git] Processing commit for ${platform}: ${problemName}`);

      // Ensure directory exists
      if (!fs.existsSync(this.repoPath)) {
        throw new Error(`Local repo path does not exist: ${this.repoPath}`);
      }

      // Configure git credentials
      execSync('git config user.name "Siddhartha23-stack"', { cwd: this.repoPath });
      execSync(`git config user.password "${config.github.token}"`, { cwd: this.repoPath });
      execSync(`git remote set-url origin https://${config.github.username}:${config.github.token}@github.com/${config.github.username}/${config.github.repo}.git`, { cwd: this.repoPath });

      // Stage all changes
      execSync('git add -A', { cwd: this.repoPath, stdio: 'inherit' });

      // Check if there are changes to commit
      const status = execSync('git status --porcelain', { cwd: this.repoPath }).toString();
      if (!status.trim()) {
        console.log('[Git] No changes to commit.');
        return false;
      }

      // Commit
      const commitMsg = `feat(${platform}): solve ${problemName} [automated]\n\nCo-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>`;
      execSync(`git commit -m "${commitMsg}"`, { cwd: this.repoPath, stdio: 'inherit' });

      // Push
      execSync('git push origin main', { cwd: this.repoPath, stdio: 'inherit' });

      console.log('[Git] Successfully committed and pushed to GitHub!');
      return true;
    } catch (error) {
      console.error('[Git] Error during commit/push:', error.message);
      return false;
    }
  }
}

module.exports = GitManager;
