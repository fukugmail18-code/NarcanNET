/**
 * What the portals are made of. Each material is worked out point by point (grain, weave, veins, polish) on a small
 * sheet, once, then reused: MATERIALS are the stuff itself, FINISHES are cut into its surface, EDGES run round the rim.
 */
import { shapePath } from './shape.js';

export const MATERIAL_GROUPS = {
  Metals: ['steel', 'chrome', 'gold', 'copper', 'gunmetal', 'damascus', 'titanium'],
  Plastics: ['acrylic', 'satin', 'tortoise', 'resin', 'rubber'],
  Natural: ['walnut', 'oak', 'ebony', 'marble', 'onyx', 'terrazzo', 'slate', 'pearl'],
  Tactile: ['carbon', 'kevlar', 'leather', 'ceramic'],
};
export const MATERIALS = Object.values(MATERIAL_GROUPS).flat();
export const FINISHES = ['none', 'dots', 'pinstripe', 'grated', 'twotone', 'knurled', 'guilloche', 'hammered', 'perforated'];
export const EDGES = ['none', 'gold', 'silver', 'goldsilver', 'copper', 'black', 'coin'];
/** For "mixed": combinations that belong together, material, finish and edge. */
export const COMBOS = [
  ['walnut', 'none', 'gold'], ['carbon', 'none', 'silver'], ['steel', 'guilloche', 'gold'], ['marble', 'none', 'goldsilver'], ['gunmetal', 'pinstripe', 'copper'],
  ['tortoise', 'none', 'gold'], ['gold', 'guilloche', 'black'], ['leather', 'dots', 'gold'], ['onyx', 'twotone', 'gold'], ['ceramic', 'none', 'silver'],
  ['damascus', 'none', 'copper'], ['ebony', 'pinstripe', 'gold'], ['acrylic', 'none', 'silver'], ['copper', 'hammered', 'black'], ['pearl', 'none', 'gold'],
  ['titanium', 'perforated', 'silver'], ['terrazzo', 'none', 'copper'], ['kevlar', 'none', 'black'], ['satin', 'dots', 'silver'], ['slate', 'grated', 'silver'],
  ['oak', 'none', 'coin'], ['chrome', 'twotone', 'black'], ['resin', 'none', 'goldsilver'], ['rubber', 'knurled', 'silver'],
];
/** The stuff item i is made of: the look's own choice, or its share of the mixed ones. */
export function madeOf(look, i) {
  const c = COMBOS[(i * 5 + 1) % COMBOS.length];
  return { fabric: look.fabric === 'mixed' ? c[0] : look.fabric, finish: look.finish === 'mixed' ? c[1] : look.finish, edge: look.edge === 'mixed' ? c[2] : look.edge };
}
export const isMaterial = fabric => MATERIALS.includes(fabric);

