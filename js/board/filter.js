import { element } from '../lib/dom.js';

const EVERYTHING = 'All';

export function technologiesIn(papers) {
  return [...new Set(papers.flatMap(({ stack }) => stack))];
}

export function createFilter(container, papers) {
  const options = [EVERYTHING, ...technologiesIn(papers)].map((technology) => ({
    technology,
    button: element('button', { class: 'filter__option', type: 'button' }, technology),
  }));

  const select = (chosen) => {
    options.forEach(({ technology, button }) => button.setAttribute('aria-pressed', technology === chosen));
    papers.forEach(({ node, stack }) => {
      node.classList.toggle('paper--faded', chosen !== EVERYTHING && !stack.includes(chosen));
    });
  };

  options.forEach(({ technology, button }) => button.addEventListener('click', () => select(technology)));
  container.append(...options.map(({ button }) => button));
  select(EVERYTHING);
}
