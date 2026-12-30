/**
 * Place the appearance panel beside the pet rather than over it.
 *
 * The first render uses an estimate; the Client measures scrollHeight before
 * paint and calls this again. All coordinates are CSS pixels in the viewport.
 */
function clamp(value, low, high) {
  return value < low ? low : value > high ? high : value;
}

function computeMenuPlacement({
  petX,
  petY,
  petSize,
  viewportWidth,
  viewportHeight,
  width,
  contentHeight,
  edge = 8,
  gap = 10,
}) {
  const height = Math.min(
    Math.max(160, contentHeight),
    Math.max(160, viewportHeight - edge * 2),
  );
  const centeredLeft = clamp(
    petX + petSize / 2 - width / 2,
    edge,
    Math.max(edge, viewportWidth - width - edge),
  );

  const above = petY - gap - height;
  if (above >= edge) return { left: centeredLeft, top: above, width, maxHeight: height };

  const below = petY + petSize + gap;
  if (below + height <= viewportHeight - edge) {
    return { left: centeredLeft, top: below, width, maxHeight: height };
  }

  const sideTop = clamp(
    petY + petSize / 2 - height / 2,
    edge,
    Math.max(edge, viewportHeight - height - edge),
  );
  const leftSide = petX - gap - width;
  if (leftSide >= edge) return { left: leftSide, top: sideTop, width, maxHeight: height };
  const rightSide = petX + petSize + gap;
  if (rightSide + width <= viewportWidth - edge) {
    return { left: rightSide, top: sideTop, width, maxHeight: height };
  }

  // No side has room for the full panel. Use the larger vertical region and
  // let the menu scroll there so it still does not cover the pet.
  const aboveSpace = petY - edge - gap;
  const belowSpace = viewportHeight - edge - (petY + petSize + gap);
  if (belowSpace >= aboveSpace) {
    const maxHeight = Math.max(120, Math.min(contentHeight, belowSpace));
    return { left: centeredLeft, top: below, width, maxHeight };
  }
  const maxHeight = Math.max(120, Math.min(contentHeight, aboveSpace));
  return {
    left: centeredLeft,
    top: Math.max(edge, petY - gap - maxHeight),
    width,
    maxHeight,
  };
}

export { computeMenuPlacement };
