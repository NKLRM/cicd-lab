const test = require('node:test');
const assert = require('node:assert/strict');
const { findClashes } = require('../src/findClashes');

test('1. No sessions -> empty list', () => {
  assert.deepEqual(findClashes([]), []);
});

test('2. Two overlapping sessions in the same room -> exactly one pair', () => {
  const a = { room: '301', day: 'Mon', start: 540, end: 600 };
  const b = { room: '301', day: 'Mon', start: 570, end: 630 };
  assert.deepEqual(findClashes([a, b]), [[a, b]]);
});

test('3. Back-to-back sessions (09:00-10:00 and 10:00-11:00) -> no pair', () => {
  const a = { room: '301', day: 'Mon', start: 540, end: 600 };
  const b = { room: '301', day: 'Mon', start: 600, end: 660 };
  assert.deepEqual(findClashes([a, b]), []);
});

test('4. Each clashing pair appears only once (A-B, not also B-A)', () => {
  const a = { room: '301', day: 'Mon', start: 540, end: 600 };
  const b = { room: '301', day: 'Mon', start: 570, end: 630 };
  const result = findClashes([a, b]);
  assert.equal(result.length, 1);
  assert.deepEqual(result, [[a, b]]);
});
