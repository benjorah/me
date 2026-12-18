export const projects = [
  {
    id: 'bistromots',
    name: 'Bistromots',
    stack: ['React', 'PWA'],
    summary: 'A web app for practising French using audio clips, a few minutes at a time.',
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
  {
    id: 'hls-streaming',
    name: 'Video streaming, end to end',
    stack: ['Node.js', 'Angular', 'FFmpeg'],
    summary: 'A video transcoder and player I built to understand how adaptive bitrate streaming works under the hood.',
    problem:
      'I had used adaptive bitrate streaming for years without knowing how it worked under the hood. ' +
      'It is what video sites do: each video is cut into short pieces at several qualities, and the player switches between them as your connection changes. ' +
      'So I built both halves myself to find out.',
    approach:
      'The first half is a Node.js script. It uses FFmpeg to turn one video into five qualities, from 360p to 1080p, each cut into pieces a few seconds long, with a playlist that lists them all. ' +
      'The second half is an Angular player built on hls.js, with my own controls: a seek bar that shows how much has loaded, a volume slider and a quality picker.',
    outcome:
      'The player picks a quality by itself and lets you choose one too. ' +
      'It moves to the next video when one ends, and it tries to recover from a network error instead of stopping.',
    links: [
      { label: 'The transcoder', url: 'https://github.com/benjorah/HLS-Transcoder' },
      { label: 'The player', url: 'https://github.com/benjorah/HLS-VideoPlayer' },
    ],
    diagram: { name: 'videoPieces', accent: '#c62f2f' },
    paper: { stationery: 'graph', color: '#fdfefe', magnet: '#2b2f33' },
  },
];
