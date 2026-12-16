import { svgElement } from '../lib/dom.js';

const markerColor = (color) => `--marker: var(--marker-${color})`;

function renderDrawing({ name, area, strokes, words }) {
  const { x, y, width, height } = area;
  return svgElement(
    'svg',
    { class: `drawing drawing--${name}`, viewBox: `${x} ${y} ${width} ${height}`, style: `--width: ${width}` },
    svgElement(
      'g',
      { class: 'drawing__strokes' },
      ...strokes.map(({ color, path }) => svgElement('path', { d: path, style: markerColor(color) })),
    ),
    ...words.map(({ color, size, text, ...position }) =>
      svgElement('text', { ...position, 'font-size': size, style: markerColor(color) }, text),
    ),
  );
}

export function renderDrawings(layer, drawings) {
  layer.append(...drawings.map(renderDrawing));
}
