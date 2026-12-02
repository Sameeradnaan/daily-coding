const fs = require('fs');
const path = require('path');
const { generateSolutionPath, createSolutionFile, createReadme } = require('./template');

// Simulate a LeetCode problem
const testProblem = {
  platform: 'leetcode',
  id: '0001',
  title: 'Two Sum',
  titleSlug: 'two-sum',
  difficulty: 'Easy',
  tags: ['Array', 'Hash Table'],
  description: 'Given an array of integers nums and an integer target, return the indices of the two numbers such that they add up to target.',
  url: 'https://leetcode.com/problems/two-sum/'
};

const problemDir = generateSolutionPath(problem.problem, testProblem.id, testProblem.title);
const solFile = createSolutionFile(problemDir, testProblem.platform, testProblem);
const readmeFile = path.join(path.dirname(problemDir), 'README.md');

createReadme(fullDir, testProblem.platform, testProblem);
console.log('Test files created at:', fullDir);