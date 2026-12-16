import assert from 'node:assert/strict';
import { test } from 'node:test';
import { contrast, inkFor, readableInk } from '../js/lib/color.js';

test('contrast runs from 1 for equal colors to 21 for black on white', () => {
  assert.equal(contrast('#336699', '#336699'), 1);
  assert.equal(Math.round(contrast('#000000', '#ffffff')), 21);
});

test('contrast ignores the order of the colors', () => {
  assert.equal(contrast('#25508d', '#ffffff'), contrast('#ffffff', '#25508d'));
});

test('ink is dark on light paper and white on dark paper', () => {
  assert.equal(inkFor('#fff3bd'), '#23282b');
  assert.equal(inkFor('#25508d'), '#ffffff');
});

test('a preferred ink is kept only while it can be read', () => {
  assert.equal(readableInk('#fff3bd', '#1f3f8f', 4.5), '#1f3f8f');
  assert.equal(readableInk('#25508d', '#1f3f8f', 4.5), '#ffffff');
});
