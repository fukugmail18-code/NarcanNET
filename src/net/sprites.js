/**
 * What one portal looks like, painted once to a small canvas and then only moved: its picture, or a drawing inlaid in
 * the material it is made of, with a finish cut into it, bent through the lens, cut to its shape, with a rim.
 */
import { bend, LENS_SIZE as S } from './lens.js';
import { shapePath } from './shape.js';
import { band, edge, finishOf, isMaterial, sheetOf } from './materials.js';

export { shapePath };
export const SPRITE = S, LARGE = Math.round(S * 1.5); // portals seen large are painted finer

/** What lies over a watch: glass, or a band of the material round it. */
export function weave(g, fabric, shape = 'circle') {
  if (fabric === 'glass') {
    const f = g.createLinearGradient(0, 0, S, S);
    f.addColorStop(0, 'rgba(255,255,255,.4)'); f.addColorStop(0.42, 'rgba(255,255,255,0)'); f.addColorStop(1, 'rgba(127,231,255,.18)');
    g.fillStyle = f; g.fillRect(0, 0, S, S);
  } else if (isMaterial(fabric)) g.drawImage(band(shape, { fabric, finish: 'none', tone: '#d5432c' }, LARGE), 0, 0, S, S);
}

/** Lay a picture or a drawing, the material and the finish on top of one another, w × h. */
export function compose(g, source, w, h, { fabric, finish, tone, art }) {
  const solid = isMaterial(fabric), cover = (img, W = img.naturalWidth || img.width, H = img.naturalHeight || img.height) => { const k = Math.max(w / W, h / H); g.drawImage(img, (w - W * k) / 2, (h - H * k) / 2, W * k, H * k); };
  // One sheet covers a portal; a large puzzle takes several, each the mirror of the last, so no seam shows.
  const lay = img => { const t = Math.max(w, h) > 700 ? 520 : Math.max(w, h); for (let y = 0; y * t < h; y += 1) for (let x = 0; x * t < w; x += 1) { g.save(); g.translate(x * t + (x % 2 ? t : 0), y * t + (y % 2 ? t : 0)); g.scale(x % 2 ? -1 : 1, y % 2 ? -1 : 1); g.drawImage(img, 0, 0, t, t); g.restore(); } };
  if (art && solid) {
    lay(sheetOf(fabric, tone)); if (finish !== 'none') lay(finishOf(finish));
    g.save(); g.shadowColor = 'rgba(0,0,0,.75)'; g.shadowBlur = h * 0.012; g.shadowOffsetX = g.shadowOffsetY = h * 0.005; cover(source); g.restore();
    g.save(); g.globalCompositeOperation = 'soft-light'; g.globalAlpha = 0.5; lay(sheetOf(fabric, tone)); g.restore(); // the grain runs on through the inlay
    return;
  }
  cover(source);
  if (solid) { g.save(); g.globalCompositeOperation = 'soft-light'; g.globalAlpha = 0.28; // a photo stays clear: only a trace of the grain
    lay(sheetOf(fabric, tone)); g.restore(); }
  if (finish !== 'none' && (art || Math.max(w, h) <= 700)) { g.save(); g.globalAlpha = art ? 0.8 : 0.4; // never over a large photo
    lay(finishOf(finish)); g.restore(); }
}

const table = typeof document === 'undefined' ? null : document.createElement('canvas');
/** Paint the finished portal. kind: flat | convex | concave. */
export function bake(canvas, source, { shape, kind, fabric, finish = 'none', edge: rim = 'none', tone, art = false, size = S }) {
  const g = canvas.getContext('2d'); if (!g) return;
  let src = source;
  if (isMaterial(fabric) || finish !== 'none') {
    if (table.width !== size) table.width = table.height = size;
    const q = table.getContext('2d'); q.clearRect(0, 0, size, size); compose(q, source, size, size, { fabric, finish, tone, art }); src = table;
  }
  if (canvas.width !== size) canvas.width = canvas.height = size;
  if (kind === 'flat') {
    const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height, m = Math.min(w, h);
    g.clearRect(0, 0, size, size); g.drawImage(src, (w - m) / 2, (h - m) / 2, m, m, 0, 0, size, size);
  } else bend(canvas, src, shape, kind, size);
  if (fabric === 'glass') { g.save(); g.scale(size / S, size / S); weave(g, 'glass'); g.restore(); }
  if (isMaterial(fabric) && !art) { g.save(); g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = size * 0.03; g.drawImage(band(shape, { fabric, finish, tone }, size), 0, 0); g.restore(); }
  cut(canvas, shape);
  if (rim === 'none') { g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 1.6; shapePath(g, shape, size, 1.2); g.stroke(); } else edge(g, rim, size, inset => shapePath(g, shape, size, inset));
}

/** Keep only what is inside the shape. */
function cut(canvas, shape) {
  const g = canvas.getContext('2d'); if (!g) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = 'destination-in'; g.fillStyle = '#000';
  shapePath(g, shape, canvas.width); g.fill(); g.restore();
}
