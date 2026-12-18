export const jobs = [
  {
    id: 'testlio',
    company: 'Testlio',
    role: 'Senior Software Engineer',
    years: '2024–now',
    stack: ['Node.js', 'Python', 'AWS', 'LangChain', 'MCP'],
    notes: [
      'Designed the AI agent platform that lets customers and testers run their testing work by typing plain requests.',
      'Co-built the MCP server that lets customers connect their own AI assistants to Testlio, with API keys that limit what each one can do.',
      'Built a system that opens customer reports in a headless browser and uses AI to pull out the key findings. I took it from proof of concept to production.',
      'Gave the agent a memory. Recent conversations sit in Redis so they load fast, older ones go to S3, and long chats are trimmed to fit the model’s limit.',
      'Built a way to score the agent’s answers against known good ones, so we can tell if a change made it better or worse.',
      'Set up a pipeline where AI agents pick up Jira issues and open pull requests. The same setup graded thousands of take-home assignments for hiring managers.',
      'Worked with ML engineers on the infrastructure for a recommendation engine that matches tens of thousands of testers to customer teams.',
    ],
    paper: { stationery: 'blueprint', color: '#25508d', magnet: '#c62f2f' },
  },
];
