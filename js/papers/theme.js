import { inkFor, isLight, readableInk } from '../lib/color.js';

const TEXT_CONTRAST = 4.5;
const GRAPHIC_CONTRAST = 3;
const LIGHT_LINES = { rgb: '255 255 255', strength: 0.75 };

export const stationery = {
  blueprint: { lineRgb: '40 90 160', title: '#1f3f8f', quiet: '#55564a' },
  legal: { lineRgb: '40 110 170', title: '#1f3f8f', quiet: '#55564a' },
  engineering: { lineRgb: '95 135 40', title: '#2f5a1c', quiet: '#4b5a41' },
  graph: { lineRgb: '40 110 170', title: '#23282b', quiet: '#586167' },
  plain: { lineRgb: '40 110 170', title: '#23282b', quiet: '#586167' },
};

export function applyPaperTheme(node, { paper, accent }) {
  const { lineRgb, title, quiet } = stationery[paper.stationery];
  const lines = isLight(paper.color) ? { rgb: lineRgb, strength: 1 } : LIGHT_LINES;
  const theme = {
    '--paper': paper.color,
    '--paper-ink': inkFor(paper.color),
    '--paper-title': readableInk(paper.color, title, TEXT_CONTRAST),
    '--paper-quiet': readableInk(paper.color, quiet, TEXT_CONTRAST),
    '--line-rgb': lines.rgb,
    '--line-strength': lines.strength,
    '--magnet': paper.magnet,
  };
  if (accent) theme['--diagram-accent'] = readableInk(paper.color, accent, GRAPHIC_CONTRAST);

  Object.entries(theme).forEach(([name, value]) => node.style.setProperty(name, value));
}
