const wideBoard = window.matchMedia('(min-width: 1240px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export const isWideBoard = () => wideBoard.matches;
export const prefersReducedMotion = () => reducedMotion.matches;
