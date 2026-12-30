import test from 'node:test';
import assert from 'node:assert/strict';
import {
  nextShapeAppearance,
  nextManualColorAppearance,
  nextAutoColorAppearance,
  normalizeAppearance,
} from '../src/appearance.js';

const shapeColors = new Map([
  ['cloud', 'blue'],
  ['ghost', 'purple'],
  ['squircle', 'pink'],
]);

const catalogs = {
  shapeKeys: ['cloud', 'ghost', 'squircle'],
  materialKeys: ['flat', 'plush', 'sticker', 'matrix'],
  colorKeys: ['green', 'blue', 'purple', 'pink', 'orange'],
  shapeColors,
  defaults: { shape: 'cloud', material: 'sticker', color: 'purple', colorTouched: false },
};

test('a manual color sticks when the shape changes', () => {
  const start = { shape: 'cloud', color: 'blue', colorTouched: false };
  const manual = nextManualColorAppearance(start, 'orange');
  assert.deepEqual(manual, { shape: 'cloud', color: 'orange', colorTouched: true });

  const changedShape = nextShapeAppearance(manual, 'ghost', shapeColors);
  assert.equal(changedShape.shape, 'ghost');
  assert.equal(changedShape.color, 'orange');
  assert.equal(changedShape.colorTouched, true);
});

test('auto color can always be restored after a manual color', () => {
  const manual = { shape: 'ghost', color: 'orange', colorTouched: true };
  const automatic = nextAutoColorAppearance(manual, shapeColors);
  assert.deepEqual(automatic, { shape: 'ghost', color: 'purple', colorTouched: false });

  const changedShape = nextShapeAppearance(automatic, 'cloud', shapeColors);
  assert.equal(changedShape.color, 'blue');
  assert.equal(changedShape.colorTouched, false);
});

test('auto color follows the shape defaults without a manual override', () => {
  let appearance = { shape: 'cloud', color: 'blue', colorTouched: false };
  appearance = nextShapeAppearance(appearance, 'squircle', shapeColors);
  assert.equal(appearance.color, 'pink');
  appearance = nextShapeAppearance(appearance, 'ghost', shapeColors);
  assert.equal(appearance.color, 'purple');
  assert.equal(appearance.colorTouched, false);
});

test('manually choosing the current shape default still counts as a manual color', () => {
  const start = { shape: 'cloud', color: 'blue', colorTouched: false };
  const manual = nextManualColorAppearance(start, 'blue');
  assert.equal(manual.colorTouched, true);

  const changedShape = nextShapeAppearance(manual, 'ghost', shapeColors);
  assert.equal(changedShape.color, 'blue');
  assert.equal(changedShape.colorTouched, true);
});

test('missing shape defaults leave the current color untouched', () => {
  const appearance = { shape: 'custom', color: 'green', colorTouched: false };
  assert.equal(nextShapeAppearance(appearance, 'unknown', shapeColors).color, 'green');
  assert.equal(nextAutoColorAppearance(appearance, shapeColors).color, 'green');
});

test('saved appearances preserve a valid manual color and valid shape and finish', () => {
  const saved = { shape: 'ghost', material: 'plush', color: 'green', colorTouched: true };
  assert.deepEqual(normalizeAppearance(saved, catalogs), saved);
});

test('a saved invalid color clears the manual flag and falls back to the shape default', () => {
  const saved = { shape: 'ghost', material: 'flat', color: 'chartreuse', colorTouched: true };
  assert.deepEqual(normalizeAppearance(saved, catalogs), {
    shape: 'ghost',
    material: 'flat',
    color: 'purple',
    colorTouched: false,
  });
});
