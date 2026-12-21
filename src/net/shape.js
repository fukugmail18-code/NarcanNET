/** The portal shapes: as clip paths for the page, and as paths on a canvas. */

/** A jigsaw piece as a polygon: a tab on the top and the right, a hole in the bottom and the left (puzzle.js cuts with the same curve). */
function piecePolygon() {
  const B = 0.8, X = 0.005, Y = 0.195, out = [];
  const bez = (p, a, b, q, n = 9) => { for (let i = 1; i <= n; i += 1) { const t = i / n, u = 1 - t; out.push([0, 1].map(k => u ** 3 * p[k] + 3 * u * u * t * a[k] + 3 * u * t * t * b[k] + t ** 3 * q[k])); } };
  const corner = [[X, Y], [X + B, Y], [X + B, Y + B], [X, Y + B]], along = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  [1, 1, -1, -1].forEach((bulge, k) => {
    const [ox, oy] = corner[k], [ax, ay] = along[k], nx = ay, ny = -ax, q = (u, v) => [ox + (ax * u + nx * v * bulge) * B, oy + (ay * u + ny * v * bulge) * B];
    bez(q(0, 0), q(0.2, 0), q(0.5, -0.1), q(0.4, 0.09)); bez(q(0.4, 0.09), q(0.29, 0.29), q(0.71, 0.29), q(0.6, 0.09)); bez(q(0.6, 0.09), q(0.5, -0.1), q(0.8, 0), q(1, 0));
  });
  return `polygon(${out.map(([x, y]) => `${(Math.min(1, Math.max(0, x)) * 100).toFixed(2)}% ${(Math.min(1, Math.max(0, y)) * 100).toFixed(2)}%`).join(', ')})`;
}
export const SHAPE_CLIP = {
  square: 'inset(0 round 10%)', triangle: 'polygon(50% 3%, 97% 94%, 3% 94%)', diamond: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)',
  pentagon: 'polygon(50% 0, 100% 38%, 81% 100%, 19% 100%, 0 38%)', hexagon: 'polygon(25% 4%, 75% 4%, 100% 50%, 75% 96%, 25% 96%, 0 50%)',
  octagon: 'polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%)',
  star: 'polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
  circle: 'circle(50%)',
  puzzle: piecePolygon(),
};
const TAU = Math.PI * 2;
/** The corners of a shape, 0..1 across its box; none for circles and squares. */
export const CORNERS = Object.fromEntries(Object.entries(SHAPE_CLIP).map(([id, css]) => [id, [...css.matchAll(/([\d.]+)%? ([\d.]+)%?(?=,|\))/g)].map(m => [m[1] / 100, m[2] / 100])]));

/** The shape as a path on a canvas of size s, its top left corner at (x, y). */
export function shapePath(g, shape, s, inset = 0, x = 0, y = 0) {
  g.beginPath();
  const pts = CORNERS[shape] ?? [];
  if (shape === 'square') g.roundRect(x + inset, y + inset, s - inset * 2, s - inset * 2, s * 0.1);
  else if (shape === 'circle' || !pts.length) g.arc(x + s / 2, y + s / 2, Math.max(0, s / 2 - inset - 0.5), 0, TAU);
  else {
    const k = s - inset * 2;
    pts.forEach(([px, py], i) => { const a = x + s / 2 + (px - 0.5) * k, b = y + s / 2 + (py - 0.5) * k; if (i) g.lineTo(a, b); else g.moveTo(a, b); });
    g.closePath();
  }
}
