/**
 * The city a member is in, after the founder's reference: thousands of small buildings in cyan, blue and violet, hot
 * pink along the water and the wide roads, black streets, a dark river. Every city is drawn from its own name, so
 * Tucson never looks like Boston. The streets bend; `warp` bends routes with them. Simulated geography.
 */
import { MAP_W, MAP_H } from './citymap.js';

const BLOCK = 75;
const seedOf = name => [...String(name)].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/** How this city's streets bend: straight-grid map pixels in, drawn map pixels out. */
export function warpOf(name) {
  const r = rng(seedOf(name)), a = r() * 6, b = r() * 6, c = r() * 6, ax = 26 + r() * 26, ay = 22 + r() * 24;
  return ([x, y]) => [x + Math.sin(y / 210 + a) * ax + Math.sin((x + y) / 330 + c) * 18, y + Math.sin(x / 250 + b) * ay + Math.cos((x - y) / 380 + c) * 14];
}

const COOL = ['#1f93b4', '#2bb3cf', '#2f7fd0', '#3f68cf', '#4f55c4', '#6a4cc0', '#2a9fa6', '#5b86e0'];
const HOT = ['#ff2fa0', '#e81f8f', '#c93cf0', '#a23ce0', '#ff8cc6', '#ffd3e6'];

export function drawNeon(canvas, name = 'Kensington, PA', { scale = 1.6 } = {}) {
  canvas.width = MAP_W * scale; canvas.height = MAP_H * scale;
  const g = canvas.getContext('2d'); if (!g) return canvas;
  const r = rng(seedOf(name) + 1), warp = warpOf(name);
  g.scale(scale, scale);
  g.fillStyle = '#030406'; g.fillRect(0, 0, MAP_W, MAP_H);
  // Hot districts, parks, and the river's course
  const spots = Array.from({ length: 5 }, () => [r() * MAP_W, r() * MAP_H, 70 + r() * 120]);
  const parks = Array.from({ length: 3 }, () => [Math.floor(r() * 16) * BLOCK, Math.floor(r() * 12) * BLOCK, 1 + Math.floor(r() * 2)]);
  const flip = r() < 0.5, y0 = MAP_H * (0.62 + r() * 0.16), lean = 90 + r() * 130, riverY = x => { const u = flip ? MAP_W - x : x; return y0 + Math.sin(u / 240 + 1) * 46 + (u / MAP_W - 0.5) * lean; };
  const quad = (x, y, w, h) => { const p = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(warp); g.beginPath(); p.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.fill(); };

  for (let bx = -2 * BLOCK; bx < MAP_W + 2 * BLOCK; bx += BLOCK) for (let by = -2 * BLOCK; by < MAP_H + 2 * BLOCK; by += BLOCK) {
    if (parks.some(([x, y, n]) => bx >= x && bx < x + n * BLOCK && by >= y && by < y + n * BLOCK)) { g.fillStyle = '#0c1216'; quad(bx + 5, by + 5, BLOCK - 10, BLOCK - 10); continue; }
    const cx = bx + BLOCK / 2, cy = by + BLOCK / 2, water = Math.abs(cy - riverY(cx));
    const heat = Math.max(0, 1 - water / 150) * 0.75 + spots.reduce((s, [x, y, q]) => s + Math.max(0, 1 - Math.hypot(cx - x, cy - y) / q) * 0.55, 0);
    const tall = r() < 0.5, rows = 2 + Math.floor(r() * 2), cols = heat > 0.6 ? 3 + Math.floor(r() * 3) : 6 + Math.floor(r() * 4), base = Math.floor(r() * COOL.length);
    const aw = (BLOCK - 11) / cols, ah = (BLOCK - 11) / rows;
    for (let i = 0; i < cols; i += 1) for (let j = 0; j < rows; j += 1) {
      if (r() < 0.05 + heat * 0.12) continue;
      const x = 5.5 + i * aw, y = 5.5 + j * ah, w = aw - 1.5, h = (ah - 2.4) * (0.72 + r() * 0.28);
      const hot = r() < heat * 0.8 + 0.035;
      g.fillStyle = hot ? HOT[Math.floor(r() * HOT.length)] : COOL[(base + Math.floor(r() * 3)) % COOL.length];
      g.globalAlpha = hot ? 0.95 : 0.55 + r() * 0.45;
      if (tall) quad(bx + x, by + y, w, h); else quad(bx + y, by + x, h, w);
    }
  }
  g.globalAlpha = 1;
  // The river, its banks, and the two avenues that bridge it
  const line = (pts, width, color) => { g.strokeStyle = color; g.lineWidth = width; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => { const [a, b] = warp(p); if (i) g.lineTo(a, b); else g.moveTo(a, b); }); g.stroke(); };
  const course = Array.from({ length: 60 }, (_, i) => { const x = -80 + i * 24; return [x, riverY(x)]; });
  line(course, 92, '#030406'); line(course, 76, '#15161a'); line(course, 60, '#1b1c20');
  for (const x of [BLOCK * 4, BLOCK * 11]) line(Array.from({ length: 24 }, (_, i) => [x, -60 + i * 46]), 11, '#030406');
  line(Array.from({ length: 30 }, (_, i) => [-60 + i * 46, BLOCK * 6]), 11, '#030406');
  return canvas;
}

/** A street route, cut fine enough to follow the bends. */
export function bendRoute(pts, warp) {
  const out = [];
  pts.forEach((p, i) => {
    if (!i) { out.push(warp(p)); return; }
    const q = pts[i - 1], n = Math.max(1, Math.ceil(Math.hypot(p[0] - q[0], p[1] - q[1]) / 14));
    for (let k = 1; k <= n; k += 1) out.push(warp([q[0] + (p[0] - q[0]) * k / n, q[1] + (p[1] - q[1]) * k / n]));
  });
  return out;
}
