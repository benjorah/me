import { svgElement } from '../lib/dom.js';

const DRAWING_CLASS = 'ink--drawing';

function pointOn(surface, { clientX, clientY }) {
  const { left, top } = surface.getBoundingClientRect();
  return `${(clientX - left).toFixed(1)} ${(clientY - top).toFixed(1)}`;
}

export function createMarkers({ ink, markers, eraser }) {
  let color = null;
  let stroke = null;

  const pickUp = (chosen) => {
    color = chosen === color ? null : chosen;
    markers.forEach((marker) => marker.setAttribute('aria-pressed', marker.dataset.marker === color));
    ink.classList.toggle(DRAWING_CLASS, color !== null);
  };

  const startStroke = (event) => {
    const point = pointOn(ink, event);
    stroke = { path: `M${point}L${point}` };
    stroke.node = svgElement('path', { d: stroke.path, style: `--marker: var(--marker-${color})` });
    ink.append(stroke.node);
    ink.setPointerCapture(event.pointerId);
  };

  const continueStroke = (event) => {
    if (!stroke) return;
    stroke.path += `L${pointOn(ink, event)}`;
    stroke.node.setAttribute('d', stroke.path);
  };

  const endStroke = () => {
    stroke = null;
  };

  markers.forEach((marker) => marker.addEventListener('click', () => pickUp(marker.dataset.marker)));
  eraser.addEventListener('click', () => ink.replaceChildren());
  ink.addEventListener('pointerdown', startStroke);
  ink.addEventListener('pointermove', continueStroke);
  ink.addEventListener('pointerup', endStroke);
  ink.addEventListener('pointercancel', endStroke);
}
