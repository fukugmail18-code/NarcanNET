// Zoom and pan as plain numbers. A point at base position p (the map at k = 1) shows at p * k + (x, y).
// `view` is { width, height, rect }, rect being the map's [x0, y0, x1, y1] at k = 1 in frame pixels.

export const MIN_ZOOM = 1, MAX_ZOOM = 64;
const clampZoom = k => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, k));

// One axis: keep the map's edges outside the frame; a map smaller than the frame sits in its middle.
function fitAxis(offset, start, end, k, size) {
  const length = (end - start) * k;
  if (length <= size) return (size - length) / 2 - start * k;
  return Math.min(-start * k, Math.max(size - end * k, offset));
}

/** The same view, with the zoom in range and the map covering the frame. */
export function clampView(t, view) {
  const [x0, y0, x1, y1] = view.rect ?? [0, 0, view.width, view.height];
  const k = clampZoom(t.k);
  return { k, x: fitAxis(t.x, x0, x1, k, view.width), y: fitAxis(t.y, y0, y1, k, view.height) };
}

/** Zoom by `factor` about the frame point [cx, cy], which stays put unless the frame edge stops it. */
export function zoomBy(t, factor, [cx, cy], view) {
  const k = clampZoom(t.k * factor), ratio = k / t.k;
  return clampView({ k, x: cx - (cx - t.x) * ratio, y: cy - (cy - t.y) * ratio }, view);
}

export const panBy = (t, dx, dy, view) => clampView({ k: t.k, x: t.x + dx, y: t.y + dy }, view);

/** The view at zoom k with the base point [px, py] in the middle of the frame. */
export const centreOn = ([px, py], k, view) => clampView({ k, x: view.width / 2 - px * k, y: view.height / 2 - py * k }, view);
