import { element } from '../lib/dom.js';
import { applyPaperTheme } from './theme.js';

const MAGNET_CLASS = {
  job: 'magnet',
  project: 'magnet magnet--bar',
};

export function createPaper({ id, kind, label, stack, theme, summary, renderDetails }) {
  const sheet = element(
    'span',
    { class: `paper__sheet stationery stationery--${theme.paper.stationery}` },
    ...summary,
  );
  const node = element(
    'button',
    { id, class: `paper paper--${kind}`, type: 'button', 'aria-haspopup': 'dialog', 'aria-label': `${label}. Read more` },
    sheet,
    element('span', { class: MAGNET_CLASS[kind], 'aria-hidden': 'true' }),
  );
  applyPaperTheme(node, theme);

  return { node, sheet, stack, theme, renderDetails };
}
