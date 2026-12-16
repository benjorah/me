import assert from 'node:assert/strict';
import { test } from 'node:test';
import { jobs } from '../js/data/jobs.js';
import { projects } from '../js/data/projects.js';
import { diagrams } from '../js/diagrams/definitions.js';
import { contrast, inkFor } from '../js/lib/color.js';
import { stationery } from '../js/papers/theme.js';

const HEX_COLOR = /^#[0-9a-f]{6}$/i;
const papers = [...jobs, ...projects];

test('every paper has its own id', () => {
  assert.equal(new Set(papers.map(({ id }) => id)).size, papers.length);
});

papers.forEach(({ id, paper }) => {
  test(`${id} uses known stationery and readable colors`, () => {
    assert.ok(paper.stationery in stationery);
    assert.match(paper.color, HEX_COLOR);
    assert.match(paper.magnet, HEX_COLOR);
    assert.ok(contrast(paper.color, inkFor(paper.color)) >= 4.5);
  });
});

projects.forEach(({ id, diagram }) => {
  test(`${id} has a diagram`, () => {
    assert.ok(diagram.name in diagrams);
    assert.match(diagram.accent, HEX_COLOR);
  });
});
