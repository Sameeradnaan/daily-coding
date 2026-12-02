const axios = require('axios');

class CodeforcesFetcher {
  constructor() {
    this.baseURL = 'https://codeforces.com/api';
  }

  async getProblems() {
    try {
      const response = await axios.get(`${this.baseURL}/problemset.problems`);
      const problems = response.data.result.problems;
      return problems.map(p => ({
        platform: 'codeforces',
        contestId: p.contestId,
        index: p.index,
        name: p.name,
        rating: p.rating,
        tags: p.tags,
        url: `https://codeforces.com/problemset/problem/${p.contestId}/${p.index}`,
        id: `${p.contestId}${p.index}`,
      }));
    } catch (error) {
      console.error('Error fetching Codeforces problems:', error.message);
      return [];
    }
  }

  async getUserSubmissions(handle) {
    try {
      const response = await axios.get(`${this.baseURL}/user.status`, {
        params: { handle, from: 1, count: 1000 },
      });
      const submissions = response.data.result;
      const solved = new Set();
      submissions.forEach(s => {
        if (s.verdict === 'OK') {
          solved.add(`${s.problem.contestId}${s.problem.index}`);
        }
      });
      return solved;
    } catch (error) {
      console.error('Error fetching Codeforces submissions:', error.message);
      return new Set();
    }
  }
}

module.exports = CodeforcesFetcher;
