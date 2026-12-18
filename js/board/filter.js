import { element } from '../lib/dom.js';
import { topicsIn, topicsOf } from './topics.js';

const EVERYTHING = 'All';

export function createFilter(container, papers, menu) {
  const topics = topicsIn(papers.map(({ stack }) => stack), menu);
  const options = [EVERYTHING, ...topics].map((topic) => ({
    topic,
    button: element('button', { class: 'filter__option', type: 'button' }, topic),
  }));

  const select = (chosen) => {
    options.forEach(({ topic, button }) => button.setAttribute('aria-pressed', topic === chosen));
    papers.forEach(({ node, stack }) => {
      node.classList.toggle('paper--faded', chosen !== EVERYTHING && !topicsOf(stack, menu).includes(chosen));
    });
  };

  options.forEach(({ topic, button }) => button.addEventListener('click', () => select(topic)));
  container.append(...options.map(({ button }) => button));
  select(EVERYTHING);
}
