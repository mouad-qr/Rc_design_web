import test from 'node:test';
import assert from 'node:assert/strict';
import { NEUTRAL_TILT_STATE, computeTiltFromPointer } from './tilt3d';

test('computeTiltFromPointer returns neutral tilt at center of rect', () => {
  const rect = { left: 100, top: 200, width: 200, height: 400 };
  const result = computeTiltFromPointer(200, 400, rect, 10);
  assert.equal(result.rotateX, 0);
  assert.equal(result.rotateY, 0);
  assert.equal(result.glareX, 50);
  assert.equal(result.glareY, 50);
  assert.equal(result.isActive, true);
});

test('computeTiltFromPointer clamps angles at outer edges', () => {
  const rect = { left: 0, top: 0, width: 300, height: 500 };
  const topLeft = computeTiltFromPointer(-50, -20, rect, 12);
  assert.equal(topLeft.rotateX, 12);
  assert.equal(topLeft.rotateY, -12);
  assert.equal(topLeft.glareX, 0);
  assert.equal(topLeft.glareY, 0);

  const bottomRight = computeTiltFromPointer(400, 700, rect, 12);
  assert.equal(bottomRight.rotateX, -12);
  assert.equal(bottomRight.rotateY, 12);
  assert.equal(bottomRight.glareX, 100);
  assert.equal(bottomRight.glareY, 100);
});

test('computeTiltFromPointer returns neutral fallback on zero-dimension rect', () => {
  const result = computeTiltFromPointer(10, 10, { left: 0, top: 0, width: 0, height: 0 });
  assert.deepEqual(result, NEUTRAL_TILT_STATE);
});
