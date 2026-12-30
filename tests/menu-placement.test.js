import test from 'node:test';
import assert from 'node:assert/strict';
import { computeMenuPlacement } from '../src/menu-placement.js';

const petSize = 192;

function intersectsPet(placement, petX, petY) {
  const right = placement.left + placement.width;
  const bottom = placement.top + placement.maxHeight;
  return placement.left < petX + petSize
    && right > petX
    && placement.top < petY + petSize
    && bottom > petY;
}

test('a mid-screen pet opens the palette beside it instead of on top', () => {
  const placement = computeMenuPlacement({
    petX: 853,
    petY: 233,
    petSize,
    viewportWidth: 1068,
    viewportHeight: 820,
    width: 276,
    contentHeight: 530,
  });
  assert.equal(placement.left, 567);
  assert.equal(placement.top, 64);
  assert.equal(placement.maxHeight, 530);
  assert.equal(intersectsPet(placement, 853, 233), false);
  assert.ok(placement.left + placement.width <= 853 - 10);
});

test('a pet near the top uses a side panel when below would fall off-screen', () => {
  const placement = computeMenuPlacement({
    petX: 830,
    petY: 92,
    petSize,
    viewportWidth: 1068,
    viewportHeight: 820,
    width: 276,
    contentHeight: 530,
  });
  assert.equal(intersectsPet(placement, 830, 92), false);
  assert.ok(placement.top >= 8 && placement.top + placement.maxHeight <= 812);
  assert.ok(placement.left + placement.width <= 830 - 10 || placement.left >= 830 + petSize + 10);
});

test('a short viewport scrolls the palette below the pet without covering it', () => {
  const placement = computeMenuPlacement({
    petX: 140,
    petY: 150,
    petSize,
    viewportWidth: 480,
    viewportHeight: 500,
    width: 276,
    contentHeight: 540,
  });
  assert.equal(placement.top, 352);
  assert.equal(placement.maxHeight, 140);
  assert.equal(intersectsPet(placement, 140, 150), false);
  assert.ok(placement.left + placement.width <= 472);
});

test('above placement wins when it fits and stays inside the viewport', () => {
  const placement = computeMenuPlacement({
    petX: 700,
    petY: 620,
    petSize,
    viewportWidth: 1068,
    viewportHeight: 820,
    width: 276,
    contentHeight: 480,
  });
  assert.equal(placement.top, 130);
  assert.equal(placement.maxHeight, 480);
  assert.equal(intersectsPet(placement, 700, 620), false);
});
