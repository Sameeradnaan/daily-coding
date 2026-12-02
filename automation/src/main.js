const fs = require('fs');
const CodeforcesFetcher = require('./fetchers/codeforces');
const LeetCodeFetcher = require('./fetchers/leetcode');
const GitManager = require('./git/manager');
const { generateSolutionPath, createSolutionFile, createReadme } = require('./solver/template');
const path = require('path');

async function runDailyAutomation() {
  console.log('=== Starting Daily Coding Automation ===');
  console.log(`Date: ${new Date().toISOString()}\n`);

  const fetcherMap = {
    codeforces: new CodeforcesFetcher(),
    leetcode: new LeetCodeFetcher(),
    codechef: null,
  };

  const problems = [];

  // Fetch from each platform
  for (const platform of ['leetcode', 'codeforces', 'codechef']) {
    const fetcher = fetcherMap[platform];
    if (!fetcher) {
      console.log(`[${platform}] Fetcher not implemented yet.`);
      continue;
    }

    try {
      console.log(`\n[${platform}] Fetching problem...`);
      const problem = await fetcher.getDailyProblem ? await fetcher.getDailyProblem() : null;
      if (problem) {
        problems.push(problem);
        console.log(`[${platform}] Found: ${problem.title || problem.name}`);
      } else {
        console.log(`[${platform}] No problem found today.`);
      }
    } catch (error) {
      console.error(`[${platform}] Error:`, error.message);
    }
  }

  if (problems.length === 0) {
    console.log('\nNo problems found today. Exiting.');
    return;
  }

  // Create solution files
  console.log('\n=== Creating Solution Files ===');
  const createdFiles = [];

  for (const problem of problems) {
    const name = problem.title || problem.name;
    const problemDir = generateSolutionPath(problem.platform, problem.id, name);
    const fullDir = path.resolve(problemDir);

    const solFile = createSolutionFile(fullDir, problem.platform, problem);
    createReadme(fullDir, problem.platform, problem);

    const relSolFile = path.relative(process.cwd(), solFile).replace(/\\/g, '/');
    createdFiles.push({
      platform: problem.platform,
      name,
      dir: problemDir,
      solFile: relSolFile,
      problem,
    });

    console.log(`[${problem.platform}] Created: ${relSolFile}`);
  }

  // Commit and push
  console.log('\n=== Committing and pushing to GitHub ===');
  const gitManager = new GitManager();
  for (const cf of createdFiles) {
    gitManager.commitAndPush(cf.platform, cf.name, [cf.solFile]);
  }

  // Write status file for email script
  const statusFile = path.join(__dirname, '..', 'daily_problem.json');
  const statusData = {
    platform: problems[0].platform,
    name: problems[0].title || problems[0].name,
    difficulty: problems[0].difficulty || problems[0].rating || 'Unknown',
    url: problems[0].url,
    date: new Date().toISOString().split('T')[0],
  };
  fs.writeFileSync(statusFile, JSON.stringify(statusData, null, 2));

  console.log('\n=== Daily Automation Complete ===');
}

runDailyAutomation().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});