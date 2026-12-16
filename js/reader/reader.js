import { prefersReducedMotion } from '../lib/media.js';
import { applyPaperTheme } from '../papers/theme.js';

const FLIGHT_MS = 280;
const AWAY_CLASS = 'paper--away';
const IN_HAND = { translate: '0px 0px', scale: 1, rotate: '0deg' };

function positionOnBoard(paper, sheet) {
  const from = paper.node.getBoundingClientRect();
  const to = sheet.getBoundingClientRect();
  const x = from.left + from.width / 2 - (to.left + to.width / 2);
  const y = from.top - to.top;
  return {
    translate: `${x}px ${y}px`,
    scale: from.width / to.width,
    rotate: getComputedStyle(paper.node).rotate,
  };
}

export function createReader({ dialog, sheet, content, closeButton }) {
  let current = null;

  const fly = (direction) => {
    sheet.getAnimations().forEach((animation) => animation.cancel());
    const options = {
      duration: prefersReducedMotion() ? 0 : FLIGHT_MS,
      easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)',
      fill: 'forwards',
      direction,
    };
    return sheet.animate([positionOnBoard(current, sheet), IN_HAND], options).finished;
  };

  const open = (paper) => {
    current = paper;
    sheet.className = `reader__sheet stationery stationery--${paper.theme.paper.stationery}`;
    applyPaperTheme(sheet, paper.theme);
    content.replaceChildren(...paper.renderDetails());
    dialog.showModal();
    dialog.scrollTop = 0;
    dialog.classList.add('reader--open');
    paper.node.classList.add(AWAY_CLASS);
    return fly('normal').catch(ignoreCancelledFlight);
  };

  const close = async () => {
    dialog.classList.remove('reader--open');
    try {
      await fly('reverse');
      dialog.close();
    } catch (error) {
      ignoreCancelledFlight(error);
    }
  };

  closeButton.addEventListener('click', close);
  dialog.addEventListener('click', ({ target }) => {
    if (target === dialog) close();
  });
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });
  dialog.addEventListener('close', () => {
    dialog.classList.remove('reader--open');
    current.node.classList.remove(AWAY_CLASS);
  });

  return { open };
}

function ignoreCancelledFlight(error) {
  if (error.name !== 'AbortError') throw error;
}
