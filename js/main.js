import { renderDrawings } from './board/drawings.js';
import { createFilter } from './board/filter.js';
import { createMarkers } from './board/markers.js';
import { drawings } from './data/drawings.js';
import { jobs } from './data/jobs.js';
import { menu } from './data/menu.js';
import { projects } from './data/projects.js';
import { makeDraggable } from './papers/dragging.js';
import { createJobPaper } from './papers/job.js';
import { createProjectPaper } from './papers/project.js';
import { createReader } from './reader/reader.js';

const find = (selector) => document.querySelector(selector);

const jobPapers = jobs.map(createJobPaper);
const projectPapers = projects.map(createProjectPaper);
const papers = [...jobPapers, ...projectPapers];

find('[data-papers="jobs"]').append(...jobPapers.map(({ node }) => node));
find('[data-papers="projects"]').prepend(...projectPapers.map(({ node }) => node));

Object.entries(drawings).forEach(([layer, pieces]) => renderDrawings(find(`[data-drawings="${layer}"]`), pieces));
createFilter(find('[data-filter]'), papers, menu);

const reader = createReader({
  dialog: find('[data-reader]'),
  sheet: find('[data-reader-sheet]'),
  content: find('[data-reader-content]'),
  closeButton: find('[data-reader-close]'),
});

papers.forEach((paper) => {
  makeDraggable(paper.node);
  paper.node.addEventListener('click', () => reader.open(paper));
});

createMarkers({
  ink: find('[data-ink]'),
  markers: [...document.querySelectorAll('[data-marker]')],
  eraser: find('[data-eraser]'),
});
