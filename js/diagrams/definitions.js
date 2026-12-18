import { arrow, box } from './shapes.js';

const REVIEW_DAYS_X = [30, 80, 150, 270];
const reviewTick = (x) => `M${x} 134v12`;

export const diagrams = {
  listenAndRepeat: {
    lines: [
      'M24 52h14l16-14v52l-16-14h-14z',
      arrow(96, 64, 130, 64),
      box(138, 44, 122, 40),
      'M20 140h264',
      ...REVIEW_DAYS_X.map(reviewTick),
    ].join(''),
    highlight:
      'M64 52c6 8 6 16 0 24M74 44c11 13 11 27 0 40' +
      'M30 130c14-18 36-18 50 0M80 130c20-26 50-26 70 0M150 130c34-40 86-40 120 0',
    labels: [
      { x: 199, y: 64, text: 'la maison' },
      { x: 55, y: 158, text: '2 days' },
      { x: 115, y: 158, text: '4 days' },
      { x: 210, y: 158, text: '1 week' },
    ],
  },
};
