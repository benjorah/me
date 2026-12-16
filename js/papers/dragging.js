import { isWideBoard } from '../lib/media.js';

const CLICK_TOLERANCE = 6;
const HELD_CLASS = 'paper--held';

function canPickUp({ button, pointerType }) {
  return button === 0 && pointerType !== 'touch' && isWideBoard();
}

function bringToFront(node) {
  const siblings = [...document.querySelectorAll('.paper')];
  const highest = Math.max(...siblings.map((sibling) => Number(getComputedStyle(sibling).zIndex)));
  node.style.zIndex = highest + 1;
}

export function makeDraggable(node) {
  const offset = { x: 0, y: 0 };
  let grip = null;
  let wasDragged = false;

  const pickUp = (event) => {
    wasDragged = false;
    if (!canPickUp(event)) return;
    grip = { startX: event.clientX, startY: event.clientY, offsetX: offset.x, offsetY: offset.y };
    node.setPointerCapture(event.pointerId);
    node.classList.add(HELD_CLASS);
    bringToFront(node);
  };

  const move = ({ clientX, clientY }) => {
    if (!grip) return;
    const distanceX = clientX - grip.startX;
    const distanceY = clientY - grip.startY;
    wasDragged ||= Math.hypot(distanceX, distanceY) > CLICK_TOLERANCE;
    if (!wasDragged) return;
    offset.x = grip.offsetX + distanceX;
    offset.y = grip.offsetY + distanceY;
    node.style.setProperty('--drag-x', `${offset.x}px`);
    node.style.setProperty('--drag-y', `${offset.y}px`);
  };

  const drop = () => {
    grip = null;
    node.classList.remove(HELD_CLASS);
  };

  // The browser fires a click when a drag ends, which would open the paper.
  const swallowClickAfterDrag = (event) => {
    if (wasDragged) event.stopImmediatePropagation();
    wasDragged = false;
  };

  node.addEventListener('pointerdown', pickUp);
  node.addEventListener('pointermove', move);
  node.addEventListener('pointerup', drop);
  node.addEventListener('pointercancel', drop);
  node.addEventListener('click', swallowClickAfterDrag, { capture: true });
}
