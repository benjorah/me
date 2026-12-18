import { element } from '../lib/dom.js';
import { createPaper } from './paper.js';

const NOTES_ON_PAPER = 3;

const heading = (company) => `At ${company}`;

function renderSummary({ company, role, years, stack, notes }) {
  return [
    element('span', { class: 'paper__title' }, heading(company)),
    element('span', { class: 'paper__role' }, role),
    element('span', { class: 'paper__meta' }, years),
    element(
      'span',
      { class: 'paper__notes' },
      ...notes.slice(0, NOTES_ON_PAPER).map((note) => element('span', { class: 'paper__note' }, element('span', {}, note))),
    ),
    element('span', { class: 'paper__meta' }, stack.join(', ')),
  ];
}

function renderDetails({ company, role, years, stack, notes }) {
  return [
    element(
      'header',
      {},
      element('h2', { class: 'reader__title', id: 'reader-title' }, heading(company)),
      element('p', { class: 'reader__role' }, role),
      element('p', { class: 'reader__meta' }, `${years}, ${stack.join(', ')}`),
    ),
    element('ul', { class: 'reader__notes' }, ...notes.map((note) => element('li', {}, note))),
  ];
}

export function createJobPaper(job) {
  return createPaper({
    id: job.id,
    kind: 'job',
    label: `${job.company}, ${job.role}`,
    stack: job.stack,
    theme: { paper: job.paper },
    summary: renderSummary(job),
    renderDetails: () => renderDetails(job),
  });
}
