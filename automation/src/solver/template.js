const fs = require('fs');
const path = require('path');

function generateSolutionPath(platform, problemId, problemName) {
  const safeName = problemName.toLowerCase().replace(/[^a-z0-9]/g, '-');
  return path.join('problems', platform, `${problemId}-${safeName}`);
}

function createSolutionFile(problemDir, platform, problem) {
  const dir = path.resolve(problemDir);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const fileName = `solution.${platform === 'leetcode' ? 'py' : 'cpp'}`;
  const filePath = path.join(dir, fileName);

  if (fs.existsSync(filePath)) {
    return filePath; // Already exists
  }

  const title = problem.title || problem.name;
  const description = problem.description || problem.description || '';
  const tags = problem.tags ? problem.tags.join(', ') : '';
  const difficulty = problem.difficulty || problem.rating || 'Unknown';
  const url = problem.url;

  let content = '';

  if (platform === 'leetcode') {
    content = `# LeetCode ${problem.id}: ${title}\n`;
    content += `# Difficulty: ${difficulty}\n`;
    content += `# Tags: ${tags}\n`;
    content += `# URL: ${url}\n\n`;
    content += `'''\n`;
    content += `${description}\n`;
    content += `'''\n\n`;
    content += `class Solution:\n`;
    content += `    def solve(self):\n`;
    content += `        \"\"\"\n`;
    content += `        Write your solution here.\n`;
    content += `        \"\"\"\n`;
    content += `        pass\n\n`;
    content += `if __name__ == "__main__":\n`;
    content += `    sol = Solution()\n`;
    content += `    print(sol.solve())\n`;
  } else if (platform === 'codeforces') {
    content = `// Codeforces ${problem.id}: ${title}\n`;
    content += `// Rating: ${difficulty}\n`;
    content += `// Tags: ${tags}\n`;
    content += `// URL: ${url}\n\n`;
    content += `#include <bits/stdc++.h>\n`;
    content += `using namespace std;\n\n`;
    content += `void solve() {\n`;
    content += `    // Write your solution here\n`;
    content += `}\n\n`;
    content += `int main() {\n`;
    content += `    ios::sync_with_stdio(false);\n`;
    content += `    cin.tie(0);\n`;
    content += `    int t = 1;\n`;
    content += `    cin >> t;\n`;
    content += `    while (t--) {\n`;
    content += `        solve();\n`;
    content += `    }\n`;
    content += `    return 0;\n`;
    content += `}\n`;
  }

  fs.writeFileSync(filePath, content);
  return filePath;
}

function createReadme(problemDir, platform, problem) {
  const dir = path.resolve(problemDir);
  const filePath = path.join(dir, 'README.md');

  if (fs.existsSync(filePath)) {
    return;
  }

  const title = problem.title || problem.name;
  const difficulty = problem.difficulty || problem.rating || 'Unknown';
  const tags = problem.tags ? problem.tags.join(', ') : '';
  const url = problem.url;

  let content = `# ${platform.charAt(0).toUpperCase() + platform.slice(1)}: ${title}\n\n`;
  content += `## Problem\n`;
  content += `${problem.description || 'See problem statement on the platform.'}\n\n`;
  content += `## Details\n`;
  content += `- **Platform:** ${platform}\n`;
  content += `- **Difficulty:** ${difficulty}\n`;
  content += `- **Tags:** ${tags}\n`;
  content += `- **URL:** [${url}](${url})\n`;
  content += `- **Date:** ${new Date().toISOString().split('T')[0]}\n\n`;
  content += `## Solution\n`;
  content += `See `;
  content += platform === 'leetcode' ? `solution.py` : `solution.cpp`;
  content += ` for the implementation.\n`;

  fs.writeFileSync(filePath, content);
}

module.exports = { generateSolutionPath, createSolutionFile, createReadme };
