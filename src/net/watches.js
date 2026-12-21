/**
 * Sixteen running watches, drawn here (no brands, no pictures): eight open movements whose gears turn, eight digital.
 * There are no plain dials with hands. Each one shows the time in its member's city.
 *
 * They follow every setting. The case, its rim, the seconds track and the small gears in the corners are worked out
 * from the outline of the chosen shape, and the works are scaled to the largest circle that fits inside it. The lens
 * and the fabric lie over the top, as they do on the pictures.
 *
 * Kept fast: nothing is redrawn that does not change. The case, each wheel and each digit are painted once and shared
 * by every watch that uses them; a watch is then only those pictures, turned and placed. Small ones show fewer wheels.
 */
import { edgeOf, shadeOf } from './lens.js';
import { shapePath, weave, SPRITE } from './sprites.js';

const TAU = Math.PI * 2;
const NUM = '"Big Shoulders Stencil Display", Impact, sans-serif', UI = '"Bricolage Grotesque Variable", system-ui, sans-serif';

const ZONES = { AZ: 'America/Phoenix', NM: 'America/Denver', CO: 'America/Denver', ID: 'America/Boise', WA: 'America/Los_Angeles', OR: 'America/Los_Angeles', CA: 'America/Los_Angeles', NV: 'America/Los_Angeles',
  MO: 'America/Chicago', IL: 'America/Chicago', TN: 'America/Chicago', OK: 'America/Chicago', TX: 'America/Chicago', MN: 'America/Chicago', KS: 'America/Chicago' };
const offsets = {};
/** Local time in "City, ST" as { h, m, s, day, date } with running fractions. */
export function cityTime(city, now = Date.now()) {
  const zone = ZONES[city.slice(-2)] ?? 'America/New_York', slot = Math.floor(now / 6e5);
  if (offsets[zone]?.slot !== slot) {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(now).map(x => [x.type, Number(x.value)]));
    offsets[zone] = { slot, ms: Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(now / 1000) * 1000 };
  }
  const d = new Date(now + offsets[zone].ms);
  const s = d.getUTCSeconds() + d.getUTCMilliseconds() / 1000, m = d.getUTCMinutes() + s / 60, h = d.getUTCHours() + m / 60;
  return { h, m, s, day: ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][d.getUTCDay()], date: d.getUTCDate() };
}
const two = v => String(Math.floor(v)).padStart(2, '0');
const hour12 = T => ((Math.floor(T.h) + 11) % 12) + 1;
const clock = T => `${two(hour12(T))}:${two(T.m)}`;

const sheet = size => { const c = document.createElement('canvas'); c.width = c.height = size; return c; };
const disc = (g, r, fill, x = 0, y = 0) => { g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
const ring = (g, r, w, stroke, from = 0, to = TAU) => { g.strokeStyle = stroke; g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, from - TAU / 4, to - TAU / 4); g.stroke(); };

// ── The shape: its edge at every angle, the largest circle inside it, and the room left in its corners ──
const fits = new Map();
export function fitOf(shape) {
  if (fits.has(shape)) return fits.get(shape);
  const edge = edgeOf(shape), pts = Array.from(edge, (r, k) => [Math.cos(k / 720 * TAU) * r, Math.sin(k / 720 * TAU) * r]);
  const room = (x, y) => { let best = 9; for (const p of pts) best = Math.min(best, Math.hypot(p[0] - x, p[1] - y)); return best; };
  let r = 0, cy = 0;
  for (let y = -0.3; y <= 0.45; y += 0.01) { const q = room(0, y); if (q > r + 1e-4) { r = q; cy = y; } }
  if (Math.abs(cy) < 0.02) { cy = 0; r = room(0, 0); }
  const corners = [];
  if (shape !== 'circle') {
    for (let k = 0; k < 720; k += 1) {
      const near = [...Array(41).keys()].map(j => edge[(k + j - 20 + 720) % 720]);
      if (edge[k] < Math.max(...near) || edge[k] < r + 0.12 || corners.some(c => Math.min(Math.abs(c.k - k), 720 - Math.abs(c.k - k)) < 30)) continue;
      const a = k / 720 * TAU; // walk out along the corner; keep the largest wheel that clears the works and the edge
      let best = { r: 0 };
      for (let d = r * 0.8; d < edge[k]; d += 0.01) { const x = Math.cos(a) * d, y = Math.sin(a) * d, q = Math.min(room(x, y) - 0.07, Math.hypot(x, y - cy) - r * 0.93); if (q > best.r) best = { k, x, y, r: q }; }
      if (best.r > 0.045) corners.push(best);
    }
  }
  // The works fill the circle, less room for the seconds track; a star's or a triangle's narrow middle needs all of it.
  const near = room(0, 0), fit = { edge, r, cy, corners, works: r * (r > 0.8 ? 0.84 : 0.99), track: 1 - 0.1 / near, mark: 0.045 / near };
  fits.set(shape, fit);
  return fit;
}
/** A point on the shape's outline, `f` of the way round from the top, `k` of the way out. */
const onEdge = (fit, f, k) => { const a = (f - 0.25) * TAU, r = fit.edge[Math.floor((((f + 0.75) % 1 + 1) % 1) * 720) % 720] * k; return [Math.cos(a) * r, Math.sin(a) * r]; };
function track(g, fit, from, to, k) {
  g.beginPath();
  for (let i = 0, n = Math.max(2, Math.ceil((to - from) * 180)); i <= n; i += 1) g.lineTo(...onEdge(fit, from + (to - from) * (i / n), k));
  g.stroke();
}

