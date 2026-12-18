import assert from 'node:assert/strict';
import { test } from 'node:test';
import { topicsIn, topicsOf } from '../js/board/topics.js';
import { jobs } from '../js/data/jobs.js';
import { menu } from '../js/data/menu.js';
import { projects } from '../js/data/projects.js';

const sample = { hidden: ['C++'], renamed: { LangChain: 'AI engineering' } };

test('hidden technologies are left out of the menu', () => {
  assert.deepEqual(topicsOf(['C#', 'C++'], sample), ['C#']);
});

test('renamed technologies show under their new name', () => {
  assert.deepEqual(topicsOf(['Go', 'LangChain'], sample), ['Go', 'AI engineering']);
});

test('each topic appears once across papers', () => {
  assert.deepEqual(topicsIn([['Go', 'React'], ['React', 'LangChain']], sample), ['Go', 'React', 'AI engineering']);
});

test('the menu only hides or renames technologies that a paper uses', () => {
  const used = new Set([...jobs, ...projects].flatMap(({ stack }) => stack));
  [...menu.hidden, ...Object.keys(menu.renamed)].forEach((technology) => assert.ok(used.has(technology), technology));
});
