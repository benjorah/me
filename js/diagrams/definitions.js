import { arrow, box } from './shapes.js';

const REVIEW_DAYS_X = [30, 80, 150, 270];
const reviewTick = (x) => `M${x} 134v12`;

const QUALITY_ROWS_Y = [38, 73, 108];
const PIECES_PER_ROW = 4;
const pieceRow = (y) => Array.from({ length: PIECES_PER_ROW }, (_, index) => box(102 + index * 24, y, 20, 18)).join('');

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
  videoPieces: {
    lines: [
      box(10, 62, 58, 40),
      arrow(72, 82, 96, 82),
      ...QUALITY_ROWS_Y.map(pieceRow),
      arrow(200, 82, 224, 82),
      box(230, 54, 60, 44),
      'M230 112h60',
    ].join(''),
    highlight: 'M253 66l18 10-18 10zM230 112h34',
    labels: [
      { x: 39, y: 82, text: 'video' },
      { x: 148, y: 146, text: 'pieces' },
      { x: 260, y: 130, text: 'player' },
    ],
  },
};