// ── Wheels ──
const METAL = {
  gold: ['#fff0bd', '#c9973f', '#5c3c12'], steel: ['#f4f7fa', '#8d969f', '#30353b'], gun: ['#7d858d', '#3c4248', '#14171a'], copper: ['#ffd2b0', '#c06a3a', '#4e2210'],
  crimson: ['#ff9d8f', '#b3202a', '#3c0509'], cyan: ['#d8fbff', '#24b7d6', '#063c4c'], blue: ['#cfe0ff', '#3a6cf0', '#0a1c5c'], green: ['#dcffd9', '#3fae5a', '#0b3517'],
  violet: ['#ecd9ff', '#8a55e0', '#2a1156'], orange: ['#ffdcae', '#f0801c', '#5a2604'],
};
const LIT = new Set(['cyan', 'blue', 'violet', 'green']); // these shine a little, like lume
const wheels = new Map();
let fine = false; // the watch being drawn is large enough to need the sharper artwork
function wheel(metal, teeth, spokes) {
  const key = `${metal}|${teeth}|${spokes}|${fine}`;
  if (wheels.has(key)) return wheels.get(key);
  const S = fine ? 336 : 160, c = sheet(S), g = c.getContext('2d');
  wheels.set(key, c);
  if (!g) return c;
  const [hi, mid, lo] = METAL[metal], depth = Math.min(0.17, 3.1 / teeth), R = 0.93;
  g.translate(S / 2, S / 2); g.scale(S / 2, S / 2);
  const body = () => {
    g.beginPath();
    for (let i = 0; i < teeth; i += 1) for (const [f, r] of [[0, R - depth], [0.18, R - depth], [0.32, R], [0.62, R], [0.78, R - depth]]) { const a = ((i + f) / teeth) * TAU; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    g.closePath();
  };
  const f = g.createConicGradient(0.4, 0, 0); // brushed metal: light catches it in two places
  [mid, hi, mid, lo, mid, hi, mid, lo, mid].forEach((col, i) => f.addColorStop(i / 8, col));
  g.save(); if (LIT.has(metal)) { g.shadowColor = mid; g.shadowBlur = 16; } body(); g.fillStyle = f; g.fill(); g.restore();
  g.lineWidth = 0.018; g.strokeStyle = lo; body(); g.stroke();
  ring(g, R - depth - 0.045, 0.014, hi); ring(g, R - depth - 0.07, 0.016, lo);
  // Windows between the spokes, each with a lit lower edge.
  const out = R - depth - 0.15, inn = 0.27, half = Math.min(0.2, 0.5 / spokes);
  for (let i = 0; i < spokes; i += 1) {
    const a0 = (i / spokes) * TAU + half, a1 = ((i + 1) / spokes) * TAU - half;
    const cut = () => { g.beginPath(); g.arc(0, 0, out, a0, a1); g.arc(0, 0, inn, a1 - half * 0.4, a0 + half * 0.4, true); g.closePath(); };
    g.save(); g.globalCompositeOperation = 'destination-out'; cut(); g.fill(); g.restore();
    g.lineWidth = 0.02; g.strokeStyle = hi; g.globalAlpha = 0.55; cut(); g.stroke(); g.globalAlpha = 1;
  }
  disc(g, 0.2, mid); ring(g, 0.2, 0.02, lo); disc(g, 0.1, '#1a0407'); disc(g, 0.085, '#d3203c'); disc(g, 0.03, '#ffc4cf', -0.028, -0.03); // the ruby it turns on
  return c;
}
/** The balance: a heavy rim with timing screws, swinging to and fro. */
let balanceArt = {};
function balance(metal) {
  if (balanceArt[metal]) return balanceArt[metal];
  const S = 224, c = sheet(S), g = c.getContext('2d'); balanceArt[metal] = c; if (!g) return c;
  const [hi, mid, lo] = METAL[metal];
  g.translate(S / 2, S / 2); g.scale(S / 2, S / 2);
  ring(g, 0.8, 0.13, lo); ring(g, 0.8, 0.09, mid); ring(g, 0.825, 0.018, hi);
  for (let i = 0; i < 16; i += 1) { const a = i / 16 * TAU; disc(g, 0.05, lo, Math.cos(a) * 0.9, Math.sin(a) * 0.9); disc(g, 0.035, hi, Math.cos(a) * 0.9, Math.sin(a) * 0.9); }
  g.fillStyle = mid; for (let i = 0; i < 3; i += 1) { g.save(); g.rotate(i / 3 * TAU); g.fillRect(-0.045, -0.76, 0.09, 0.76); g.restore(); }
  g.strokeStyle = '#6ea3ff'; g.lineWidth = 0.014; g.beginPath(); for (let i = 0; i <= 260; i += 1) { const a = i / 260 * TAU * 5, r = 0.12 + i / 260 * 0.42; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.stroke(); // hairspring
  disc(g, 0.12, mid); disc(g, 0.07, '#d3203c');
  return c;
}
/** Place a picture of radius r at x, y, turned by a. */
function put(g, pic, x, y, r, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.drawImage(pic, -r, -r, r * 2, r * 2); g.restore(); }
/** Wheels as [x, y, r, teeth, metal, spokes, way]. Smaller ones turn faster, and neighbours turn opposite ways. */
const train = (g, w, list, detail) => list.forEach(([x, y, r, teeth, metal, spokes, way], i) => { if (detail || i < 3) put(g, wheel(metal, teeth, spokes), x, y, r, way * w * 0.26 / r); });

// ── Digits ──
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
const glyphs = new Map();
function glyph(ch, kind, color) {
  const key = `${kind}|${color}|${ch}`;
  if (glyphs.has(key)) return glyphs.get(key);
  const c = document.createElement('canvas'), wide = ch === ':' ? 32 : 76; c.width = wide; c.height = 128;
  const g = c.getContext('2d'); glyphs.set(key, c); if (!g) return c;
  if (kind !== 'lcd') { g.shadowColor = color; g.shadowBlur = kind === 'led' ? 12 : 7; }
  g.fillStyle = color;
  if (ch === ':') { for (const y of [44, 84]) { g.beginPath(); g.arc(16, y, 7, 0, TAU); g.fill(); } return c; }
  if (kind === 'type') { g.font = `700 122px ${NUM}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, 38, 68); return c; }
  const L = 14, Rr = 62, T = 12, M = 64, B = 116, w = 5.5;
  const bar = (x1, y1, x2, y2) => { const v = x1 === x2; g.beginPath(); (v ? [[x1, y1], [x1 + w, y1 + w], [x1 + w, y2 - w], [x1, y2], [x1 - w, y2 - w], [x1 - w, y1 + w]] : [[x1, y1], [x1 + w, y1 - w], [x2 - w, y1 - w], [x2, y1], [x2 - w, y1 + w], [x1 + w, y1 + w]]).forEach(p => g.lineTo(...p)); g.fill(); };
  const q = 2, all = { a: [L + q, T, Rr - q, T], b: [Rr, T + q, Rr, M - q], c: [Rr, M + q, Rr, B - q], d: [L + q, B, Rr - q, B], e: [L, M + q, L, B - q], f: [L, T + q, L, M - q], g: [L + q, M, Rr - q, M] };
  for (const s of 'abcdefg') { const on = SEG[ch]?.includes(s); g.globalAlpha = on ? 1 : 0.09; if (!on) { g.save(); g.shadowBlur = 0; bar(...all[s]); g.restore(); } else bar(...all[s]); }
  return c;
}
/** A line of digits, h high, centred on x, y. */
function digits(g, s, x, y, h, kind, color) {
  const u = h / 128, wide = [...s].reduce((n, ch) => n + (ch === ':' ? 32 : 76), 0) * u;
  let at = x - wide / 2;
  for (const ch of s) { const c = glyph(ch, kind, color); g.drawImage(c, at, y - h / 2, c.width * u, h); at += c.width * u; }
}
const words = new Map();
function word(g, s, x, y, h, color) {
  const key = `${s}|${color}`;
  let c = words.get(key);
  if (!c) {
    c = document.createElement('canvas'); let q = c.getContext('2d'); if (!q) return;
    const font = `700 44px ${UI}`; q.font = font; c.width = Math.ceil(q.measureText(s).width) + 12; c.height = 56;
    q = c.getContext('2d'); q.font = font; q.fillStyle = color; q.textBaseline = 'middle'; q.fillText(s, 6, 30); words.set(key, c);
  }
  const w = h * c.width / c.height; g.drawImage(c, x - w / 2, y - h / 2, w, h);
}
/** A dark window for digits to sit in. */
const pane = (g, x, y, w, h, fill = 'rgba(3,4,6,.82)', line = 'rgba(255,255,255,.22)') => { g.fillStyle = fill; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h * 0.18); g.fill(); g.strokeStyle = line; g.lineWidth = 0.012; g.stroke(); };
const bridge = (g, pts, w, metal) => { // a polished arm holding the wheels, with a blued screw at each end
  const [hi, mid, lo] = METAL[metal]; g.lineCap = g.lineJoin = 'round';
  for (const [lw, col] of [[w + 0.035, 'rgba(0,0,0,.55)'], [w, lo], [w * 0.82, mid], [w * 0.18, hi]]) { g.lineWidth = lw; g.strokeStyle = col; g.beginPath(); pts.forEach(p => g.lineTo(...p)); g.stroke(); }
  for (const [x, y] of [pts[0], pts.at(-1)]) { disc(g, w * 0.36, '#0c1a44', x, y); disc(g, w * 0.3, '#4a7cff', x, y); g.strokeStyle = '#0a1230'; g.lineWidth = w * 0.08; g.beginPath(); g.moveTo(x - w * 0.22, y - w * 0.14); g.lineTo(x + w * 0.22, y + w * 0.14); g.stroke(); }
};
const swing = w => Math.sin(w * 5.2) * 1.9;

// ── The sixteen. ground: [middle, edge]; rim and mark: the case and its running seconds; corner: the metal in the
//    corners; under/over: painted once, below and above the wheels; live(g, T, w, detail): what moves, in a circle of 1 ──
const D = [
  { ground: ['#2a1d0c', '#070502'], rim: 'gold', mark: '#ffd47a', corner: 'gold', // open gold movement
    over(g) { bridge(g, [[-0.62, -0.5], [-0.1, -0.12], [0.02, 0.7]], 0.12, 'gold'); bridge(g, [[0.7, -0.24], [0.3, 0.12]], 0.1, 'steel'); },
    live(g, T, w, k) { train(g, w, [[-0.36, -0.36, 0.5, 42, 'gold', 5, 1], [0.34, 0.24, 0.42, 34, 'steel', 6, -1], [-0.34, 0.52, 0.35, 28, 'gold', 4, -1], [0.4, -0.44, 0.33, 26, 'copper', 5, -1], [0.02, 0.02, 0.2, 14, 'gold', 3, -1]], k); if (k) put(g, balance('gold'), 0.36, 0.56, 0.33, swing(w)); } },
  { ground: ['#180f05', '#040302'], rim: 'gun', mark: '#ff9a2e', corner: 'gun', // amber LCD
    under(g) { pane(g, 0, -0.06, 1.62, 0.72, '#2b1703', 'rgba(255,170,70,.4)'); },
    live(g, T, w, k) { digits(g, clock(T), 0, -0.08, 0.6, 'led', '#ffa02e'); if (k) { digits(g, two(T.s), 0.34, 0.54, 0.34, 'led', '#ff7a1e'); word(g, `${T.day} ${T.date}`, -0.3, 0.54, 0.2, '#ffb868'); put(g, wheel('orange', 24, 5), 0, -0.68, 0.23, w); } } },
  { ground: ['#04202b', '#010507'], rim: 'cyan', mark: '#7ff3ff', corner: 'cyan', // cyan lit wheels
    live(g, T, w, k) { train(g, w, [[0, 0, 0.58, 48, 'cyan', 6, 1], [-0.6, -0.36, 0.32, 24, 'blue', 4, -1], [0.62, 0.34, 0.32, 24, 'cyan', 4, -1], [0.48, -0.56, 0.3, 22, 'blue', 5, -1], [-0.48, 0.58, 0.3, 22, 'blue', 5, -1]], k); pane(g, 0, 0, 1.06, 0.44, 'rgba(1,10,14,.88)', '#24b7d6'); digits(g, clock(T), 0, 0, 0.35, 'led', '#d9fcff'); } },
  { ground: ['#1b1d20', '#050607'], rim: 'steel', mark: '#ff3b30', corner: 'steel', // a movement taken apart, its layers floating
    live(g, T, w, k) {
      [[0.62, 0.62, 48, 'gun', 6, 1], [0.34, 0.5, 36, 'gold', 5, -1], [0.06, 0.58, 44, 'steel', 7, 1], [-0.24, 0.4, 28, 'crimson', 4, -1], [-0.5, 0.48, 34, 'gold', 6, 1]].forEach(([y, r, teeth, metal, spokes, way], i) => {
        if (!k && i % 2) return;
        g.save(); g.translate(0, y + Math.sin(w * 0.7 + i * 1.1) * 0.035); g.scale(1.35, 0.5);
        g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(0, 0.16, r * 0.9, r * 0.9, 0, 0, TAU); g.fill();
        g.globalAlpha *= 0.999; put(g, wheel(metal, teeth, spokes), 0, 0.07, r, way * w * 0.26 / r); put(g, wheel(metal, teeth, spokes), 0, 0, r, way * w * 0.26 / r); g.restore();
      });
      if (k) { g.fillStyle = 'rgba(235,240,245,.5)'; g.fillRect(-0.012, -0.86, 0.024, 0.36); }
    } },
  { ground: ['#150204', '#040001'], rim: 'crimson', mark: '#ff4538', corner: 'crimson', // red LED
    under(g) { for (let i = 0; i < 5; i += 1) ring(g, 0.94 - i * 0.05, 0.008, 'rgba(255,60,50,.16)'); },
    live(g, T, w, k) { digits(g, two(hour12(T)), 0, -0.36, 0.66, 'led', '#ff3a2e'); digits(g, two(T.m), 0, 0.36, 0.66, 'led', '#ff3a2e'); if (k) { put(g, wheel('crimson', 26, 5), -0.68, 0, 0.23, w); put(g, wheel('crimson', 26, 5), 0.68, 0, 0.23, -w); } } },
  { ground: ['#23262b', '#060708'], rim: 'gold', mark: '#ffdf9a', corner: 'gold', // tourbillon: the balance turns inside a turning cage
    under(g) { ring(g, 0.86, 0.1, '#0b0c0e'); for (let i = 0; i < 60; i += 1) { g.save(); g.rotate(i / 60 * TAU); g.fillStyle = i % 5 ? '#70767d' : '#ffd98a'; g.fillRect(-0.008, -0.9, 0.016, i % 5 ? 0.05 : 0.09); g.restore(); } },
    live(g, T, w, k) {
      put(g, wheel('steel', 60, 3), 0, 0, 0.78, -w * 0.12); put(g, balance('gold'), 0, 0, 0.44, swing(w));
      g.save(); g.rotate(w * 0.5);
      for (let i = 0; i < 3; i += 1) { g.rotate(TAU / 3); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 0.1; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(0.24, -0.26, 0, -0.6); g.stroke(); g.strokeStyle = '#eef2f6'; g.lineWidth = 0.055; g.stroke(); if (k) put(g, wheel('gold', 16, 3), 0, -0.6, 0.15, w * 2.2); }
      g.restore(); disc(g, 0.09, '#eef2f6'); disc(g, 0.055, '#d3203c');
    } },
  { ground: ['#04160a', '#010402'], rim: 'green', mark: '#7dff8a', corner: 'green', // green readout, bars that breathe
    live(g, T, w, k) {
      digits(g, clock(T), 0, -0.2, 0.52, 'led', '#5cff6e');
      for (let i = 0; i < (k ? 17 : 9); i += 1) { const n = k ? 17 : 9, h = 0.06 + 0.24 * Math.abs(Math.sin(w * 1.1 + i * 0.7) * Math.cos(w * 0.5 + i * 0.33)); g.fillStyle = i / n < T.s / 60 ? '#5cff6e' : '#1c5527'; g.fillRect(-0.6 + i * (1.2 / n), 0.62 - h, 0.8 / n, h); }
      if (k) word(g, `${T.day} ${T.date}`, 0, -0.66, 0.19, '#a8ffb0');
    } },
  { ground: ['#2c0409', '#070001'], rim: 'steel', mark: '#ff5a4d', corner: 'crimson', // crimson and steel movement
    over(g) { bridge(g, [[-0.74, 0.1], [0, -0.06], [0.7, 0.36]], 0.11, 'steel'); bridge(g, [[0.1, -0.78], [0, -0.06]], 0.09, 'gun'); },
    live(g, T, w, k) { train(g, w, [[-0.44, 0.08, 0.5, 40, 'crimson', 6, 1], [0.4, -0.36, 0.48, 38, 'steel', 5, 1], [0.32, 0.5, 0.42, 32, 'crimson', 5, -1], [-0.26, -0.6, 0.29, 20, 'steel', 4, -1], [-0.32, 0.68, 0.24, 18, 'gun', 4, -1]], k); if (k) put(g, balance('steel'), 0.4, -0.36, 0.26, swing(w)); } },
  { ground: ['#c3ccbd', '#8f998b'], rim: 'gun', mark: '#101410', corner: 'gun', // grey liquid crystal
    under(g) { ring(g, 0.9, 0.012, 'rgba(10,14,10,.5)'); g.fillStyle = 'rgba(10,14,10,.55)'; g.fillRect(-0.72, 0.3, 1.44, 0.014); g.fillRect(-0.72, -0.4, 1.44, 0.014); },
    live(g, T, w, k) { digits(g, clock(T), 0, -0.05, 0.58, 'lcd', '#0d120d'); if (k) { word(g, `${T.day}  ${T.date}`, 0, -0.56, 0.2, '#0d120d'); digits(g, two(T.s), 0.3, 0.54, 0.34, 'lcd', '#0d120d'); for (let i = 0; i < 8; i += 1) { g.globalAlpha = 0.25; g.fillStyle = '#0d120d'; if (i === Math.floor(w * 3) % 8) g.globalAlpha = 1; g.save(); g.translate(-0.3, 0.54); g.rotate(i / 8 * TAU); g.fillRect(-0.02, -0.17, 0.04, 0.1); g.restore(); } g.globalAlpha = 1; } } },
  { ground: ['#0b1230', '#020410'], rim: 'steel', mark: '#a9c4ff', corner: 'blue', // planet gears round a sun wheel
    under(g) { ring(g, 0.88, 0.14, '#1a2350'); ring(g, 0.81, 0.02, '#7f97e8'); for (let i = 0; i < 72; i += 1) { g.save(); g.rotate(i / 72 * TAU); g.fillStyle = '#8fa4ee'; g.fillRect(-0.014, -0.82, 0.028, 0.055); g.restore(); } },
    live(g, T, w, k) { put(g, wheel('gold', 26, 5), 0, 0, 0.32, w * 0.8); for (let i = 0; i < 4; i += 1) { const a = i / 4 * TAU + w * 0.2; put(g, wheel(i % 2 ? 'blue' : 'steel', 20, 4), Math.cos(a) * 0.54, Math.sin(a) * 0.54, 0.26, -w * 1.05); } } },
  { ground: ['#021a1a', '#000606'], rim: 'cyan', mark: '#5cf2dc', corner: 'cyan', // teal ring that fills through the day
    live(g, T, w, k) {
      ring(g, 0.84, 0.13, '#0a3a38'); ring(g, 0.84, 0.13, '#35e0cc', 0, T.h / 24 * TAU); ring(g, 0.68, 0.05, '#0a3a38'); ring(g, 0.68, 0.05, '#c6fff6', 0, T.m / 60 * TAU);
      digits(g, clock(T), 0, -0.02, 0.4, 'type', '#e6fffb'); if (k) { word(g, T.day, 0, -0.38, 0.16, '#5cf2dc'); digits(g, two(T.s), 0, 0.38, 0.24, 'type', '#5cf2dc'); }
      g.save(); g.rotate(w * 0.6); disc(g, 0.045, '#fff', 0, -0.68); g.restore();
    } },
  { ground: ['#1f1206', '#050301'], rim: 'orange', mark: '#ffb35c', corner: 'gun', // gunmetal and orange works, time in a window
    under(g) { for (let i = 0; i < 12; i += 1) { g.save(); g.rotate(i / 12 * TAU); g.fillStyle = '#f0801c'; g.fillRect(-0.02, -0.97, 0.04, 0.1); g.restore(); } },
    live(g, T, w, k) { train(g, w, [[-0.32, -0.38, 0.5, 38, 'gun', 6, 1], [0.42, -0.28, 0.42, 32, 'orange', 5, -1], [0, 0.5, 0.4, 30, 'gun', 5, -1], [-0.58, 0.32, 0.28, 20, 'orange', 4, -1], [0.58, 0.4, 0.28, 20, 'steel', 4, 1]], k); pane(g, 0, 0.06, 1.08, 0.42, 'rgba(6,4,2,.9)', '#f0801c'); digits(g, clock(T), 0, 0.06, 0.33, 'led', '#ffa84a'); } },
  { ground: ['#1a0a3a', '#05020e'], rim: 'violet', mark: '#e3c8ff', corner: 'violet', // violet digital
    under(g) { for (const [x, y, r, c] of [[-0.35, -0.3, 0.7, 'rgba(255,90,200,.28)'], [0.4, 0.25, 0.75, 'rgba(70,120,255,.32)']]) { const f = g.createRadialGradient(x, y, 0, x, y, r); f.addColorStop(0, c); f.addColorStop(1, 'transparent'); g.fillStyle = f; g.fillRect(-1, -1, 2, 2); } for (let i = 0; i < 40; i += 1) disc(g, 0.004 + (i % 4) * 0.003, 'rgba(255,255,255,.7)', Math.sin(i * 9.7) * 0.86, Math.cos(i * 5.3) * 0.86); },
    live(g, T, w, k) { g.globalAlpha *= 0.55; put(g, wheel('violet', 54, 8), 0, 0, 0.9, w * 0.25); g.globalAlpha /= 0.55; pane(g, 0, -0.08, 1.56, 0.66, 'rgba(8,2,22,.78)', 'rgba(210,170,255,.35)'); digits(g, clock(T), 0, -0.08, 0.6, 'type', '#ffffff'); if (k) { digits(g, two(T.s), 0, 0.46, 0.3, 'type', '#d9b3ff'); word(g, `${T.day} ${T.date}`, 0, -0.54, 0.18, '#ffb7ea'); } } },
  { ground: ['#0c0c0d', '#020202'], rim: 'gun', mark: '#ffd21f', corner: 'steel', // rev counter: the bar climbs and drops
    live(g, T, w, k) {
      const lap = (w * 0.16) % 1, rev = lap < 0.8 ? 1 - (1 - lap / 0.8) ** 2 : 1 - (lap - 0.8) / 0.2, n = k ? 36 : 18;
      for (let i = 0; i < n; i += 1) { const f = i / n, a = (-0.36 + f * 0.72) * TAU; ring(g, 0.82, 0.2, f < rev ? (f > 0.8 ? '#ff3427' : f > 0.6 ? '#ffb020' : '#f2f2ee') : '#242528', a, a + 0.72 / n * TAU * 0.72); }
      digits(g, clock(T), 0, 0, 0.44, 'type', '#ffffff'); if (k) { digits(g, two(T.s), 0, 0.44, 0.3, 'type', '#ffd21f'); word(g, `${T.day} ${T.date}`, 0, -0.38, 0.16, '#a9abae'); }
    } },
  { ground: ['#0a1408', '#010301'], rim: 'gold', mark: '#d8ffb0', corner: 'gold', // star clock: wheels carried on rings
    under(g) { for (const r of [0.36, 0.6, 0.86]) { ring(g, r, 0.012, 'rgba(180,235,140,.55)'); for (let i = 0; i < 24; i += 1) disc(g, 0.008, '#d8ffb0', Math.cos(i / 24 * TAU) * r, Math.sin(i / 24 * TAU) * r); } },
    live(g, T, w, k) { put(g, wheel('gold', 30, 6), 0, 0, 0.3, w * 0.7); [[0.6, 0.22, 0.13, 'green', 0], [0.6, 0.17, 0.13, 'copper', 2.6], [0.86, 0.13, -0.08, 'gold', 1], [0.86, 0.13, -0.08, 'green', 3.4], [0.36, 0.1, 0.3, 'steel', 4]].forEach(([o, r, v, metal, a0], i) => { if (!k && i > 2) return; const a = a0 + w * v; put(g, wheel(metal, 18, 4), Math.cos(a) * o, Math.sin(a) * o, r, -w); }); } },
  { ground: ['#17191c', '#050506'], rim: 'copper', mark: '#ffc79c', corner: 'copper', // rolling numbers between wheels
    live(g, T, w, k) {
      train(g, w, [[0, -0.62, 0.38, 30, 'copper', 5, 1], [0, 0.62, 0.38, 30, 'copper', 5, -1], [-0.56, 0.6, 0.24, 18, 'steel', 4, 1], [0.56, 0.6, 0.24, 18, 'steel', 4, 1], [-0.56, -0.6, 0.24, 18, 'steel', 4, -1], [0.56, -0.6, 0.24, 18, 'steel', 4, -1]], k);
      const roll = (v, next, x) => { // the last second of each minute rolls the number up to the next
        const f = Math.max(0, T.s - 59); pane(g, x, 0, 0.7, 0.6, '#0a0b0c', '#c06a3a');
        if (f && next !== v) { g.save(); g.beginPath(); g.rect(x - 0.34, -0.29, 0.68, 0.58); g.clip(); digits(g, v, x, -f * 0.6, 0.52, 'type', '#fff3e8'); digits(g, next, x, (1 - f) * 0.6, 0.52, 'type', '#fff3e8'); g.restore(); } else digits(g, v, x, 0, 0.52, 'type', '#fff3e8');
      };
      const m = Math.floor(T.m), turns = m === 59; roll(two(hour12(T)), two(hour12(turns ? { h: T.h + 0.5 } : T)), -0.38); roll(two(m), two((m + 1) % 60), 0.38);
    } },
];
export const WATCHES = D.length;

// ── The case: painted once per design and shape, below and above the works ──
const layers = new Map();
function inFit(g, fit) { g.translate(0, fit.cy); g.scale(fit.works, fit.works); }
function layer(which, design, shape, lens, fabric) {
  const key = which === 'under' ? `u|${design}|${shape}|${fine}` : `o|${design}|${shape}|${lens}|${fabric}|${fine}`;
  if (layers.has(key)) return layers.get(key);
  if (layers.size > 160) layers.delete(layers.keys().next().value); // enough for every shape on show and the next
  const by = fine ? 2 : 1, S = SPRITE * by, c = sheet(S), g = c.getContext('2d'), d = D[design], fit = fitOf(shape), [hi, mid, lo] = METAL[d.rim];
  layers.set(key, c);
  if (!g) return c;
  g.save(); shapePath(g, shape, S); g.clip();
  if (which === 'under') {
    const f = g.createRadialGradient(S / 2, S * (0.5 + fit.cy / 2), 0, S / 2, S / 2, S * 0.62); f.addColorStop(0, d.ground[0]); f.addColorStop(1, d.ground[1]);
    g.fillStyle = f; g.fillRect(0, 0, S, S);
    g.translate(S / 2, S / 2); g.scale(S / 2, S / 2);
    g.lineCap = 'butt'; // sixty marks that follow the outline, not a circle
    for (let i = 0; i < 60; i += 1) { g.strokeStyle = i % 5 ? 'rgba(255,255,255,.28)' : d.mark; g.lineWidth = i % 5 ? 0.01 : 0.022; g.beginPath(); g.moveTo(...onEdge(fit, i / 60, fit.track)); g.lineTo(...onEdge(fit, i / 60, fit.track - fit.mark * (i % 5 ? 0.6 : 1.2))); g.stroke(); }
    inFit(g, fit); d.under?.(g);
  } else {
    g.save(); g.translate(S / 2, S / 2); g.scale(S / 2, S / 2); inFit(g, fit); d.over?.(g); g.restore();
    const f = g.createLinearGradient(0, 0, S, S); f.addColorStop(0, hi); f.addColorStop(0.35, mid); f.addColorStop(0.65, lo); f.addColorStop(1, mid);
    g.lineJoin = 'round'; g.strokeStyle = lo; g.lineWidth = S * 0.05; shapePath(g, shape, S, S * 0.012); g.stroke();
    g.strokeStyle = f; g.lineWidth = S * 0.038; g.stroke(); g.strokeStyle = hi; g.globalAlpha = 0.6; g.lineWidth = 1; shapePath(g, shape, S, 1.5); g.stroke(); g.globalAlpha = 1;
    g.save(); g.scale(by, by); weave(g, fabric, shape); g.restore();
    if (lens !== 'flat') g.drawImage(shadeOf(shape, lens), 0, 0, S, S);
  }
  g.restore();
  return c;
}
/** Paint what a watch needs before it is shown, so a change of shape never stalls. */
export function warmWatch(design, shape, lens, fabric, large) { fine = large; layer('under', design, shape); layer('over', design, shape, lens, fabric); }

/**
 * Draw watch `design` centred on 0,0 of `g`, d across, at time T. `wound` (seconds) turns the wheels.
 * The canvas may be faded, flipped or moved beforehand; it is left as it was.
 */
export function drawWatch(g, design, T, wound, { d, shape, lens, fabric }) {
  fine = d > 240;
  const w = D[design], fit = fitOf(shape), detail = d > 74, r = d / 2;
  g.drawImage(layer('under', design, shape), -r, -r, d, d);
  g.save(); g.scale(r, r);
  if (detail) fit.corners.forEach((c, i) => put(g, wheel(w.corner, 16, 4), c.x, c.y, c.r, (i % 2 ? -1 : 1) * wound * 1.4));
  g.save(); inFit(g, fit);
  const swell = lens === 'convex' ? 1.05 : lens === 'concave' ? 0.93 : 1; // the dome brings the works nearer, the dish sets them back
  g.scale(swell, swell); w.live(g, T, wound, detail);
  g.restore();
  if (detail) { g.lineWidth = 0.026; g.strokeStyle = w.mark; track(g, fit, 0, Math.max(0.002, T.s / 60), fit.track); }
  g.restore();
  g.drawImage(layer('over', design, shape, lens, fabric), -r, -r, d, d);
}
export const forgetDials = () => { glyphs.clear(); words.clear(); }; // after the fonts arrive, digits are drawn again with them
