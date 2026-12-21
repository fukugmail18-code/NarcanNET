// How the three planets over ANON-NET look: their colours, their star pointers (the rings that orbit them), the
// pictures inside the clear ones and the AI each stands for. anon-explode.js places and spins them, and
// planet-panel.js changes all this. Everything chosen is kept in this browser.
import { readPicture, savePicture } from './planet-pictures.js';

const KEY = 'narcannet-planets';

/** The AI each planet stands for, in the order they rise. */
export const NAMES = ['CLAUDE', 'GPT', 'NEON'];

/** Colour pairs: the first is the land and the light, the second the ball itself. `clear` is see-through glass. */
export const PAIRS = [
  { id: 'glass', name: 'Clear glass', a: '#FFFFFF', b: '#9FD8FF', clear: true },
  { id: 'teal-night', name: 'Teal and night', a: '#3DEBC4', b: '#06231F' },
  { id: 'orange-ember', name: 'Orange and ember', a: '#FF7A1F', b: '#3A1004' },
  { id: 'silver', name: 'Silver and black', a: '#AAB2C2', b: '#15181D' },
  { id: 'baby-blue', name: 'Baby blue and navy', a: '#89CFF0', b: '#0A1C3D' },
  { id: 'clay-cream', name: 'Cream and clay', a: '#FFE9D6', b: '#C15F3C' },
  { id: 'green-white', name: 'White and green', a: '#FFFFFF', b: '#0E8F6E' },
  { id: 'neon-pink', name: 'Neon pink and violet', a: '#FF4FD8', b: '#2A0A5E' },
  { id: 'lime-black', name: 'Lime and black', a: '#B6FF3B', b: '#0C1406' },
  { id: 'gold-wine', name: 'Gold and wine', a: '#FFC15A', b: '#4A0D22' },
  { id: 'red-royal', name: 'Red and royal', a: '#FF3B4E', b: '#0B2E8A' },
  { id: 'ice-steel', name: 'Ice and steel', a: '#E6F7FF', b: '#37546B' },
  { id: 'lava', name: 'Lava and coal', a: '#FFD23F', b: '#8A1A08' },
  { id: 'mint-plum', name: 'Mint and plum', a: '#89E0B5', b: '#3C1650' },
  { id: 'cyan-magenta', name: 'Cyan and magenta', a: '#55F5F0', b: '#8E1163' },
  { id: 'eagles', name: 'Silver and Eagles green', a: '#C9D1D6', b: '#004C54' },
  { id: 'sixers', name: 'White and Sixers blue', a: '#FFFFFF', b: '#006BB6' },
  { id: 'phillies', name: 'Cream and Phillies red', a: '#FFF4E0', b: '#B5122B' },
  { id: 'flyers', name: 'Orange and black', a: '#FF4F00', b: '#0A0A0A' },
  { id: 'sunset', name: 'Peach and purple', a: '#FFB59E', b: '#5B1F8A' },
];
export const pairOf = id => PAIRS.find(p => p.id === id) ?? PAIRS[0];

/** The lettering to try for the names. */
export const FONTS = [
  { name: 'Kidazoo', css: 'Kidazoo' }, { name: 'Kremlin', css: 'Kremlin Premier' }, { name: 'Misakishevik', css: 'Misakishevik' },
  { name: 'Typewriter', css: 'Truetypewriter PolyGlott' }, { name: 'Plain', css: 'Atkinson Hyperlegible' },
];

/** Alt+S walks through these. `turn` is radians a second. */
export const SPEEDS = [{ name: 'Super fast', turn: 26 }, { name: 'Fast', turn: 9 }, { name: 'Slow', turn: 2.2 }, { name: 'Super slow', turn: 0.5 }];