export const TILE = 336;
const TAU = Math.PI * 2, clamp = v => (v < 0 ? 0 : v > 1 ? 1 : v);
const hash = (x, y) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b);
  return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v;
}
const fbm = (x, y) => noise(x, y) * 0.54 + noise(x * 2.1 + 7, y * 2.1 + 3) * 0.29 + noise(x * 4.3 + 1, y * 4.3 + 9) * 0.17;
const step = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const lit = (c, l) => (l < 1 ? [c[0] * l, c[1] * l, c[2] * l] : mix(c, WHITE, clamp(l - 1)));
const ramp = (lo, mid, hi) => { const [a, b, c] = [lo, mid, hi].map(rgb); return k => (k < 0.5 ? mix(a, b, clamp(k * 2)) : mix(b, c, clamp(k * 2 - 1))); };
const WHITE = [255, 255, 255];
/** Cells: distance to the nearest and second nearest point, and the nearest one's number. */
function cells(x, y) {
  const i = Math.floor(x), j = Math.floor(y); let a = 9, b = 9, id = 0;
  for (let q = -1; q < 2; q += 1) for (let r = -1; r < 2; r += 1) {
    const cx = i + q, cy = j + r, d = Math.hypot(cx + hash(cx, cy) - x, cy + hash(cy + 57, cx) - y);
    if (d < a) { b = a; a = d; id = hash(cx + 11, cy + 5); } else if (d < b) b = d;
  }
  return [a, b, id];
}
/** Polished on a lathe: fine rings, and light that fans out from the middle. */
const spun = tone => (u, v) => {
  const r = Math.hypot(u, v), a = Math.atan2(v, u), fan = 0.5 + 0.5 * Math.cos(a * 2 + 1.5), thin = 0.5 + 0.5 * Math.cos(a * 6 - 0.8);
  return tone(0.2 + fan ** 3 * 0.6 + thin ** 8 * 0.12 + (hash(Math.floor(r * 190), 3) - 0.5) * 0.17 + (noise(a * 40, r * 5) - 0.5) * 0.08);
};
const woven = (dark, light, size) => (u, v, x, y) => { // two over, two under
  const cx = Math.floor(x / size), cy = Math.floor(y / size), over = (((cx + cy) % 4) + 4) % 4 < 2, t = (over ? y : x) / size, k = Math.sin((t - Math.floor(t)) * Math.PI);
  const strand = noise((over ? x : y) * 0.06, (over ? y : x) * 1.7) * 0.22, sheen = 0.5 + 0.5 * Math.cos((over ? u : v) * 3.4 + 0.6);
  return over ? lit(light, (0.42 + 0.58 * k) * (0.72 + 0.5 * sheen) + strand - 0.1) : lit(dark, (0.4 + 0.6 * k) * (0.85 + 0.4 * sheen) + strand - 0.1);
};
const wood = (lo, mid, hi, stretch, gap) => { const tone = ramp(lo, mid, hi); return (u, v, x, y) => {
  const d = y / gap + fbm(x / stretch, y / 74) * 5.5 + Math.sin(x / 190 + y / 260) * 0.8, ring = d - Math.floor(d), late = step(0.55, 0.96, ring) * (1 - step(0.96, 1, ring));
  const pore = noise(x / 22, y * 1.1) > 0.77 ? 0.2 : 0;
  return tone(0.62 - late * 0.42 - pore + (noise(x / 60, y / 1.7) - 0.5) * 0.24 + (fbm(x / 130, y / 90) - 0.5) * 0.35);
}; };
const vein = (x, y, size, sharp) => { const w = fbm(x / size + 3, y / size), n = fbm(x / size + w * 2.6, y / size + w * 1.9 + 5); return (1 - clamp(Math.abs(n - 0.5) * sharp)) ** 2; };

