import { svgElement } from '../lib/dom.js';
import { diagrams } from './definitions.js';

export function renderDiagram(name) {
  const { lines, highlight, labels } = diagrams[name];
  return svgElement(
    'svg',
    { class: 'diagram', viewBox: '0 0 300 170', 'aria-hidden': 'true' },
    svgElement('path', { class: 'diagram__lines', d: lines }),
    svgElement('path', { class: 'diagram__highlight', d: highlight }),
    ...labels.map(({ x, y, text }) => svgElement('text', { class: 'diagram__label', x, y }, text)),
  );
}