/** Alt+C walks through these, from small to huge, then back to small. */
export const SIZES = [0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
/** The next size up from where they are, or the smallest again past the biggest. */
export const nextSize = size => SIZES.find(s => s > size + 0.01) ?? SIZES[0];

/** How the star pointers are drawn. `classic` are the first dashed rings, silver with an orange one between. */
export const RING_STYLES = [
  { id: 'stars', name: 'Star pointers' }, { id: 'classic', name: 'Classic rings' }, { id: 'twin', name: 'Twin rings' },
];
/** What the ring lines are made of. */
export const TEXTURES = [
  { id: 'dashes', name: 'Dashes' }, { id: 'smooth', name: 'Smooth' }, { id: 'dots', name: 'Dots' }, { id: 'beads', name: 'Beads' },
  { id: 'glow', name: 'Glow' }, { id: 'ribbon', name: 'Ribbon' },
];
/** What a planet's own surface is made of. */
export const SKINS = [
  { id: 'glass', name: 'Glass' }, { id: 'matte', name: 'Matte' }, { id: 'metal', name: 'Metal' }, { id: 'velvet', name: 'Velvet' }, { id: 'marble', name: 'Marble' },
];

/** What the cage over the continent is made of: its lines (`line`, `edge` as "r g b"), and its joints. */
export const CAGES = [
  { id: 'teal', name: 'Teal', line: '61 235 196', edge: '0 0 0', node: '85 245 240' },
  { id: 'glass', name: 'Clear glass', line: '255 255 255', edge: '200 230 255', node: '255 255 255', glass: true },
  { id: 'black', name: 'Black glass', line: '14 16 20', edge: '170 178 194', node: '30 32 38' },
  { id: 'grey', name: 'Grey', line: '150 156 168', edge: '10 10 12', node: '200 205 214' },
  { id: 'white', name: 'White', line: '246 246 246', edge: '0 0 0', node: '255 255 255' },
  { id: 'baby-blue', name: 'Baby blue', line: '137 207 240', edge: '0 0 0', node: '85 245 240' },
  { id: 'orange', name: 'Orange', line: '255 122 31', edge: '0 0 0', node: '255 210 160' },
  { id: 'pink', name: 'Pink', line: '255 79 168', edge: '0 0 0', node: '255 200 230' },
  { id: 'gold', name: 'Gold', line: '255 193 90', edge: '40 20 0', node: '255 236 190' },
  { id: 'chrome', name: 'Chrome', line: '226 232 242', edge: '52 58 72', node: '255 255 255' },
  { id: 'rose-gold', name: 'Rose gold', line: '240 168 150', edge: '60 24 20', node: '255 222 210' },
  { id: 'neon-green', name: 'Neon green', line: '57 255 120', edge: '0 0 0', node: '200 255 220' },
  { id: 'red', name: 'Red', line: '255 46 64', edge: '0 0 0', node: '255 190 196' },
  { id: 'purple', name: 'Purple', line: '168 92 255', edge: '0 0 0', node: '226 200 255' },
];
/** How the cage's lines are made. */
export const CAGE_LINES = [
  { id: 'solid', name: 'Solid' }, { id: 'dashes', name: 'Dashes' }, { id: 'beads', name: 'Beads' }, { id: 'rope', name: 'Rope' }, { id: 'chain', name: 'Chain' },
  { id: 'double', name: 'Double rail' }, { id: 'glow', name: 'Glow' },
];
/** The shape of the cage's joints, and of the lights that run along it. */
export const NODE_SHAPES = [{ id: 'circle', name: 'Circles' }, { id: 'diamond', name: 'Diamonds' }, { id: 'square', name: 'Squares' }, { id: 'star', name: 'Stars' }, { id: 'hex', name: 'Hexagons' }];
export const LIGHT_SHAPES = [{ id: 'dot', name: 'Dots' }, { id: 'star', name: 'Stars' }, { id: 'diamond', name: 'Diamonds' }, { id: 'dash', name: 'Streaks' }];
/** What the moving carpet looks like up close. */
export const CARPET_TEXTURES = [{ id: 'beads', name: 'Beads' }, { id: 'silk', name: 'Silk' }, { id: 'grain', name: 'Grain' }, { id: 'mesh', name: 'Mesh' }];
const HEX = /^#[0-9a-f]{6}$/i;
const within = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;

const planet = (pair, ring, style) => ({
  pair, ring, style, texture: 'dashes', ringSize: 1, words: true, face: 0, hold: false,
  ringHex: '#89CFF0', ringWidth: 1, skin: 'glass', inside: null, outside: null,
});
const DEFAULTS = {
  // The rings round the planets: off each time the page loads, whatever was chosen last time.
  rings: false,
  size: 1, speed: 1, locks: false, font: 0, cage: 'teal', cageLine: 'solid',
  cageWidth: 1, cageBright: 1, cageExtra: false, nodeShape: 'circle',
  lightShape: 'dot', lightColor: '#FFFFFF', lightBright: 1,
  carpet: { on: true, speed: 1, bumps: 1, color: null, texture: 'beads' },
  // The world map under the triangle: the rings of light spreading over the land, and the colour North America
  // turns once the triangle becomes a rectangle.
  landRings: { on: true, color: '#3DEBC4', width: 1, speed: 1 },
  takeover: '#FF6A1A',
  // The light that fills the triangle: a rainbow from the tip down, or two colours of one's own choosing.
  triFill: { mode: 'rainbow', top: '#FF2BD6', bottom: '#FFC23D' },
  planets: [planet('clay-cream', 'match', 'stars'), planet('green-white', 'match', 'classic'), planet('neon-pink', 'cyan-magenta', 'stars')],
};

/** What was saved, put over the defaults; anything unknown or broken falls back to the default. */
export function readLook(saved) {
  const look = structuredClone(DEFAULTS);
  if (!saved || typeof saved !== 'object') return look;
  if (saved.size >= 0.3 && saved.size <= 10) look.size = saved.size;
  if (SPEEDS[saved.speed]) look.speed = saved.speed;
  if (FONTS[saved.font]) look.font = saved.font;
  look.locks = saved.locks === true;
  if (CAGES.some(x => x.id === saved.cage)) look.cage = saved.cage;
  if (CAGE_LINES.some(x => x.id === saved.cageLine)) look.cageLine = saved.cageLine;
  if (within(saved.cageWidth, 0.3, 4)) look.cageWidth = saved.cageWidth;
  if (within(saved.cageBright, 0.2, 2.5)) look.cageBright = saved.cageBright;
  look.cageExtra = saved.cageExtra === true;
  if (NODE_SHAPES.some(x => x.id === saved.nodeShape)) look.nodeShape = saved.nodeShape;
  if (LIGHT_SHAPES.some(x => x.id === saved.lightShape)) look.lightShape = saved.lightShape;
  if (HEX.test(saved.lightColor ?? '')) look.lightColor = saved.lightColor;
  if (within(saved.lightBright, 0.2, 2.5)) look.lightBright = saved.lightBright;
  const c = saved.carpet;
  if (c && typeof c === 'object') {
    if (typeof c.on === 'boolean') look.carpet.on = c.on;
    if (within(c.speed, 0.1, 4)) look.carpet.speed = c.speed;
    if (within(c.bumps, 0.25, 4)) look.carpet.bumps = c.bumps;
    if (HEX.test(c.color ?? '')) look.carpet.color = c.color;
    if (CARPET_TEXTURES.some(x => x.id === c.texture)) look.carpet.texture = c.texture;
  }
  const r = saved.landRings;
  if (r && typeof r === 'object') {
    if (typeof r.on === 'boolean') look.landRings.on = r.on;
    if (HEX.test(r.color ?? '')) look.landRings.color = r.color;
    if (within(r.width, 0.3, 5)) look.landRings.width = r.width;
    if (within(r.speed, 0.1, 5)) look.landRings.speed = r.speed;
  }
  if (HEX.test(saved.takeover ?? '')) look.takeover = saved.takeover;
  const f = saved.triFill;
  if (f && typeof f === 'object') {
    if (f.mode === 'rainbow' || f.mode === 'pair') look.triFill.mode = f.mode;
    if (HEX.test(f.top ?? '')) look.triFill.top = f.top;
    if (HEX.test(f.bottom ?? '')) look.triFill.bottom = f.bottom;
  }
  look.planets.forEach((planet, i) => {
    const p = saved.planets?.[i];
    if (PAIRS.some(x => x.id === p?.pair)) planet.pair = p.pair;
    if (HEX.test(p?.ringHex ?? '')) planet.ringHex = p.ringHex;
    if (p?.ring === 'match' || (p?.ring === 'custom' && HEX.test(p?.ringHex ?? '')) || PAIRS.some(x => x.id === p?.ring)) planet.ring = p.ring;
    if (within(p?.ringWidth, 0.3, 5)) planet.ringWidth = p.ringWidth;
    if (SKINS.some(x => x.id === p?.skin)) planet.skin = p.skin;
    planet.inside = HEX.test(p?.inside ?? '') ? p.inside : null;
    planet.outside = HEX.test(p?.outside ?? '') ? p.outside : null;
    if (RING_STYLES.some(x => x.id === p?.style)) planet.style = p.style;
    if (TEXTURES.some(x => x.id === p?.texture)) planet.texture = p.texture;
    if (p?.ringSize >= 0.5 && p?.ringSize <= 2.5) planet.ringSize = p.ringSize;
    if (typeof p?.words === 'boolean') planet.words = p.words;
    if (Number.isFinite(p?.face)) planet.face = p.face;
    planet.hold = p?.hold === true;
  });
  return look;
}

const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const tint = (hex, alpha) => `rgb(${rgb(hex).join(' ')} / ${alpha})`;
const mixed = (hex, to, t) => `rgb(${rgb(hex).map((v, i) => Math.round(v + (rgb(to)[i] - v) * t)).join(' ')})`;

/** The middle square of a picture, at a size that stays sharp on the biggest planets. */
export function squarePicture(image, size = 1024) {
  const side = Math.min(image.width, image.height), flat = document.createElement('canvas');
  flat.width = flat.height = size;
  const f = flat.getContext('2d');
  f.imageSmoothingQuality = 'high';
  f.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size);
  return flat;
}