/** Colour at a point: u, v in -1..1, x, y in sheet pixels, tone: the drawing's own colour, for the plastics. */
const MAKE = {
  steel: () => spun(ramp('#4d545c', '#a4adb6', '#f7fafc')),
  gold: () => spun(ramp('#70440c', '#d19a35', '#fff0b8')),
  copper: () => spun(ramp('#5a2313', '#c0714a', '#ffdcc4')),
  chrome: () => { const sky = ramp('#6f8da6', '#c9dae6', '#ffffff'), land = ramp('#0c0f13', '#2f3a45', '#a3b0bb'); return (u, v) => { const h = v + 0.16 * Math.sin(u * 2.6 + 0.5) + 0.05 * Math.sin(u * 7); return h < 0 ? sky(clamp(-h * 1.15)) : land(clamp(h * 1.05) ** 1.5); }; },
  gunmetal: () => { const tone = ramp('#15181c', '#3c434b', '#8b96a1'); return (u, v, x, y) => tone(0.36 + (noise(x / 90, y * 1.4) - 0.5) * 0.34 + (noise(x / 24, y * 2.3) - 0.5) * 0.14 + 0.36 * Math.exp(-((u * 0.8 + v * 0.6 + 0.25) ** 2) * 7)); },
  damascus: () => { const tone = ramp('#262b31', '#77818a', '#d9e0e5'); return (u, v, x, y) => { const n = fbm(x / 88, y / 46) * 13 + fbm(x / 30, y / 30) * 1.7, k = n - Math.floor(n); return tone(0.24 + 0.56 * step(0.18, 0.4, k) * (1 - step(0.62, 0.86, k)) + 0.12 * Math.cos(u * 2 + v)); }; },
  titanium: () => { const c = ['#5b3fd0', '#2f7fe0', '#42c7c9', '#d6b24e', '#c25a86'].map(rgb); return (u, v, x, y) => { const k = clamp(0.5 + u * 0.28 + v * 0.3 + (fbm(x / 140, y / 140) - 0.5) * 0.7) * 3.99, i = Math.floor(k); return lit(mix(c[i], c[i + 1], k - i), 0.72 + (noise(x / 80, y * 1.6) - 0.5) * 0.4 + 0.3 * Math.exp(-((u + v * 0.5) ** 2) * 8)); }; },
  acrylic: tone => (u, v) => { const r = Math.hypot(u, v), band = u * 0.75 + v; return lit(tone, 0.42 + 0.62 * r ** 3 + 0.18 * (1 - v) + (band > -0.92 && band < -0.6 ? 0.34 : 0) + (band > -0.52 && band < -0.46 ? 0.22 : 0)); },
  satin: tone => (u, v, x, y) => lit(tone, 0.72 - v * 0.18 - u * 0.08 + (noise(x / 1.6, y / 1.6) - noise((x + 1.4) / 1.6, (y + 1.4) / 1.6)) * 0.34),
  tortoise: () => { const tone = ramp('#1c0b05', '#8a3f10', '#f3b04a'); return (u, v, x, y) => { const n = fbm(x / 46 + fbm(x / 60, y / 60) * 1.8, y / 38); return tone(step(0.34, 0.66, n) * 0.92 + (1 - v) * 0.06); }; },
  resin: tone => { const deep = lit(tone, 0.3), cream = rgb('#f6ecd6'); return (u, v, x, y) => { const w = fbm(x / 92, y / 92), n = fbm(x / 70 + w * 4.5, y / 70 - w * 3.5), k = step(0.3, 0.7, n), gild = 1 - clamp(Math.abs(n - 0.5) * 46); return mix(mix(deep, k > 0.5 ? cream : tone, Math.abs(k - 0.5) * 2 * 0.85 + 0.15), [222, 176, 84], gild * 0.95); }; },
  rubber: () => (u, v, x, y) => { const k = 0.115 + (noise(x / 1.9, y / 1.9) - noise((x + 1.6) / 1.9, (y + 1.6) / 1.9)) * 0.1 - v * 0.03 + (hash(x, y) - 0.5) * 0.02; return [k * 255, k * 262, k * 270]; },
  walnut: () => wood('#27130a', '#6b4025', '#a8733f', 210, 21),
  oak: () => wood('#7a5229', '#c0935a', '#ecd0a0', 240, 17),
  ebony: () => wood('#0b0807', '#2a1b13', '#8b6137', 330, 25),
  marble: () => { const base = rgb('#f1eee7'), grey = rgb('#85868c'), gold = rgb('#c39a4c'); return (u, v, x, y) => mix(mix(lit(base, 0.9 + fbm(x / 60, y / 60) * 0.14), grey, vein(x, y, 118, 9) * 0.72 + vein(y + 90, x, 52, 15) * 0.2), gold, vein(x + 300, y + 60, 150, 34) * 0.85); },
  onyx: () => { const base = rgb('#0c0d12'), pale = rgb('#e9e4d8'), gold = rgb('#dca94f'); return (u, v, x, y) => mix(mix(lit(base, 0.8 + fbm(x / 44, y / 44) * 1), pale, vein(x, y, 135, 22) * 0.75), gold, vein(x + 200, y + 400, 120, 30) * 0.95); },
  terrazzo: () => { const base = rgb('#e9e2d3'), chips = ['#c8553d', '#2f6d6a', '#e0a63c', '#30343d', '#f8f6f0', '#a9b4b2'].map(rgb); return (u, v, x, y) => { const [a, b, id] = cells(x / 25 + fbm(x / 20, y / 20) * 0.35, y / 25), chip = b - a > 0.14 + id * 0.34 && a < 0.62; return chip ? lit(chips[Math.floor(id * 5.99)], 0.93 + noise(x / 5, y / 5) * 0.12) : lit(base, 0.94 + (hash(x, y) - 0.5) * 0.08); }; },
  slate: () => { const base = rgb('#5d646b'); return (u, v, x, y) => { const h = (p, q) => fbm(p / 46, q / 24) * 1.6 + fbm(p / 9, q / 7) * 0.4; return lit(base, 0.74 + (h(x, y) - h(x + 2.4, y + 2.4)) * 5.2 + (fbm(x / 90, y / 90) - 0.5) * 0.4); }; },
  pearl: () => { const c = ['#f7e3ea', '#bfe6df', '#e9dcf8', '#fdf3d8', '#a8cfe8'].map(rgb); return (u, v, x, y) => { const n = fbm(x / 86, y / 52) * 8 + u * 1.2 - v, k = ((n % 4) + 4) % 4, i = Math.floor(k), ridge = Math.abs(((n * 3.4) % 1 + 1) % 1 - 0.5); return lit(mix(c[i], c[i + 1], k - i), 0.8 + ridge * 0.4); }; },
  carbon: () => woven(rgb('#0c0e11'), rgb('#59626c'), 7),
  kevlar: () => woven(rgb('#0e0f12'), rgb('#e0ac2b'), 7),
  leather: () => { const base = rgb('#8b4a23'); return (u, v, x, y) => { const h = (p, q) => { const [a, b] = cells(p / 10.5, q / 10.5); return step(0, 0.32, b - a) + noise(p / 2.4, q / 2.4) * 0.16; }, k = h(x, y); return lit(base, 0.5 + k * 0.42 + (k - h(x + 1.6, y + 1.6)) * 0.6 + (fbm(x / 80, y / 80) - 0.5) * 0.4); }; },
  ceramic: () => { const glaze = rgb('#a9d2c6'), deep = rgb('#3f7d76'); return (u, v, x, y) => { const [a, b] = cells(x / 44 + fbm(x / 36, y / 36) * 0.7, y / 44), crack = 1 - step(0.008, 0.04, b - a); return mix(lit(mix(glaze, deep, clamp(Math.hypot(u, v) ** 3 * 0.75)), 0.98 + 0.12 * (1 - a) - v * 0.08), rgb('#2b4a47'), crack * 0.72); }; },
};
const TONED = ['acrylic', 'satin', 'resin'];

