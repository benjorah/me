import { renderDiagram } from '../diagrams/render.js';
import { element } from '../lib/dom.js';
import { createPaper } from './paper.js';

function renderSummary({ name, year, stack, summary, diagram }) {
  return [
    renderDiagram(diagram.name),
    element('span', { class: 'paper__title' }, name),
    element('span', { class: 'paper__summary' }, summary),
    element('span', { class: 'paper__meta' }, `${year}, ${stack.join(', ')}`),
  ];
}

function renderPart(heading, text) {
  return element('section', {}, element('h3', { class: 'reader__heading' }, heading), element('p', {}, text));
}

function renderLinks(links) {
  return element(
    'p',
    { class: 'reader__links' },
    ...links.map(({ label, url }) => element('a', { class: 'reader__link', href: url, target: '_blank', rel: 'noopener' }, label)),
  );
}

function renderDetails({ name, year, stack, problem, approach, outcome, links, diagram }) {
  return [
    renderDiagram(diagram.name),
    element(
      'header',
      {},
      element('h2', { class: 'reader__title', id: 'reader-title' }, name),
      element('p', { class: 'reader__meta' }, `${year}, ${stack.join(', ')}`),
    ),
    renderPart('The problem', problem),
    renderPart('What I did', approach),
    renderPart('What changed', outcome),
    ...(links.length > 0 ? [renderLinks(links)] : []),
  ];
}

export function createProjectPaper(project) {
  return createPaper({
    id: project.id,
    kind: 'project',
    label: project.name,
    stack: project.stack,
    theme: { paper: project.paper, accent: project.diagram.accent },
    summary: renderSummary(project),
    renderDetails: () => renderDetails(project),
  });
}