/** A picture bent round a ball: cut square from the middle, bulged towards you, with clear corners. */
export function roundPicture(image, size = 1024) {
  const side = Math.min(image.width, image.height), flat = document.createElement('canvas');
  flat.width = flat.height = size;
  const f = flat.getContext('2d', { willReadFrequently: true });
  f.imageSmoothingQuality = 'high';
  f.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size);
  const from = f.getImageData(0, 0, size, size), round = f.createImageData(size, size), half = size / 2;
  const source = new Uint32Array(from.data.buffer), out = new Uint32Array(round.data.buffer);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = (x + 0.5 - half) / half, v = (y + 0.5 - half) / half, d = Math.hypot(u, v);
    if (d > 1) continue;
    // Bigger in the middle, wrapping away towards the edge, where the whole picture's width is reached.
    const k = d < 1e-4 ? 0.8 : 0.55 + (0.45 * Math.asin(d)) / (Math.PI / 2) / d;
    const at = n => Math.min(size - 1, Math.max(0, Math.round(half + n * k * half)));
    out[y * size + x] = source[at(v) * size + at(u)];
  }
  f.putImageData(round, 0, 0);
  return flat;
}

/** Start the look. `dots` are the land as [longitude, latitude] in radians. */
export function startPlanets(dots, { onChange = () => {} } = {}) {
  const look = readLook((() => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } })());
  const pictures = NAMES.map(() => null), letters = new Map();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(look)); } catch { /* private mode: not kept */ } };
  const face = () => `'${FONTS[look.font].css}', 'Atkinson Hyperlegible', sans-serif`;
  const loadFont = () => document.fonts?.load(`40px '${FONTS[look.font].css}'`, NAMES.join('')).then(() => letters.clear(), () => {});
  const change = edit => { const was = look.font; edit(look); letters.clear(); if (look.font !== was) loadFont(); save(); onChange(); };
  loadFont();

  // ---- Pictures, kept in this browser.
  async function show(i, file) {
    const image = file ? await createImageBitmap(file) : null;
    pictures[i] = image ? squarePicture(image) : null;
    image?.close();
  }
  async function setPicture(i, file) {
    await show(i, file);
    await savePicture(i, file).catch(() => {}); // private mode: shown, but not kept
  }
  NAMES.forEach((_, i) => readPicture(i).then(file => file && !pictures[i] && show(i, file)).catch(() => {}));

  /** The name as a strip of lettering that goes round the ball's middle. */
  function band(i, colour) {
    const key = `${i}${colour}`;
    if (letters.has(key)) return letters.get(key);
    const strip = document.createElement('canvas'), name = NAMES[i];
    strip.width = 1024; strip.height = 160;
    const s = strip.getContext('2d');
    s.font = `120px ${face()}`;
    const k = Math.min(1.3, 340 / s.measureText(name).width);
    s.textAlign = 'center'; s.textBaseline = 'middle'; s.lineJoin = 'round';
    {
      s.save(); s.translate(512, 80); s.scale(k, Math.min(1, Math.max(k, 0.8)));
      s.lineWidth = 16; s.strokeStyle = 'rgb(0 0 0 / 0.6)'; s.strokeText(name, 0, 0);
      s.fillStyle = colour; s.fillText(name, 0, 0); s.restore();
    }
    letters.set(key, strip);
    return strip;
  }

  const star = (g, x, y, r) => {
    g.beginPath();
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, q = k % 2 ? r * 0.26 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    g.closePath(); g.fill();
  };

  /** The pattern a ring line is drawn in. */
  function texture(g, planet, R, width) {
    const t = planet.texture;
    g.lineWidth = width * planet.ringWidth * (t === 'dots' ? 1.8 : t === 'beads' ? 2.6 : t === 'ribbon' ? 3.4 : 1);
    g.setLineDash(t === 'dashes' ? [R * 0.5, R * 0.25] : t === 'dots' ? [0.1, R * 0.13] : t === 'beads' ? [0.1, R * 0.3] : []);
    // Glow: the line gives off its own light. Ribbon: a wide, see-through band.
    g.shadowColor = t === 'glow' ? g.strokeStyle : 'transparent'; g.shadowBlur = t === 'glow' ? Math.max(6, width * 5) : 0;
    if (t === 'ribbon') g.globalAlpha = Math.min(g.globalAlpha, 0.55);
  }

  /** One half of an ellipse (the near or the far side), so the ball can sit between the two. */
  function half(g, rx, ry, front, offset = 0) {
    g.beginPath();
    let drawing = false;
    for (let s = 0; s <= 72; s++) {
      const a = (s / 72) * Math.PI * 2;
      if ((Math.sin(a) > 0) !== front) { drawing = false; continue; }
      const x = Math.cos(a) * rx, y = Math.sin(a) * ry;
      if (drawing) g.lineTo(x, y); else g.moveTo(x, y);
      drawing = true;
    }
    g.lineDashOffset = offset;
    g.stroke();
  }

  /** The first rings: three dashed loops turning at their own speeds, silver with an orange one between. */
  function classic(g, G, i, front, pair, planet, twin) {
    const { r: R } = G, k = planet.ringSize, matched = planet.ring === 'match';
    const colour = n => matched ? (n === 1 ? [255, 79, 0] : [170, 178, 194]) : rgb(n === 1 ? pair.b : pair.a);
    for (let n = twin ? 1 : 0; n < 3; n++) {
      const c = colour(n).join(' '), w = (1.4 + n) * Math.max(1, R / 40);
      g.save(); g.rotate([-0.42, 0.34, -0.1][n] + (twin ? 0.4 : 0));
      g.strokeStyle = `rgb(${c} / ${front ? 0.55 + n * 0.12 : 0.22})`;
      texture(g, planet, R, w);
      half(g, R * k * (1.25 + n * 0.2), R * k * (0.36 + n * 0.07), front, -G.orbit * R * (0.6 + n * 0.25) * (n % 2 ? -1 : 1));
      g.restore();
    }
    g.setLineDash([]);
  }

  /** The star pointers: arcs round the planet with stars on their tips. */
  function pointers(g, G, front, pair, planet) {
    const { r: R } = G, k = planet.ringSize;
    for (let n = 0; n < 2; n++) {
      const rx = R * k * (1.24 + n * 0.17), ry = R * k * (0.3 + n * 0.1), turn = G.orbit * (n ? -0.7 : 1), sweep = 1.35;
      g.save(); g.rotate(n ? -0.9 : 0.75);
      g.strokeStyle = n ? (front ? mixed(pair.b, pair.a, 0.45) : tint(pair.a, 0.2)) : tint(pair.a, front ? 0.8 : 0.28);
      texture(g, planet, R * 0.25, Math.max(1.2, R * 0.022));
      if (planet.texture === 'dashes') g.setLineDash([]);
      for (let part = 0; part < 3; part++) {
        const start = turn + part * Math.PI * 2 / 3, tip = start + sweep;
        let drawing = false;
        g.beginPath();
        for (let s = 0; s <= 18; s++) {
          const a = start + (s / 18) * sweep;
          if ((Math.sin(a) > 0) !== front) { drawing = false; continue; }
          const x = Math.cos(a) * rx, y = Math.sin(a) * ry;
          if (drawing) g.lineTo(x, y); else g.moveTo(x, y);
          drawing = true;
        }
        g.stroke();
        if ((Math.sin(tip) > 0) === front) { g.fillStyle = tint(pair.a, front ? 1 : 0.4); star(g, Math.cos(tip) * rx, Math.sin(tip) * ry, Math.max(3, R * (front ? 0.1 : 0.06))); }
      }
      g.restore();
    }
    g.setLineDash([]);
  }

  /** The rings round planet i, its name riding them. One half at a time: the far half before the ball, the near after. */
  function rings(g, G, i, front) {
    const { r: R } = G, planet = look.planets[i];
    const pair = planet.ring === 'custom' ? { a: planet.ringHex, b: planet.ringHex } : pairOf(planet.ring === 'match' ? planet.pair : planet.ring);
    g.save(); g.translate(G.x, G.y); g.rotate([-0.3, 0.26, -0.18][i]);
    g.lineCap = 'round';
    if (planet.style === 'stars') pointers(g, G, front, pair, planet);
    else classic(g, G, i, front, pair, planet, planet.style === 'twin');
    if (planet.words) {
      // The name, letter by letter, coming round the front from left to right as you read it.
      const word = [...`\u2726${NAMES[i]}\u2726`], step = 0.235, all = [...word, ...word], k = planet.ringSize;
      const ink = planet.ring === 'match' && planet.style !== 'stars' ? '#E6EAF2' : pair.a;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
      all.forEach((letter, n) => {
        // The same name twice, on opposite sides, so one is always coming round.
        const a = Math.PI * (n < word.length ? 1 : 2) + G.orbit * 0.6 - (n % word.length) * step, s = Math.sin(a);
        if ((s > 0) !== front) return;
        const size = R * (0.27 + 0.09 * s);
        g.save(); g.translate(Math.cos(a) * R * 1.62 * k, s * R * 0.74 * k);
        g.rotate(-Math.cos(a) * 0.5 * Math.sign(s)); g.scale(Math.max(0.35, Math.abs(s) ** 0.45), 1);
        g.fillStyle = tint(ink, front ? 1 : 0.38);
        if (letter === '\u2726') star(g, 0, 0, size * 0.5);
        else {
          g.font = `${size.toFixed(1)}px ${face()}`;
          g.lineWidth = size * 0.18; g.strokeStyle = `rgb(0 0 0 / ${front ? 0.8 : 0.3})`; g.strokeText(letter, 0, 0);
          g.fillText(letter, 0, 0);
        }
        g.restore();
      });
    }
    g.restore();
  }

  /** The picture wrapped round the ball: two copies, each across half of it, turned to `turn`. */
  function wrapped(g, X, Y, R, picture, turn) {
    const slices = Math.min(220, Math.max(48, Math.round(R * 1.6))), w = picture.width, h = picture.height;
    g.imageSmoothingQuality = 'high';
    for (let s = 0; s < slices; s++) {
      const u0 = -1 + (2 * s) / slices, u1 = -1 + (2 * (s + 1)) / slices, mid = (u0 + u1) / 2;
      // Where on the picture this strip of the ball shows, the picture repeating every half turn.
      const at = l => ((((l - turn) / Math.PI + 0.5) % 1) + 1) % 1;
      const a = at(Math.asin(u0)), b = at(Math.asin(u1));
      if (b < a) continue; // the seam between the two copies
      const tall = R * Math.sqrt(Math.max(0, 1 - mid * mid));
      g.drawImage(picture, a * w, 0, Math.max(1, (b - a) * w), h, X + u0 * R, Y - tall, (2 * R) / slices + 0.7, tall * 2);
    }
  }

  function ball(g, G, i) {
    const { x: X, y: Y, r: R } = G, pair = pairOf(look.planets[i].pair), picture = pictures[i], clear = pair.clear || picture;
    const box = [X - R, Y - R, R * 2, R * 2];
    g.save(); g.beginPath(); g.arc(X, Y, R, 0, 7); g.clip();
    if (clear) {
      const body = g.createRadialGradient(X, Y, R * 0.2, X, Y, R);
      body.addColorStop(0, 'rgb(190 225 255 / 0.07)'); body.addColorStop(0.75, 'rgb(150 205 255 / 0.12)'); body.addColorStop(1, 'rgb(215 240 255 / 0.5)');
      g.fillStyle = 'rgb(4 10 16 / 0.35)'; g.fillRect(...box);
      g.fillStyle = body; g.fillRect(...box);
    } else {
      const body = g.createRadialGradient(X - R * 0.4, Y - R * 0.45, R * 0.05, X, Y, R * 1.05);
      body.addColorStop(0, mixed(pair.b, '#FFFFFF', 0.28)); body.addColorStop(0.45, pair.b); body.addColorStop(1, mixed(pair.b, '#000000', 0.78));
      g.fillStyle = body; g.fillRect(...box);
    }
    if (picture) {
      // The picture turns slowly with the planet, or, held, keeps facing where it was pointed however fast the planet goes.
      const planet = look.planets[i];
      wrapped(g, X, Y, R, picture, planet.face + (planet.hold ? 0 : G.slow ?? 0));
      if (planet.hold) {
        // The planet still spins under it: its land shows through faintly.
        const ct = Math.cos(0.38), st = Math.sin(0.38), k = Math.max(1, R / 62);
        g.fillStyle = 'rgb(255 255 255 / 0.22)';
        for (const [lo, la] of dots) {
          const l = lo + G.rot, cp = Math.cos(la), z3 = Math.sin(la) * st + cp * Math.cos(l) * ct;
          if (z3 <= 0.2) continue;
          const x3 = cp * Math.sin(l), y3 = Math.sin(la) * ct - cp * Math.cos(l) * st, d = 1.4 * k;
          g.fillRect(X + x3 * R - d / 2, Y - y3 * R - d / 2, d, d);
        }
      }
    } else {
      // The land, as dots on the turning ball, brighter where they face you.
      const ct = Math.cos(0.38), st = Math.sin(0.38), k = Math.max(1, R / 62), c = rgb(pair.a).join(' ');
      for (const [lo, la] of dots) {
        const l = lo + G.rot, cp = Math.cos(la), z3 = Math.sin(la) * st + cp * Math.cos(l) * ct;
        if (z3 <= (pair.clear ? -1 : 0)) continue;
        const x3 = cp * Math.sin(l), y3 = Math.sin(la) * ct - cp * Math.cos(l) * st, d = (1.2 + Math.max(0, z3) * 1.1) * k;
        // Through clear glass the far side's land shows faintly too.
        g.fillStyle = `rgb(${c} / ${(z3 < 0 ? 0.1 : (pair.clear ? 0.15 : 0.2) + 0.55 * z3).toFixed(2)})`;
        g.fillRect(X + x3 * R - d / 2, Y - y3 * R - d / 2, d, d);
      }
      // Its name across the middle, swinging from side to side and squeezed towards the edges as lettering on a ball is.
      const strip = band(i, pair.clear ? '#FFFFFF' : mixed(pair.a, '#FFFFFF', 0.35)), tall = R * 0.66, slices = Math.min(160, Math.max(40, Math.round(R)));
      for (let s = 0; s < slices; s++) {
        const u0 = -1 + (2 * s) / slices, u1 = -1 + (2 * (s + 1)) / slices, full = Math.PI * 2;
        const sx = (((Math.asin(u0) / full + 0.5 - Math.sin(G.name) * 0.42 / full) % 1 + 1) % 1) * strip.width, sw = ((Math.asin(u1) - Math.asin(u0)) / full) * strip.width;
        g.globalAlpha = G.alpha * Math.sqrt(Math.max(0, 1 - (u0 + 1 / slices) ** 2));
        if (sx + sw <= strip.width) g.drawImage(strip, sx, 0, sw, strip.height, X + u0 * R, Y - tall / 2, (2 * R) / slices + 0.6, tall);
      }
      g.globalAlpha = G.alpha;
    }
    const planet = look.planets[i], skin = planet.skin;
    // The surface it is made of.
    if (skin === 'metal') {
      // Brushed metal: bands of light and dark across it.
      const bands = g.createLinearGradient(X, Y - R, X, Y + R);
      [[0, 0.35], [0.18, 0.02], [0.32, 0.42], [0.5, 0.05], [0.62, 0.3], [0.8, 0], [1, 0.2]].forEach(([at, a]) => bands.addColorStop(at, `rgb(255 255 255 / ${a})`));
      g.globalCompositeOperation = 'overlay'; g.fillStyle = bands; g.fillRect(...box); g.globalCompositeOperation = 'source-over';
    } else if (skin === 'marble') {
      // Veins of white wandering round it as it turns.
      g.lineWidth = Math.max(1, R * 0.025); g.strokeStyle = 'rgb(255 255 255 / 0.32)';
      for (let v = 0; v < 6; v++) {
        g.beginPath();
        for (let s = 0; s <= 30; s++) {
          const u = s / 30, x = X - R + u * 2 * R, y = Y - R * 0.8 + v * R * 0.32 + Math.sin(u * 7 + v * 1.9 + (G.rot ?? 0) * 0.6) * R * 0.12;
          if (s) g.lineTo(x, y); else g.moveTo(x, y);
        }
        g.stroke();
      }
    } else if (skin === 'velvet') {
      // Velvet: darker in the middle, a soft sheen round the edge.
      const sheen = g.createRadialGradient(X, Y, R * 0.55, X, Y, R);
      sheen.addColorStop(0, 'rgb(0 0 0 / 0.25)'); sheen.addColorStop(1, tint(pair.a, 0.6));
      g.fillStyle = sheen; g.fillRect(...box);
    }
    // The light inside it, shining out through the surface.
    if (planet.inside) {
      g.globalCompositeOperation = 'lighter';
      const core = g.createRadialGradient(X, Y, 0, X, Y, R);
      core.addColorStop(0, tint(planet.inside, 0.9)); core.addColorStop(0.45, tint(planet.inside, 0.4)); core.addColorStop(1, tint(planet.inside, 0.05));
      g.fillStyle = core; g.fillRect(...box);
      g.globalCompositeOperation = 'source-over';
    }
    // A light from outside, top left, reflecting off it: a lit side and a bright spot.
    if (planet.outside) {
      g.globalCompositeOperation = 'lighter';
      const lit = g.createRadialGradient(X - R * 0.75, Y - R * 0.75, 0, X - R * 0.4, Y - R * 0.4, R * 1.3);
      lit.addColorStop(0, tint(planet.outside, 0.75)); lit.addColorStop(0.5, tint(planet.outside, 0.25)); lit.addColorStop(1, tint(planet.outside, 0));
      g.fillStyle = lit; g.fillRect(...box);
      g.fillStyle = tint(planet.outside, 0.95); g.beginPath(); g.ellipse(X - R * 0.45, Y - R * 0.48, R * 0.13, R * 0.08, -0.6, 0, 7); g.fill();
      g.globalCompositeOperation = 'source-over';
    }
    // Glass: dark below, light round the rim, a soft window on the shoulder and a caught glow underneath.
    const shade = g.createRadialGradient(X - R * 0.3, Y - R * 0.4, R * 0.5, X, Y, R * 1.02);
    shade.addColorStop(0, 'rgb(0 0 0 / 0)'); shade.addColorStop(1, `rgb(0 0 0 / ${clear ? 0.3 : 0.5})`);
    g.fillStyle = shade; g.fillRect(...box);
    g.globalCompositeOperation = 'lighter';
    const glow = g.createRadialGradient(X + R * 0.25, Y + R * 0.85, 0, X + R * 0.25, Y + R * 0.85, R * 0.75);
    glow.addColorStop(0, tint(pair.a, clear ? 0.45 : 0.32)); glow.addColorStop(1, tint(pair.a, 0));
    g.fillStyle = glow; g.fillRect(...box);
    const rim = g.createRadialGradient(X, Y, R * 0.8, X, Y, R);
    rim.addColorStop(0, tint(pair.a, 0)); rim.addColorStop(1, tint(pair.a, clear ? 0.55 : 0.4));
    g.fillStyle = rim; g.fillRect(...box);
    g.globalCompositeOperation = 'source-over';
    const shine = g.createLinearGradient(X, Y - R * 0.92, X, Y - R * 0.2);
    // Matte and velvet take no window of light; metal a hard bright one.
    const gloss = skin === 'matte' || skin === 'velvet' ? 0 : skin === 'metal' ? 0.7 : clear ? 0.62 : 0.4;
    shine.addColorStop(0, `rgb(255 255 255 / ${gloss})`); shine.addColorStop(1, 'rgb(255 255 255 / 0)');
    g.fillStyle = shine; g.beginPath(); g.ellipse(X - R * 0.16, Y - R * 0.56, R * 0.56, R * 0.34, -0.3, 0, 7); g.fill();
    g.restore();
    g.lineWidth = Math.max(1.2, R * 0.02); g.lineCap = 'round';
    g.strokeStyle = 'rgb(255 255 255 / 0.75)'; g.beginPath(); g.arc(X, Y, R * 0.955, Math.PI * 1.08, Math.PI * 1.52); g.stroke();
    g.strokeStyle = tint(pair.a, 0.8); g.beginPath(); g.arc(X, Y, R * 0.965, Math.PI * 0.12, Math.PI * 0.42); g.stroke();
  }

  return {
    look, change, setPicture,
    get turn() { return SPEEDS[look.speed].turn; },
    hasPicture: i => Boolean(pictures[i]),
    /** Turn planet i's picture by `by` radians, to choose what faces forward. Kept when the turning stops. */
    turnPicture(i, by) { look.planets[i].face = (look.planets[i].face + by) % (Math.PI * 2); },
    keep: save,
    /** Draw planet i: the far side of its rings, the ball, then the near side. `alpha` is how far the map has faded in. */
    draw(g, G, i, alpha) {
      G.alpha = alpha;
      g.globalAlpha = alpha;
      if (look.rings) rings(g, G, i, false);
      ball(g, G, i);
      if (look.rings) rings(g, G, i, true);
    },
  };
}