const sheets = new Map(), pending = new Map();
/** Every dot of one sheet, as red, green, blue, alpha. */
export function dotsOf(id, tone, size = TILE) {
  const d = new Uint8ClampedArray(size * size * 4), at = MAKE[id](rgb(tone)), off = size < TILE ? 90 : 0;
  for (let y = 0, i = 0; y < size; y += 1) for (let x = 0; x < size; x += 1, i += 4) {
    const p = at((x / size) * 2 - 1, (y / size) * 2 - 1, x + off, y + off);
    d[i] = p[0]; d[i + 1] = p[1]; d[i + 2] = p[2]; d[i + 3] = 255;
  }
  return d;
}
const keyFor = (id, tone, size) => `${id}|${TONED.includes(id) ? tone : ''}|${size}`;
function fill(key, dots, size) {
  const c = document.createElement('canvas'); c.width = c.height = size; sheets.set(key, c);
  const g = c.getContext('2d'); if (g) { const img = g.createImageData(size, size); img.data.set(dots); g.putImageData(img, 0, 0); }
  return c;
}
let worker;
/** Is this sheet ready? If not, it is ordered from the worker; ask again later. Where there is no worker, it is made on the spot. */
export function sheetReady(id, tone = '#d5432c') {
  const key = keyFor(id, tone, TILE);
  if (!isMaterial(id) || sheets.has(key)) return true;
  if (worker === undefined) {
    try {
      worker = new Worker(new URL('./materials.worker.js', import.meta.url), { type: 'module' });
      worker.onmessage = ({ data }) => { pending.delete(data.key); if (!sheets.has(data.key)) fill(data.key, data.dots, TILE); };
      worker.onerror = () => { worker = null; pending.clear(); };
    } catch { worker = null; }
  }
  if (!worker) return true;
  if (!pending.has(key)) { pending.set(key, true); worker.postMessage({ id, tone, key }); }
  return false;
}
/** One sheet of a material. `size` smaller than TILE gives a swatch cut from the middle, at the same scale. */
export function sheetOf(id, tone = '#d5432c', size = TILE) {
  const key = keyFor(id, tone, size);
  return sheets.get(key) ?? fill(key, dotsOf(id, tone, size), size);
}
const swatches = new Map();
export function swatch(id, tone) { const k = `${id}|${TONED.includes(id) ? tone : ''}`; if (!swatches.has(k)) { let u = ''; try { u = sheetOf(id, tone, 72).toDataURL('image/webp', 0.8); } catch { /* no canvas here */ } swatches.set(k, u); } return swatches.get(k); }

