import assert from 'node:assert/strict';
import { test } from 'node:test';
import { arrow, box } from '../js/diagrams/shapes.js';

test('a box is drawn from its top left corner and closed', () => {
  assert.equal(box(10, 20, 30, 40), 'M10 20h30v40h-30z');
});

test('an arrow has a line and a head that meets at its tip', () => {
  assert.equal(arrow(0, 0, 100, 0), 'M0 0L100 0M93.0 -3.8L100 0L93.0 3.8');
});
