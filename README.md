# Daily Coding Automation

Automated daily coding problem fetching, solving, and GitHub pushing.

## Features

- Fetches daily problems from **Codeforces** and **LeetCode**
- Generates solution template files for each platform
- Automatically commits and pushes to your GitHub repository
- Configurable daily schedule via cron
- Avoids duplicate submissions

## Project Structure

```
daily-automation/
├── src/
│   ├── config.js          # Configuration & environment variables
│   ├── fetchers/          # Platform API fetchers
│   │   ├── codeforces.js  # Codeforces public API
│   │   └── leetcode.js    # LeetCode GraphQL API
│   ├── solver/
│   │   └── template.js    # Solution file generator
│   ├── git/
│   │   └── manager.js     # Git commit/push automation
│   ├── scheduler/
│   │   └── cron.js        # Daily cron scheduling
│   └── main.js            # Main automation orchestrator
├── problems/              # Solution files (auto-created)
├── .env.example           # Environment variable template
├── package.json           # Dependencies
└── README.md
```

## Installation

### 1. Install Dependencies

```bash
cd C:\Users\Admin\Desktop\portfolio\daily-automation
npm install
```

### 2. Configure Environment

Create a `.env` file based on `.env.example`:

```bash
# Copy the template
copy .env.example .env
```

Edit `.env` with your settings:

```env
GITHUB_USERNAME=Siddhartha23-stack
GITHUB_REPO=daily-coding
GITHUB_TOKEN=your_github_pat_here
GITHUB_REMOTE=https://github.com/Siddhartha23-stack/daily-coding.git
DAILY_CODING_PATH=C:\Users\Admin\Desktop\portfolio\daily-coding
PLATFORMS=leetcode,codeforces
PREFERRED_LANGUAGE=python
DAILY_PROBLEM_TIME=09:00
```

### 3. Generate GitHub Personal Access Token

1. Go to https://github.com/settings/tokens/new
2. Token name: `daily-coding-push`
3. Scopes: check **`repo`** (full control of repositories)
4. Click **Generate token** and copy it
5. Paste it into your `.env` file as `GITHUB_TOKEN`

## Running the Automation

### Manual Run (Test)
```bash
cd C:\Users\Admin\Desktop\portfolio\daily-automation
node src/main.js
```

### Schedule Daily Run
The system will run automatically every day at `09:00` (configurable in `.env`).

To run it manually once:
```bash
npm run setup
```

## How It Works

1. **Fetch**: Gets today's problem from Codeforces API and LeetCode GraphQL API
2. **Generate**: Creates a solution template file (Python for LeetCode, C++ for Codeforces)
3. **Commit**: Commits with message like `feat(leetcode): solve Two Sum [automated]`
4. **Push**: Pushes to GitHub `origin/main`

## Platform Support

| Platform | Status | API |
|----------|--------|-----|
| Codeforces | ✅ Working | Public REST API |
| LeetCode | ✅ Working | Public GraphQL API |
| CodeChef | ⏳ Not implemented | Coming soon |
| HackerRank | ⏳ Not implemented | Coming soon |
| AtCoder | ⏳ Not implemented | Coming soon |

## Example Output

```
=== Starting Daily Coding Automation ===
Date: 2026-12-02T10:00:00Z

[LeetCode] Fetching problem...
[LeetCode] Found: Two Sum

[Codeforces] Fetching problem...
[Codeforces] Found: A. Next Test

=== Creating Solution Files ===
[LeetCode] Created: problems/leetcode/0001-two-sum/solution.py
[Codeforces] Created: problems/codeforces/1000-next-test/solution.cpp

=== Committing and pushing to GitHub ===
[Git] Successfully committed and pushed to GitHub!

=== Daily Automation Complete ===
```

## Adding New Platforms

1. Create a new fetcher in `src/fetchers/` following the pattern of `codeforces.js` or `leetcode.js`
2. Add solution template generation in `src/solver/template.js`
3. Add the platform to the `PLATFORMS` env variable

## License

MIT
