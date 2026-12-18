export const projects = [
  {
    id: 'bistromots',
    name: 'Bistromots',
    year: '2026',
    stack: ['React', 'PWA'],
    summary: 'A web app for practising French by ear, a few minutes at a time.',
    problem:
      'I was learning French with subtitle and reading apps, and I kept stopping to look words up because I didn’t know enough of them. ' +
      'I also only opened those apps when I could sit down and focus, which was not often. ' +
      'Speaking was harder still, because I didn’t have the words.',
    approach:
      'I built short rounds of ten questions. You hear a French word, number or verb, then pick or type the answer. ' +
      'It covers the 500 most used words, 100 common verbs and numbers. ' +
      'A word you miss comes back the same day. A word you get right comes back after longer and longer gaps, just before you would forget it.',
    outcome:
      'Practice now fits into a queue, a commute or a coffee break. ' +
      'The app shows which words you know and which you still find hard, so you spend your time on the hard ones. ' +
      'It installs like any other app and keeps your progress on your device.',
    links: [{ label: 'bistromots.com', url: 'https://bistromots.com/' }],
    diagram: { name: 'listenAndRepeat', accent: '#1f55b5' },
    paper: { stationery: 'plain', color: '#fffefb', magnet: '#e08a1e' },
  },
];
