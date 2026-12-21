// ANON-NET: what goes over the network map (network.js draws the map itself underneath, at the same size and place).
// A cage of teal lines with baby-blue joints, drops onto North America, fits snug to the land and locks
// in; white lights then run through it out from Philadelphia. Three glass globes come up at once,
// stacked in a column at the left of the map, their rings off until the Planets panel turns them on. They run the
// music: on the top one, left click is volume up and right click (or a long press) is volume down; a click on the
// middle one plays and pauses. Globes are locked in place, so a drag or a hard flick only spins them; the
// padlock under each one lets it be moved. The padlocks are out of sight until Alt+L shows them. Alt+S changes how
// fast they spin and Alt+C how big they are; the Planets button sets their colours, pictures and lettering.
import { landAt, readMask } from './mask.js';
import { changeVolume, togglePlay, volumeOf } from '../music.js';
import { latticeOf } from './lattice.js';
import { createPanel } from './planet-panel.js';
import { CAGES, nextSize, NAMES, SPEEDS, startPlanets } from './planets.js';
import { SITES } from './spread.js';

const RAD = Math.PI / 180, BLUE = '85 245 240'; // the blue of the badge at the top left
const NA = { west: -170, east: -52, south: 7, north: 76 };
const VOLUME_STEP = 0.15, LONG_PRESS = 500;
// Roughly the US-Canada border: the orange network stays south of it.
const border = lo => (lo < -95 ? 49 : lo < -83 ? 49 - (lo + 95) * 0.25 : lo < -75 ? 42.5 + (lo + 83) * 0.31 : 45 + (lo + 75) * 0.25);
// Where a hub may join the network: the US, Mexico and western Central America.
export const inNetwork = (lo, la) => la <= border(lo) && lo < -67 && !(la < 24 && lo > -88);
const DROP_AT = 0.25, DROP_SECONDS = 0.7, LOCK_SECONDS = 0.4; // the cage: when it falls, for how long, and the snap
const RISE_SECONDS = 0.6;
const STARTS = [0, 0.12, 0.24]; // when each globe comes up, in seconds: all three at once, top to bottom
// The three planets stand stacked in a column at the left of the map, a little apart: where each centre sits, as a
// share of the map's height.
const STACK = [0.28, 0.52, 0.76];
const HARD_SPIN = 60, READABLE = 1.1; // how fast a hard flick spins a globe, and how fast its name goes round (radians a second)
const LOCK_HIT = 22;
const cl = v => (v < 0 ? 0 : v > 1 ? 1 : v), ease = v => v * v * (3 - 2 * v);
/** A joint or a light of the given shape, as a path at (x, y), r across. */
function shapePath(g, kind, x, y, r) {
  g.beginPath();
  if (kind === 'diamond') { g.moveTo(x, y - r * 1.25); g.lineTo(x + r, y); g.lineTo(x, y + r * 1.25); g.lineTo(x - r, y); g.closePath(); }
  else if (kind === 'square') g.rect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
  else if (kind === 'star') { for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * 0.5 : r * 1.3; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); }
  else if (kind === 'hex') { for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g.lineTo(x + Math.cos(a) * r * 1.1, y + Math.sin(a) * r * 1.1); } g.closePath(); }
  else g.arc(x, y, r, 0, 7);
}
const rgbOf = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(' ');
// A small square of noise and of mesh, tiled over the carpet for its grain and mesh textures.
const tile = draw => { const c = document.createElement('canvas'); c.width = c.height = 64; draw(c.getContext('2d')); return c; };
const GRAIN = tile(t => { const d = t.createImageData(64, 64); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } t.putImageData(d, 0, 0); });
const MESH = tile(t => { t.fillStyle = '#808080'; t.fillRect(0, 0, 64, 64); t.strokeStyle = '#000'; t.lineWidth = 2; for (let k = 0; k <= 64; k += 8) { t.beginPath(); t.moveTo(k, 0); t.lineTo(k, 64); t.moveTo(0, k); t.lineTo(64, k); t.stroke(); } });
export function startExplode(box, world, placeOf, drawNames) {
  const canvas = document.createElement('canvas');
  canvas.className = 'anon-explode';
  canvas.setAttribute('aria-hidden', 'true');
  box.insertBefore(canvas, box.querySelector('.anon-type, .map-controls'));
  const g = canvas.getContext('2d'), quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const mask = readMask(world.mask), cellOf = (lo, la) => [Math.floor((lo - mask.west) / mask.cell), Math.floor((mask.north - la) / mask.cell)];
  const land = (lo, la) => landAt(mask, ...cellOf(lo, la));
  // North America only: no Greenland, and nothing of South America past Panama.
  const inNA = (lo, la) => lo > NA.west && lo < NA.east && la > NA.south && la < NA.north && !(lo > -75 && la > 59) && !(lo > -77.4 && la < 12.8);
  // The same Mercator map, at the same size and place, as the network view: network.js says where (placeOf).
  const my = la => Math.log(Math.tan(Math.PI / 4 + (la * RAD) / 2));
  let place = { s: 1, x: 0, y: 0 };
  const pl = (lo, la) => [place.x + lo * RAD * place.s, place.y - my(la) * place.s];
  const globeDots = [];
  for (let r = 0; r < mask.height; r += 4) for (let c = 0; c < mask.width; c += 4)
    if (landAt(mask, c, r)) globeDots.push([(mask.west + (c + 0.5) * mask.cell) * RAD, (mask.north - (r + 0.5) * mask.cell) * RAD]);
  // The network: every city joined to its neighbours in a lattice of triangles (lattice.js), lighting up hop by hop
  // out from Philadelphia.
  const LL = Object.fromEntries(Object.entries(SITES).map(([n, s]) => [n, s.at]));
  (world.hubs || []).forEach(([lo, la], i) => {
    if (inNA(lo, la) && inNetwork(lo, la) && land(lo, la) && !Object.values(LL).some(([a, b]) => Math.hypot(a - lo, b - la) < 2.5)) LL['hub' + i] = [lo, la];
  });
  // More joints along the coasts and the border, then inland, so the cage takes the land's own shape.
  const spots = [];
  for (let r = 0; r < mask.height; r++) for (let c = 0; c < mask.width; c++) {
    const lo = mask.west + (c + 0.5) * mask.cell, la = mask.north - (r + 0.5) * mask.cell;
    if (lo < -126 || !landAt(mask, c, r) || !inNA(lo, la) || !inNetwork(lo, la)) continue;
    const rim = !inNetwork(lo, la + 1) || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([x, y]) => !landAt(mask, c + x, r + y));
    spots.push({ lo, la, rim });
  }
  spots.sort((a, b) => b.rim - a.rim).forEach(({ lo, la, rim }, i) => {
    const room = rim ? 3 : 4.2;
    if (Object.values(LL).every(([a, b]) => Math.hypot((a - lo) * 0.79, b - la) >= room)) LL['joint' + i] = [lo, la];
  });
  const names = Object.keys(LL), at = {};
  const { edges, stars } = latticeOf(LL, land);
  // Hops out from Philadelphia set the order.
  const hop = { Philadelphia: 0 }, queue = ['Philadelphia'];
  while (queue.length) { const a = queue.shift(); for (const [p, q] of edges) { const b = p === a ? q : q === a ? p : null; if (b && hop[b] == null) { hop[b] = hop[a] + 1; queue.push(b); } } }
  const most = Math.max(...Object.values(hop));
  names.forEach(n => { if (hop[n] == null) { hop[n] = most; } });
  const LINKS = edges.map(([a, b]) => { const [from, to] = hop[a] <= hop[b] ? [a, b] : [b, a]; return { from, to, hop: hop[from] }; });

  let width = 1, height = 1, ratio = 1, open = false, shown = 0, openedAt = 0, frame = 0, last = 0, T = 0;
  const globe = () => ({ x: 0, y: 0, r: 0, rot: 0, spin: 0, orbit: 0, name: 0, slow: 0, alpha: 1, locked: true, placed: false, drag: null, start: null, lastX: 0, lastT: 0, v: 0, moved: 0 });
  const GS = [globe(), globe(), globe()];
  let panel = null;
  const planets = startPlanets(globeDots, { onChange: () => panel?.refresh() });
  panel = createPanel(box, planets);
  function resize() {
    const b = canvas.getBoundingClientRect();
    ratio = Math.min(3, Math.max(2, devicePixelRatio || 1)); // always at least double, so the network stays crisp
    width = Math.max(1, Math.round(b.width)); height = Math.max(1, Math.round(b.height));
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    layout();
  }
  function layout() {
    place = placeOf() ?? place;
    for (const n of names) at[n] = pl(...LL[n]);
    carpet.field = null;
  }

  // ---- The motion carpet: the founder's moving background, which wraps itself round North America and Mexico when
  // ANON-NET opens. Its edges close in on the land from all sides and fold over onto it, and it keeps flowing there.
  const carpet = { field: null, far: 1, cols: 0, rows: 0, mask: document.createElement('canvas'), work: document.createElement('canvas'), still: new Image() };
  carpet.still.src = '/motion/wave.jpg';
  /** How far each spot on a coarse grid over the map is from the land, in pixels: 0 on it. */
  function fieldOf() {
    const cols = Math.min(360, Math.max(120, Math.round(width / 4))), rows = Math.max(40, Math.round(cols * height / width)), step = width / cols;
    const far = new Float32Array(cols * rows), big = 1e9;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = (c + 0.5) * step, y = (r + 0.5) * (height / rows);
      const lo = (x - place.x) / (place.s * RAD), la = (2 * Math.atan(Math.exp((place.y - y) / place.s)) - Math.PI / 2) / RAD;
      far[r * cols + c] = inNA(lo, la) && land(lo, la) ? 0 : big;
    }
    // Two passes of a chamfer distance: down and right, then up and left.
    const at2 = (r, c) => far[r * cols + c], D = 1.4142;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      let v = far[r * cols + c];
      if (c > 0) v = Math.min(v, at2(r, c - 1) + 1);
      if (r > 0) { v = Math.min(v, at2(r - 1, c) + 1); if (c > 0) v = Math.min(v, at2(r - 1, c - 1) + D); if (c < cols - 1) v = Math.min(v, at2(r - 1, c + 1) + D); }
      far[r * cols + c] = v;
    }
    for (let r = rows - 1; r >= 0; r--) for (let c = cols - 1; c >= 0; c--) {
      let v = far[r * cols + c];
      if (c < cols - 1) v = Math.min(v, at2(r, c + 1) + 1);
      if (r < rows - 1) { v = Math.min(v, at2(r + 1, c) + 1); if (c < cols - 1) v = Math.min(v, at2(r + 1, c + 1) + D); if (c > 0) v = Math.min(v, at2(r + 1, c - 1) + D); }
      far[r * cols + c] = v;
    }
    let most = 1, x0 = cols, y0 = rows, x1 = 0, y1 = 0;
    for (let i = 0; i < far.length; i++) {
      if (far[i] === 0) { const c = i % cols, r = (i - c) / cols; x0 = Math.min(x0, c); x1 = Math.max(x1, c); y0 = Math.min(y0, r); y1 = Math.max(y1, r); }
      far[i] *= step; if (far[i] < big / 2 && far[i] > most) most = far[i];
    }
    // The land's own box: once wrapped, the whole carpet is stretched over it, so the land is all carpet.
    const sx = width / cols, sy = height / rows;
    carpet.land = x1 > x0 ? [x0 * sx, y0 * sy, (x1 + 1) * sx, (y1 + 1) * sy] : [0, 0, width, height];
    Object.assign(carpet, { field: far, far: most, cols, rows });
    carpet.mask.width = cols; carpet.mask.height = rows;
    carpet.pixels = carpet.mask.getContext('2d').createImageData(cols, rows);
  }
  /** Draw the carpet, `wrap` of the way (0 to 1) from the whole map to wrapped round the land. */
  function drawCarpet(wrap, alpha) {
    const C = planets.look.carpet;
    if (!C.on) return;
    const video = box.querySelector('.map-motion');
    // How fast it flows.
    if (video && Math.abs(video.playbackRate - C.speed) > 0.01) video.playbackRate = C.speed;
    const source = video && video.readyState >= 2 ? video : carpet.still.complete && carpet.still.naturalWidth ? carpet.still : null;
    if (!source) return;
    if (!carpet.field) fieldOf();
    const { field, cols, rows, pixels } = carpet, data = pixels.data;
    // The edge closes in from the far corners to the coast; just inside it, the fold: a dark crease, then a lit lip.
    const edge = carpet.far * (1 - wrap) + 1.5, fold = 7 + 22 * (1 - wrap);
    for (let i = 0; i < field.length; i++) {
      const d = edge - field[i], o = i * 4;
      if (d <= 0) { data[o + 3] = 0; continue; }
      const k = d / fold;
      // RGB carries the fold's light (dark in the crease, bright on the lip); alpha the carpet itself.
      const shade = k < 0.35 ? 115 + 140 * (k / 0.35) : 255;
      data[o] = data[o + 1] = data[o + 2] = shade;
      data[o + 3] = Math.min(255, 70 + d * 120);
    }
    carpet.mask.getContext('2d').putImageData(pixels, 0, 0);
    const work = carpet.work;
    if (work.width !== width || work.height !== height) { work.width = width; work.height = height; }
    const w = work.getContext('2d');
    w.globalCompositeOperation = 'copy'; w.imageSmoothingEnabled = true; w.imageSmoothingQuality = 'high';
    w.drawImage(carpet.mask, 0, 0, width, height);
    // The moving picture, cover-fitted, only where the carpet is.
    w.globalCompositeOperation = 'source-in';
    // From cover-fitted over the whole map to stretched over the land's box (the beads' wave sits in the picture's
    // middle, so a little of its edge is trimmed to fill the land).
    const sw = source.videoWidth || source.naturalWidth, sh = source.videoHeight || source.naturalHeight, k = Math.max(width / sw, height / sh);
    const from = [(width - sw * k) / 2, (height - sh * k) / 2, sw * k, sh * k], [lx0, ly0, lx1, ly1] = carpet.land;
    const padX = (lx1 - lx0) * 0.2, padY = (ly1 - ly0) * 0.42;
    const to = [lx0 - padX, ly0 - padY, lx1 - lx0 + padX * 2, ly1 - ly0 + padY * 2];
    // The size of the bumps: the picture drawn bigger (fewer, larger bumps) or smaller and repeated (many tiny ones).
    const [rx, ry, rw, rh] = from.map((v, i) => v + (to[i] - v) * wrap), bw = rw * C.bumps, bh = rh * C.bumps;
    const reach = C.bumps < 1 ? Math.ceil(0.5 / C.bumps) + 1 : 0, ox = rx + (rw - bw) / 2, oy = ry + (rh - bh) / 2;
    // Atop, not in: each repeat keeps the ones already drawn.
    w.globalCompositeOperation = 'source-atop';
    if (C.texture === 'silk') w.filter = 'blur(2.5px)';
    for (let ix = -reach; ix <= reach; ix++) for (let iy = -reach; iy <= reach; iy++) w.drawImage(source, ox + ix * bw, oy + iy * bh, bw, bh);
    w.filter = 'none';
    // Its colour: the chosen one, keeping the light and dark of the beads.
    if (C.color) { w.globalCompositeOperation = 'color'; w.fillStyle = C.color; w.fillRect(0, 0, width, height); }
    // Grain or mesh worked into it.
    if (C.texture === 'grain' || C.texture === 'mesh') { w.globalCompositeOperation = 'overlay'; w.fillStyle = w.createPattern(C.texture === 'grain' ? GRAIN : MESH, 'repeat'); w.fillRect(0, 0, width, height); }
    // Back to the carpet's own shape, then the fold's light over it.
    w.globalCompositeOperation = 'destination-in';
    w.drawImage(carpet.mask, 0, 0, width, height);
    w.globalCompositeOperation = 'multiply';
    w.drawImage(carpet.mask, 0, 0, width, height);
    w.globalCompositeOperation = 'source-over';
    // Only the carpet's moving beads: screened on, so the video's black adds nothing and no flat sheet shows.
    g.globalAlpha = alpha; g.globalCompositeOperation = 'screen';
    g.drawImage(work, 0, 0, width, height);
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = shown;
  }
  const resized = new ResizeObserver(resize); resized.observe(canvas); resize();

  function draw(now) {
    const real = Math.min(0.25, (now - last) / 1000), dt = Math.min(0.033, real), mv = quiet.matches ? 0 : dt;
    last = now; T += mv;
    shown += ((open ? 1 : 0) - shown) * Math.min(1, real * 9);
    if (!open && shown < 0.01) { shown = 0; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height); frame = 0; canvas.style.opacity = 0; return; }
    canvas.style.opacity = 1;
    const since = (now - openedAt) / 1000;
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    g.clearRect(0, 0, width, height);
    const where = placeOf();
    if (where && (where.s !== place.s || where.x !== place.x || where.y !== place.y)) layout();
    g.globalAlpha = shown;

    // 0 the motion carpet wraps round the land in the first second, then flows there.
    const wrap = quiet.matches ? 1 : ease(cl((since - 0.15) / 1.1));
    drawCarpet(wrap, shown * 0.9);

    // The three planets come up at once, stacked in a column at the left of the map, top to bottom.
    const timed = (from, seconds) => (quiet.matches ? 1 : ease(cl((since - from) / seconds)));
    const full = Math.min(40, Math.max(16, Math.min(width, height) * 0.045));
    const big = Math.min(full * 2 * planets.look.size, height * 0.1);
    const stackX = Math.max(big * 1.6 + 8, width * (width < 700 ? 0.16 : 0.2));
    GS.forEach((G, i) => {
      const up = timed(STARTS[i], RISE_SECONDS);
      G.r = up > 0 ? big * (0.3 + 0.7 * up) : 0;
      if (!G.placed && up > 0) { G.x = stackX; G.y = height * STACK[i] + (1 - up) * big * 0.4; }
      if (G.drag) return;
      const fast = Math.abs(G.spin), way = Math.sign(G.spin) || (i === 1 ? -1 : 1);
      // By itself it speeds up to the chosen speed; going faster than that, it settles back to it.
      const turn = planets.turn;
      if (fast > turn) G.spin = way * Math.max(turn, fast * Math.exp(-real * 0.9));
      else if (up > 0) G.spin = way * Math.min(turn, fast + real * (0.6 + fast * 0.5));
      G.rot += G.spin * mv;
      // The name and the star pointers go round slowly enough to read, whatever the globe does.
      const read = Math.min(READABLE, 0.25 + Math.abs(G.spin) * 0.05) * mv;
      G.name += read * 0.7; G.orbit += read;
      // A picture on the planet turns slowly, whatever the planet does.
      G.slow += (Math.sign(G.spin) || 1) * Math.min(0.35, Math.abs(G.spin)) * mv;
    });

    // 1 the cage: it falls onto the continent a little large, bounces once and snaps tight.
    const fall = quiet.matches ? 1 : cl((since - DROP_AT) / DROP_SECONDS), after = since - DROP_AT - DROP_SECONDS;
    const settled = quiet.matches || after > LOCK_SECONDS;
    if (fall > 0) {
      const bounce = !settled && fall >= 1 ? Math.sin((after / LOCK_SECONDS) * Math.PI) * 0.03 : 0;
      const grow = 1 + (1 - fall * fall) * 0.35 + bounce, off = -(1 - fall * fall) * height * 0.9 - bounce * height * 0.3;
      const [cx, cy] = pl(-96, 38);
      const P = (x, y) => [cx + (x - cx) * grow, cy + (y - cy) * grow + off];
      const line = (a, b) => { g.moveTo(...P(...a)); g.lineTo(...P(...b)); };
      const half = (a, b) => [(at[a][0] + at[b][0]) / 2, (at[a][1] + at[b][1]) / 2];
      const snap = quiet.matches ? 0 : Math.max(0, 1 - Math.abs(after - LOCK_SECONDS) / 0.35); // the flash as it locks
      // What the cage is made of, and how its lines are made: the Planets panel chooses.
      const M = CAGES.find(c => c.id === planets.look.cage) ?? CAGES[0];
      const look = planets.look, kind = look.cageLine, K = look.cageWidth;
      // Brighter or dimmer, all of it.
      g.save(); g.filter = look.cageBright === 1 ? 'none' : `brightness(${look.cageBright})`;
      g.lineCap = 'round';
      // The finer lines between: faint, or as strong as the main ones.
      g.lineWidth = (look.cageExtra ? 1.8 : 0.8) * K; g.strokeStyle = `rgb(${M.line} / ${look.cageExtra ? 0.85 : M.glass ? 0.22 : 0.42})`; g.beginPath();
      for (const [a, b, c] of stars) { const mid = [half(a, b), half(b, c), half(c, a)]; mid.forEach((m, i) => line(m, mid[(i + 1) % 3])); }
      g.stroke();
      const links = () => { g.beginPath(); for (const l of LINKS) line(at[l.from], at[l.to]); };
      const pattern = (w, offset = 0) => {
        g.setLineDash(kind === 'dashes' ? [10, 7] : kind === 'beads' ? [0.1, w * 2.6] : kind === 'rope' ? [6, 6] : kind === 'chain' ? [9, 5] : []);
        g.lineDashOffset = offset;
      };
      const layer = (w, colour, offset) => { g.lineWidth = w * K; g.strokeStyle = colour; pattern(w * K, offset); links(); g.stroke(); };
      if (kind === 'glow') { g.shadowColor = `rgb(${M.line})`; g.shadowBlur = 12 * K; }
      if (snap) layer(4 + 8 * snap, `rgb(255 255 255 / ${0.45 * snap})`);
      if (M.glass) {
        // Clear glass: a faint body, a bright edge and a thin line of light along the top of each bar.
        layer(7, 'rgb(180 220 255 / 0.1)'); layer(4.6, 'rgb(255 255 255 / 0.26)'); layer(2.8, 'rgb(10 20 30 / 0.35)');
        g.save(); g.translate(-0.7, -0.9); layer(1, 'rgb(255 255 255 / 0.9)'); g.restore();
      } else {
        layer(7, `rgb(${M.line} / 0.16)`); layer(4.2, `rgb(${M.edge} / 0.75)`); layer(2.2, `rgb(${M.line})`);
        if (kind === 'rope') layer(2.2, `rgb(${M.edge} / 0.55)`, 6);
        if (kind === 'chain') layer(1, `rgb(${M.edge})`);
        if (kind === 'double') layer(0.9, `rgb(${M.edge})`);
        if (M.id === 'black') { g.save(); g.translate(-0.6, -0.8); layer(0.8, 'rgb(255 255 255 / 0.45)'); g.restore(); }
      }
      g.setLineDash([]); g.shadowBlur = 0;
      // The lights falling through the lines, in waves out from Philadelphia, once it is locked in: their shape,
      // colour and brightness as the Planets panel sets them.
      const glowC = rgbOf(look.lightColor), lb = look.lightBright, ls = look.lightShape;
      if (settled) LINKS.forEach((l, i) => {
        const head = ((T - l.hop * 0.45 - ((i * 0.618) % 1) * 1.1 + 60) % 2.2) / 0.9;
        if (head > 1.35) return;
        const [a, b] = [at[l.from], at[l.to]], angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
        for (let k = 7; k >= 0; k--) {
          const u = head - k * 0.05; if (u < 0 || u > 1) continue;
          const [X, Y] = P(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u), s = 1 - k / 8;
          if (k === 0) { g.fillStyle = `rgb(${glowC} / ${Math.min(1, 0.3 * lb)})`; g.beginPath(); g.arc(X, Y, 6 * Math.sqrt(lb), 0, 7); g.fill(); }
          g.fillStyle = `rgb(${glowC} / ${Math.min(1, s * lb)})`;
          const r = (0.8 + 1.7 * s) * Math.sqrt(lb);
          if (ls === 'dash') { g.save(); g.translate(X, Y); g.rotate(angle); g.fillRect(-r * 2.4, -r * 0.45, r * 4.8, r * 0.9); g.restore(); }
          else { shapePath(g, ls === 'dot' ? 'circle' : ls, X, Y, r); g.fill(); }
        }
      });
      for (const n of names) {
        const [X, Y] = P(...at[n]), r = n === 'Philadelphia' ? 5 : SITES[n] ? 3.2 : 2.8;
        const shape = look.nodeShape, J = Math.sqrt(K);
        g.fillStyle = `rgb(${M.node} / ${M.glass ? 0.12 : 0.25})`; g.beginPath(); g.arc(X, Y, r * (2.4 + snap * 2) * J, 0, 7); g.fill();
        if (M.glass) {
          // A clear bead: see-through, with a bright rim and a fleck of light.
          g.fillStyle = 'rgb(255 255 255 / 0.14)'; g.strokeStyle = 'rgb(255 255 255 / 0.85)'; g.lineWidth = 1.2;
          shapePath(g, shape, X, Y, (r + 1.6) * J); g.fill(); g.stroke();
          g.fillStyle = '#FFF'; g.beginPath(); g.arc(X - r * 0.45, Y - r * 0.45, r * 0.35, 0, 7); g.fill();
          continue;
        }
        g.fillStyle = `rgb(${M.edge === '0 0 0' ? '3 17 15' : M.edge})`; shapePath(g, shape, X, Y, (r + 2.4) * J); g.fill();
        g.fillStyle = `rgb(${M.node})`; shapePath(g, shape, X, Y, (r + 1) * J); g.fill();
        g.fillStyle = M.id === 'white' ? '#000' : '#FFF'; g.beginPath(); g.arc(X, Y, r * 0.4, 0, 7); g.fill();
      }
      g.restore();
    }

    // The place names, over the cage so they stay readable.
    g.globalAlpha = shown;
    drawNames(g);

    // 2 the planets (planets.js), each with its star pointers round it.
    GS.forEach((G, i) => { if (G.r > 2) planets.draw(g, G, i, shown); });
    // The padlock under each globe.
    if (planets.look.locks) for (const G of GS) if (G.r > big * 0.98) {
      const [X, Y] = lockAt(G);
      const held = G.locked && planets.look.planets[GS.indexOf(G)].hold;
      g.globalAlpha = shown; g.lineWidth = 2;
      // Held: a second, baby-blue lock beside the first. The picture is locked too.
      for (const [dx, colour] of held ? [[-9, '#FFF4E0'], [9, `rgb(${BLUE})`]] : [[0, G.locked ? '#FFF4E0' : '#FF4F00']]) {
        g.strokeStyle = g.fillStyle = colour;
        g.beginPath(); g.arc(X + dx + (G.locked ? 0 : 5), Y - 3, 4, Math.PI, 0); g.stroke();
        g.fillRect(X + dx - 7, Y - 2, 14, 10);
      }
    }
    // A moment's word on what a click did to the music.
    if (note && now < note.until) {
      const { G: N, text } = note;
      g.font = "700 15px 'Atkinson Hyperlegible', sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle';
      const half = g.measureText(text).width / 2 + 10, X = Math.min(width - half - 4, Math.max(half + 4, N.x)), Y = Math.max(16, N.y - N.r * 1.3 - 14);
      g.fillStyle = 'rgb(0 0 0 / 0.8)'; g.fillRect(X - half, Y - 13, half * 2, 26);
      g.fillStyle = '#FFF4E0'; g.fillText(text, X, Y);
    }
    frame = requestAnimationFrame(draw);
  }

  // ---- The music, on the globes.
  let note = null;
  const song = () => document.querySelector('.song');
  const say = (G, text) => { note = { G, text, until: performance.now() + 1400 }; };
  const volume = by => { changeVolume(song(), by); say(GS[0], `Volume ${Math.round(volumeOf() * 100)}%`); };
  const playPause = () => { const playing = song()?.paused; togglePlay(); say(GS[1], playing ? 'Play' : 'Pause'); };

  // The globe answers the hand: drag to move it, drag or scroll to spin it (or move it, unlocked), click for the music.
  const local = e => { const b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const onGlobe = (x, y) => GS.find(G => G.r > 4 && Math.hypot(x - G.x, y - G.y) < G.r * 1.15);
  const lockAt = G => [G.x, Math.min(height - 14, G.y + G.r * 1.3 + 16)];
  const onLock = (x, y) => planets.look.locks && GS.find(G => G.r > 4 && Math.hypot(x - lockAt(G)[0], y - lockAt(G)[1]) < LOCK_HIT && Math.hypot(x - G.x, y - G.y) > G.r);
  let G = null;
  const ac = new AbortController(), on = { signal: ac.signal };
  canvas.addEventListener('pointerdown', e => {
    if (!open || e.button !== 0) return;
    const [x, y] = local(e), lock = onLock(x, y);
    if (lock) {
      // Each click: locked in space, then (with a picture) the picture locked too, then free to move.
      e.stopPropagation();
      const i = GS.indexOf(lock), planet = planets.look.planets[i];
      if (!lock.locked) lock.locked = true;
      else if (!planet.hold && planets.hasPicture(i)) planet.hold = true;
      else { lock.locked = false; planet.hold = false; }
      planets.keep();
      say(lock, `${NAMES[i]} ${planet.hold ? 'picture locked: drag to choose what faces you' : lock.locked ? 'locked: drag to spin' : 'unlocked: drag to move'}`);
      return;
    }
    if (!(G = onGlobe(x, y))) return;
    e.stopPropagation(); Object.assign(G, { drag: [x - G.x, y - G.y], start: [x, y], lastX: x, lastT: e.timeStamp, v: 0, moved: 0, pressed: performance.now() });
    canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing';
  }, on);
  canvas.addEventListener('pointermove', e => {
    const [x, y] = local(e);
    if (G?.drag) {
      const dx = x - G.lastX, dt = Math.max(0.004, (e.timeStamp - G.lastT) / 1000), turn = dx / Math.max(20, G.r);
      const i = GS.indexOf(G), held = G.locked && planets.look.planets[i].hold;
      // With the picture locked, a drag turns the picture, not the planet.
      if (held) planets.turnPicture(i, turn); else { G.rot += turn; G.v = G.v * 0.4 + (turn / dt) * 0.6; }
      G.lastX = x; G.lastT = e.timeStamp;
      G.moved = Math.max(G.moved, Math.hypot(x - G.start[0], y - G.start[1]));
      if (G.moved > 6 && !G.locked) { G.placed = true; G.x = x - G.drag[0]; G.y = y - G.drag[1]; }
    } else canvas.style.cursor = onLock(x, y) ? 'pointer' : onGlobe(x, y) ? 'grab' : '';
  }, on);
  canvas.addEventListener('pointerup', e => {
    if (!G?.drag) return;
    if (G.moved <= 6) {
      const held = e.pointerType !== 'mouse' && performance.now() - G.pressed >= LONG_PRESS;
      if (G === GS[1]) playPause(); else if (G === GS[0]) volume(held ? -VOLUME_STEP : VOLUME_STEP);
    } else if (Math.abs(G.v) > 1 && e.timeStamp - G.lastT < 100) G.spin = Math.max(-HARD_SPIN, Math.min(HARD_SPIN, G.v * 1.5));
    if (G.locked && planets.look.planets[GS.indexOf(G)].hold) planets.keep();
    G.drag = null; canvas.style.cursor = 'grab';
  }, on);
  canvas.addEventListener('pointercancel', () => { if (G) G.drag = null; }, on);
  // Alt+L shows or hides the padlocks, Alt+S the next spin speed, Alt+C the next size. By the key's place on the
  // keyboard (code), because Alt with a letter types a symbol on a Mac.
  const keys = {
    KeyL: look => { look.locks = !look.locks; return look.locks ? 'Padlocks showing' : 'Padlocks hidden'; },
    KeyS: look => { look.speed = (look.speed + 1) % SPEEDS.length; return `Spin: ${SPEEDS[look.speed].name}`; },
    KeyC: look => { look.size = nextSize(look.size); return `Planet size: ${look.size}x`; },
  };
  addEventListener('keydown', e => {
    if (!open || !e.altKey || e.ctrlKey || e.metaKey || !keys[e.code] || e.target.closest?.('textarea, [contenteditable="true"], input:not([type="range"])')) return;
    e.preventDefault();
    let said = '';
    planets.change(look => { said = keys[e.code](look); });
    say(GS[2], said);
  }, on);
  // Right click on the big globe turns the music down. A long press raises this too, but pointerup handles that.
  canvas.addEventListener('contextmenu', e => {
    const hit = open && onGlobe(...local(e)); if (!hit) return;
    e.preventDefault();
    if (hit === GS[0] && (!e.pointerType || e.pointerType === 'mouse')) volume(-VOLUME_STEP);
  }, on);
  canvas.addEventListener('wheel', e => { const [x, y] = local(e), G = open && onGlobe(x, y); if (!G) return; e.preventDefault(); G.spin = Math.max(-HARD_SPIN, Math.min(HARD_SPIN, G.spin + e.deltaY * 0.01)); }, { passive: false, signal: ac.signal });

  return {
    open() {
      if (open) return;
      open = true; openedAt = performance.now(); last = openedAt; GS.forEach(G => Object.assign(G, globe()));
      canvas.style.pointerEvents = 'auto';
      if (!frame) frame = requestAnimationFrame(draw);
    },
    close() { open = false; panel.close(); canvas.style.pointerEvents = 'none'; if (!frame) frame = requestAnimationFrame(draw); },
    stop() { panel.stop(); cancelAnimationFrame(frame); resized.disconnect(); ac.abort(); canvas.remove(); },
  };
}
