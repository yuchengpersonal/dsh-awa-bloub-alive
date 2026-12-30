/**
 * Appearance selection state for the pet palette.
 *
 * A manual color stays in effect across shape changes. Choosing auto color
 * clears that override and immediately restores the current shape's default, so
 * later shape changes follow their defaults again.
 */
function nextShapeAppearance(previous, shape, shapeColors) {
  return {
    ...previous,
    shape,
    color: previous.colorTouched
      ? previous.color
      : (shapeColors.get(shape) || previous.color),
  };
}

function nextManualColorAppearance(previous, color) {
  return { ...previous, color, colorTouched: true };
}

function nextAutoColorAppearance(previous, shapeColors) {
  return {
    ...previous,
    color: shapeColors.get(previous.shape) || previous.color,
    colorTouched: false,
  };
}

function normalizeAppearance(saved, {
  shapeKeys,
  materialKeys,
  colorKeys,
  shapeColors,
  defaults,
}) {
  if (!saved || typeof saved !== 'object') return { ...defaults };
  const shape = shapeKeys.includes(saved.shape) ? saved.shape : defaults.shape;
  const material = materialKeys.includes(saved.material) ? saved.material : defaults.material;
  const colorIsValid = colorKeys.includes(saved.color);
  return {
    shape,
    material,
    color: colorIsValid ? saved.color : (shapeColors.get(shape) || defaults.color),
    colorTouched: colorIsValid && saved.colorTouched === true,
  };
}

export {
  nextShapeAppearance,
  nextManualColorAppearance,
  nextAutoColorAppearance,
  normalizeAppearance,
};
