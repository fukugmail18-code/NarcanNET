// Fitting the Mercator map of the Americas into a frame.
import { geoMercator } from 'd3-geo';

/**
 * A projection for `bounds` [[west, south], [east, north]] in a { width, height } frame.
 * 'contain' shows all of it; 'cover' fills the frame, cropped around `focus` [lon, lat].
 * Returns project(lon, lat) -> [x, y], invert([x, y]) -> [lon, lat], and rect, the bounds in frame pixels.
 */
export function fitMap([[west, south], [east, north]], { width, height }, { fit = 'contain', focus } = {}) {
  const unit = geoMercator().scale(1).translate([0, 0]);
  const [ax0, ay0] = unit([west, north]), [ax1, ay1] = unit([east, south]);
  const w = ax1 - ax0, h = ay1 - ay0;
  const s = fit === 'cover' ? Math.max(width / w, height / h) : Math.min(width / w, height / h);
  let tx = (width - (ax0 + ax1) * s) / 2, ty = (height - (ay0 + ay1) * s) / 2;
  if (fit === 'cover' && focus) {
    const [fx, fy] = unit(focus);
    tx = Math.min(-ax0 * s, Math.max(width - ax1 * s, width / 2 - fx * s));
    ty = Math.min(-ay0 * s, Math.max(height - ay1 * s, height / 2 - fy * s));
  }
  const projection = geoMercator().scale(s).translate([tx, ty]);
  return {
    project: (lon, lat) => projection(Array.isArray(lon) ? lon : [lon, lat]),
    invert: point => projection.invert(point),
    rect: [ax0 * s + tx, ay0 * s + ty, ax1 * s + tx, ay1 * s + ty],
    scale: s,
  };
}
