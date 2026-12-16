import { arrow, box } from './shapes.js';

const LOG_ENTRIES = ['a=1', 'b=2', 'a=3', 'c=7', 'b=9'];
const LOG_ENTRY_WIDTH = 46;
const logEntryX = (index) => 12 + index * LOG_ENTRY_WIDTH;

export const diagrams = {
  trailMap: {
    lines:
      'M40 92c0-46 58-78 116-70s112 38 104 80-84 58-128 52-92-28-92-62z' +
      'M74 90c0-30 42-54 84-48s74 26 68 54-56 40-86 36-66-20-66-42z' +
      'M112 86c2-18 28-30 52-26s40 16 36 30-30 22-50 20-40-10-38-24z' +
      'M146 80c2-8 14-12 24-10s18 8 16 13-14 9-22 8-19-4-18-11z',
    highlight: 'M16 156c26-10 34-30 60-34s38 4 54-10 12-28 36-34M160 72l12 12M172 72l-12 12',
    labels: [{ x: 18, y: 130, text: 'Start' }],
  },
  writeLog: {
    lines: [
      ...LOG_ENTRIES.map((_, index) => box(logEntryX(index), 34, LOG_ENTRY_WIDTH, 36)),
      box(82, 118, 90, 34),
      arrow(104, 118, 104, 74),
      arrow(150, 118, 150, 74),
    ].join(''),
    highlight: 'M262 22l-12 28h18l-12 30',
    labels: [
      ...LOG_ENTRIES.map((text, index) => ({ x: logEntryX(index) + LOG_ENTRY_WIDTH / 2, y: 52, text })),
      { x: 127, y: 135, text: 'Index' },
      { x: 262, y: 98, text: 'Crash' },
    ],
  },
  bookshelf: {
    lines: [
      'M14 150h272',
      box(30, 46, 24, 104),
      box(54, 62, 18, 88),
      box(72, 34, 30, 116),
      box(102, 56, 22, 94),
      box(184, 50, 26, 100),
      box(210, 70, 20, 80),
      box(230, 40, 28, 110),
      'M36 60h12M78 50h18M78 58h18M236 56h16M190 66h14',
    ].join(''),
    highlight: 'M130 150L150 52L172 57L152 150z',
    labels: [],
  },
};