// ── Finishes: cut into the surface, so each mark has a lit side and a dark side ──
const CUT = {
  dots(g) { for (let j = 0; j < 27; j += 1) for (let i = 0; i < 25; i += 1) { const x = i * 14 + (j % 2) * 7, y = j * 12.6; for (const [o, r, c] of [[1.3, 3.1, 'rgba(0,0,0,.5)'], [-0.6, 2.9, 'rgba(255,255,255,.5)'], [0.2, 2.2, 'rgba(255,255,255,.16)']]) { g.fillStyle = c; g.beginPath(); g.arc(x + o, y + o, r, 0, TAU); g.fill(); } } },
  pinstripe(g) { for (let x = 4; x < TILE; x += 13) { g.fillStyle = 'rgba(0,0,0,.42)'; g.fillRect(x + 1.4, 0, 1.3, TILE); g.fillStyle = 'rgba(255,240,205,.72)'; g.fillRect(x, 0, 1.4, TILE); } },
  grated(g) {
    for (let y = 0; y < TILE; y += 15) { const f = g.createLinearGradient(0, y, 0, y + 15); f.addColorStop(0, 'rgba(0,0,0,.86)'); f.addColorStop(0.42, 'rgba(0,0,0,.6)'); f.addColorStop(0.5, 'rgba(255,255,255,.5)'); f.addColorStop(0.62, 'rgba(255,255,255,.06)'); f.addColorStop(1, 'rgba(0,0,0,.18)'); g.fillStyle = f; g.fillRect(0, y, TILE, 15); }
    for (let x = 24; x < TILE; x += 72) { g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(x + 7, 0, 3, TILE); g.fillStyle = 'rgba(190,198,206,.5)'; g.fillRect(x, 0, 7, TILE); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x, 0, 1.3, TILE); }
  },
  knurled(g) { g.save(); g.translate(TILE / 2, TILE / 2); for (const a of [0.62, -0.62]) { g.save(); g.rotate(a); for (let x = -TILE; x < TILE; x += 11) { g.fillStyle = 'rgba(0,0,0,.42)'; g.fillRect(x, -TILE, 3, TILE * 2); g.fillStyle = 'rgba(255,255,255,.24)'; g.fillRect(x + 3, -TILE, 1.5, TILE * 2); } g.restore(); } g.restore(); },
  guilloche(g) { const m = TILE / 2; for (let k = 0; k < 27; k += 1) for (const [o, c] of [[0, 'rgba(0,0,0,.34)'], [1.3, 'rgba(255,255,255,.4)']]) { g.strokeStyle = c; g.lineWidth = 1.1; g.beginPath(); for (let q = 0; q <= 240; q += 1) { const a = (q / 240) * TAU, r = 12 + k * 8.6 + o + 5 * Math.sin(a * 20 + k * 0.62); g.lineTo(m + Math.cos(a) * r, m + Math.sin(a) * r); } g.stroke(); } },
  hammered(g) { for (let i = 0; i < 330; i += 1) { const x = hash(i, 1) * TILE, y = hash(i, 2) * TILE, r = 9 + hash(i, 3) * 11, f = g.createRadialGradient(x + r * 0.35, y + r * 0.35, r * 0.1, x, y, r); f.addColorStop(0, 'rgba(255,255,255,.3)'); f.addColorStop(0.65, 'rgba(255,255,255,0)'); f.addColorStop(0.9, 'rgba(0,0,0,.26)'); f.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = f; g.fillRect(x - r, y - r, r * 2, r * 2); } },
  perforated(g) { for (let j = 0; j < 23; j += 1) for (let i = 0; i < 22; i += 1) { const x = i * 16 + (j % 2) * 8, y = j * 15; g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(x + 0.9, y + 1, 4.5, 0, TAU); g.fill(); g.fillStyle = 'rgba(3,4,6,.93)'; g.beginPath(); g.arc(x, y, 4.3, 0, TAU); g.fill(); } },
  twotone(g) {
    g.save(); g.translate(TILE / 2, TILE / 2); g.rotate(-0.62); g.fillStyle = 'rgba(6,7,12,.56)'; g.fillRect(-TILE, 0, TILE * 2, TILE);
    const f = g.createLinearGradient(-150, 0, 150, 0); ['#7d5214', '#ffeab0', '#c9923a', '#fff3cf', '#8a5c1a'].forEach((c, i) => f.addColorStop(i / 4, c)); g.fillStyle = f; g.fillRect(-TILE, -2, TILE * 2, 4); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(-TILE, 2, TILE * 2, 2); g.restore();
  },
};
const cuts = new Map();
export function finishOf(id) {
  if (cuts.has(id)) return cuts.get(id);
  const c = document.createElement('canvas'); c.width = c.height = TILE; cuts.set(id, c);
  const g = c.getContext('2d'); if (g) CUT[id]?.(g); return c;
}

