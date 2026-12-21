/**
 * One large, moving picture (scenes.js) shared by many portals, two ways:
 *   the jigsaw pattern: interlocking pieces that fly in from wherever they were and lock into the picture;
 *   any other pattern: every portal is a window onto the same picture, so its part always lines up with the next one's.
 */
import { COLS, ROWS } from './patterns.js';
import { edge } from './materials.js';
import { LARGE, shapePath } from './sprites.js';
import { shadeOf } from './lens.js';

export { COLS, ROWS };
export const PAD = 1.6; // a piece's sheet is this much larger than its cell, to hold the tabs

const knob = (c, r, across) => ((Math.sin((c + 1) * 91.7 + (r + 1) * 47.3 + (across ? 13 : 0)) * 1e4) % 1 + 1) % 1 > 0.5 ? 1 : -1;
/** Which way each side of a piece bulges: top, right, bottom, left; 0 is a straight outer edge. Neighbours always match. */
export const sidesOf = (c, r) => [r ? -knob(c, r - 1, true) : 0, c < COLS - 1 ? knob(c, r, false) : 0, r < ROWS - 1 ? knob(c, r, true) : 0, c ? -knob(c - 1, r, false) : 0];

/** Where piece i belongs, and its sides. `tall`: the grid lies on its side. */
export function pieceOf(i, tall) {
  const c = i % COLS, r = Math.floor(i / COLS), s = sidesOf(c, r);
  return tall ? { c: r, r: c, sides: [s[3], s[2], s[1], s[0]] } : { c, r, sides: s };
}

export function piecePath(g, sides, x, y, s) {
  const corner = [[x, y], [x + s, y], [x + s, y + s], [x, y + s]], along = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  g.beginPath(); g.moveTo(x, y);
  sides.forEach((bulge, k) => {
    const [ox, oy] = corner[k], [ax, ay] = along[k], nx = ay, ny = -ax, q = (u, v) => [ox + (ax * u + nx * v * bulge) * s, oy + (ay * u + ny * v * bulge) * s];
    if (!bulge) g.lineTo(...q(1, 0));
    else { g.bezierCurveTo(...q(0.2, 0), ...q(0.5, -0.1), ...q(0.4, 0.09)); g.bezierCurveTo(...q(0.29, 0.29), ...q(0.71, 0.29), ...q(0.6, 0.09)); g.bezierCurveTo(...q(0.5, -0.1), ...q(0.8, 0), ...q(1, 0)); }
  });
  g.closePath();
}

/** The cut of piece i, to lay over its part of the picture: a lit side, a dark side, and the chosen metal along the edge. */
export function cutPiece(canvas, i, cell, tall, rim) {
  const { sides } = pieceOf(i, tall), size = Math.min(560, Math.round(cell * PAD * Math.min(1.5, globalThis.devicePixelRatio || 1))), s = size / PAD, m = (size - s) / 2;
  canvas.width = canvas.height = size; canvas.pad = PAD;
  const g = canvas.getContext('2d'); if (!g) return;
  g.save(); piecePath(g, sides, m, m, s); g.clip(); g.lineJoin = 'round';
  g.save(); g.translate(1.8, 1.8); piecePath(g, sides, m, m, s); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; g.stroke(); g.restore();
  g.save(); g.translate(-1.8, -1.8); piecePath(g, sides, m, m, s); g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 3; g.stroke(); g.restore();
  if (rim !== 'none') edge(g, rim, size * 0.36, () => piecePath(g, sides, m, m, s));
  g.restore();
  g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 0.8; piecePath(g, sides, m, m, s); g.stroke();
}

// ── Windows: the lens and the rim, to lay over a portal's part of the picture ──
const lids = new Map();
export function lidOf(shape, lens, rim) {
  const key = `${shape}|${lens}|${rim}`;
  if (lids.has(key)) return lids.get(key);
  const c = document.createElement('canvas'); c.width = c.height = LARGE; lids.set(key, c);
  const g = c.getContext('2d'); if (!g) return c;
  g.save(); shapePath(g, shape, LARGE); g.clip(); if (lens !== 'flat') { g.globalAlpha = 0.5; g.drawImage(shadeOf(shape, lens), 0, 0, LARGE, LARGE); } g.restore();
  if (rim === 'none') { g.strokeStyle = 'rgba(255,255,255,.34)'; g.lineWidth = 2; shapePath(g, shape, LARGE, 1.4); g.stroke(); } else edge(g, rim, LARGE, inset => shapePath(g, shape, LARGE, inset));
  return c;
}