// ── Edges ──
const RIM = { gold: ['#fff4cc', '#d9a441', '#6e450f'], silver: ['#ffffff', '#b4bec8', '#4e5862'], copper: ['#ffe2cd', '#c97a50', '#5e2614'], black: ['#7b8087', '#1c1f24', '#050608'] };
RIM.coin = RIM.gold;
function shine(g, s, [hi, mid, lo]) {
  if (!g.createConicGradient) return mid;
  const f = g.createConicGradient(-2.6, s / 2, s / 2);
  [mid, hi, mid, lo, mid, hi, mid, lo, mid].forEach((c, i) => f.addColorStop(i / 8, c)); return f;
}
/** A turned metal rim along the shape. `path(inset)` draws the outline, inset by that many pixels. */
export function edge(g, id, s, path) {
  if (id === 'none') return;
  const w = Math.max(2.2, s * 0.03), stroke = (inset, width, style) => { g.strokeStyle = style; g.lineWidth = width; path(inset); g.stroke(); };
  g.save(); g.lineJoin = 'round';
  if (id === 'goldsilver') { stroke(w * 0.5, w, shine(g, s, RIM.gold)); stroke(w * 1.55, w * 0.9, shine(g, s, RIM.silver)); stroke(w * 1.05, w * 0.16, 'rgba(0,0,0,.6)'); stroke(w * 2.1, w * 0.3, 'rgba(0,0,0,.5)'); } else {
    const wide = id === 'coin' ? w * 1.5 : w * 1.15; stroke(wide / 2, wide, shine(g, s, RIM[id]));
    if (id === 'coin') { g.setLineDash([s * 0.009, s * 0.011]); stroke(wide * 0.42, wide * 0.62, 'rgba(60,34,4,.72)'); g.setLineDash([]); }
    stroke(wide + w * 0.12, w * 0.28, 'rgba(0,0,0,.5)');
  }
  g.restore();
}

// ── A band of the material round a picture, like the bezel of a watch ──
const bands = new Map();
export function band(shape, { fabric, finish, tone }, s) {
  const key = `${shape}|${fabric}|${finish}|${TONED.includes(fabric) ? tone : ''}|${s}`;
  if (bands.has(key)) return bands.get(key);
  if (bands.size > 120) bands.clear();
  const c = document.createElement('canvas'); c.width = c.height = s; bands.set(key, c);
  const g = c.getContext('2d'); if (!g) return c;
  const w = s * (shape === 'star' ? 0.05 : 0.085);
  g.drawImage(sheetOf(fabric, tone), 0, 0, s, s); if (finish !== 'none') g.drawImage(finishOf(finish), 0, 0, s, s);
  g.lineJoin = 'round';
  g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = w * 0.3; shapePath(g, shape, s, w * 0.15); g.stroke();
  g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = w * 0.3; shapePath(g, shape, s, w * 0.92); g.stroke();
  g.globalCompositeOperation = 'destination-out'; shapePath(g, shape, s, w); g.fill();
  return c;
}
