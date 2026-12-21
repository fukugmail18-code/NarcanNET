/**
 * The ways the circles can be grouped and travel. Pure functions, so they can be tested without a page.
 *
 * Each pattern places n points in unit space (roughly -1..1 on each axis):
 *   base(n)            -> [[x, y, z], ...]   where each circle lives
 *   move(p, i, t, n)   -> [x, y, z]          optional motion on top of the turning (t in seconds)
 *   edges(n)           -> [[a, b], ...]      optional threads drawn between circles
 *   n                  -> how many circles read best here: fewer means each one can be larger
 *   size(p, i, t, n)   -> optional size factor (1 = the pattern's largest)
 *   flat, fixed        -> the jigsaw: a grid that fills the screen, always whole, whatever the number of circles
 *   fade(p, i, t, n)   -> optional 0..1, so circles that travel off one end never pop back in at the other
 *   view               -> { rx, ry, spin, cam, ortho, scale, front, dot }
 *     rx, ry: starting tilt and turn; spin: turn per second; cam: camera distance (perspective);
 *     ortho: no perspective (the globe); scale: radius as a share of the screen; front: hide the far side;
 *     dot: circle size as a share of the gap to its neighbours (small leaves room for the threads).
 */

const TAU = Math.PI * 2;
const golden = Math.PI * (3 - Math.sqrt(5));

function fibSphere(n) {
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / Math.max(1, n - 1)) * 2, r = Math.sqrt(Math.max(0, 1 - y * y)), th = golden * i;
    return [Math.cos(th) * r, y, Math.sin(th) * r];
  });
}

/** Cube lattice seen down its long diagonal: rows of balls joined by threads, a hexagon from the front. */
function lattice(n) {
  const k = Math.ceil(Math.cbrt(n)) + 1, h = (k - 1) / 2;
  const pts = [];
  for (let a = 0; a < k; a += 1) for (let b = 0; b < k; b += 1) for (let c = 0; c < k; c += 1) pts.push({ g: [a, b, c], p: [(a - h) / h, (b - h) / h, (c - h) / h] });
  pts.sort((u, v) => Math.hypot(...u.p) - Math.hypot(...v.p));
  return pts.slice(0, n);
}

function latticeEdges(n) {
  const pts = lattice(n), at = new Map(pts.map((q, i) => [q.g.join(','), i])), out = [];
  pts.forEach((q, i) => {
    for (const [da, db, dc] of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) {
      const j = at.get([q.g[0] + da, q.g[1] + db, q.g[2] + dc].join(','));
      if (j != null) out.push([i, j]);
    }
  });
  return out;
}

/** Honeycomb: a flat hex grid, centre first. */
function hive(n) {
  const pts = [];
  const rings = Math.ceil(Math.sqrt(n / 3)) + 2;
  for (let q = -rings; q <= rings; q += 1) for (let r = -rings; r <= rings; r += 1) {
    const s = -q - r; if (Math.abs(s) > rings) continue;
    pts.push({ ax: [q, r], p: [(q + r / 2), r * Math.sqrt(3) / 2, 0] });
  }
  pts.sort((a, b) => Math.hypot(a.p[0], a.p[1]) - Math.hypot(b.p[0], b.p[1]));
  const chosen = pts.slice(0, n), far = Math.max(...chosen.map(c => Math.hypot(c.p[0], c.p[1]))) || 1;
  return chosen.map(c => ({ ax: c.ax, p: [c.p[0] / far, c.p[1] / far, 0] }));
}

function hiveEdges(n) {
  const pts = hive(n), at = new Map(pts.map((c, i) => [c.ax.join(','), i])), out = [];
  pts.forEach((c, i) => {
    for (const [dq, dr] of [[1, 0], [0, 1], [-1, 1]]) {
      const j = at.get([c.ax[0] + dq, c.ax[1] + dr].join(','));
      if (j != null) out.push([i, j]);
    }
  });
  return out;
}

/** Nested pentagons: points along the edges of rings of pentagons. */
function pent(n) {
  const out = [];
  let ring = 1;
  while (out.length < n) {
    const per = ring * 5;
    for (let k = 0; k < per && out.length < n; k += 1) {
      const side = Math.floor(k / ring), f = (k % ring) / ring;
      const a0 = (side / 5) * TAU - Math.PI / 2, a1 = ((side + 1) / 5) * TAU - Math.PI / 2;
      const x = Math.cos(a0) * (1 - f) + Math.cos(a1) * f, y = Math.sin(a0) * (1 - f) + Math.sin(a1) * f;
      out.push([x * ring, y * ring, ring]);
    }
    ring += 1;
  }
  const max = ring - 1;
  return out.map(([x, y, r]) => [x / max, y / max, r]);
}

function helix(n) {
  const strands = 4;
  return Array.from({ length: n }, (_, i) => {
    const s = i % strands, k = Math.floor(i / strands), per = Math.ceil(n / strands);
    const y = -1.3 + (k / Math.max(1, per - 1)) * 2.6, a = k * 0.42 + (s % 2) * Math.PI;
    const x0 = s < 2 ? -0.55 : 0.55;
    return [x0 + Math.cos(a) * 0.42, y, Math.sin(a) * 0.42];
  });
}

function spiral(n) {
  return Array.from({ length: n }, (_, i) => {
    const r = Math.sqrt((i + 0.5) / n), a = i * golden;
    return [Math.cos(a) * r, Math.sin(a) * r, 0];
  });
}

function torus(n) {
  const R = 0.72, r = 0.34, around = Math.max(6, Math.round(Math.sqrt(n / 2.5)));
  const along = Math.ceil(n / around);
  return Array.from({ length: n }, (_, i) => {
    const u = (Math.floor(i / around) / along) * TAU, v = ((i % around) / around) * TAU + (Math.floor(i / around) % 2) * (Math.PI / around);
    return [(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)];
  });
}

function grid(n) {
  const cols = Math.ceil(Math.sqrt(n * 1.4)), rows = Math.ceil(n / cols);
  return Array.from({ length: n }, (_, i) => {
    const c = i % cols, r = Math.floor(i / cols);
    return [(c / Math.max(1, cols - 1)) * 2 - 1, (r / Math.max(1, rows - 1)) * 2 - 1, 0];
  });
}

function tunnel(n) {
  const around = 18;
  return Array.from({ length: n }, (_, i) => {
    const a = ((i % around) / around) * TAU + (Math.floor(i / around) % 2) * (Math.PI / around);
    const z = Math.floor(i / around) / Math.ceil(n / around);
    return [Math.cos(a), Math.sin(a), z];
  });
}

function orbits(n) {
  const out = [];
  let ring = 0;
  while (out.length < n) {
    const r = 0.12 + ring * 0.09, per = Math.max(6, Math.round(TAU * r / 0.075));
    for (let k = 0; k < per && out.length < n; k += 1) out.push([r, (k / per) * TAU, ring]);
    ring += 1;
  }
  const max = 0.12 + (ring - 1) * 0.09;
  return out.map(([r, a, k]) => [r / max, a, k]);
}

// ── From the reference videos: watches, radial almanac, glowing core, night trail, epicycles, constellation, DNA,
//    vortex, river, falling rain, streets, galaxy, aurora ──

/** A steady pseudo-random number in 0..1 for circle i. */
const rnd = (i, k = 0) => ((Math.sin((i + 1) * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
/** 0 at both ends of a 0..1 journey, 1 for most of it. */
const ends = (u, edge = 0.1) => Math.max(0, Math.min(1, u / edge, (1 - u) / edge));
const mod1 = v => ((v % 1) + 1) % 1;

function watchwall(n) {
  const rows = Math.max(3, Math.round(Math.sqrt(n / 4))), cols = Math.ceil(n / rows);
  return Array.from({ length: n }, (_, i) => {
    const r = i % rows, a = ((Math.floor(i / rows) + (r % 2) / 2) / cols) * TAU;
    return [Math.sin(a) * 1.15, ((r + 0.5) / rows - 0.5) * (TAU * 1.15 * rows / cols), Math.cos(a) * 1.15];
  });
}

/** Gears: rings of eight watches round a ninth, laid out so neighbours mesh and turn opposite ways. */
function gears(n) {
  const per = 9, count = Math.ceil(n / per), centres = hive(count);
  const step = count > 1 ? Math.min(...centres.slice(1).map(c => Math.hypot(...c.p))) : 1;
  return Array.from({ length: n }, (_, i) => {
    const g = Math.floor(i / per), k = i % per, [x, y] = centres[g].p;
    return [x, y, k, step * 0.37, centres[g].ax[0] - centres[g].ax[1]];
  });
}

function almanac(n) {
  const spokes = Math.max(24, Math.round(Math.sqrt(n) * 2.4)), out = [];
  for (let k = 0; out.length < n; k += 1) {
    for (let s = 0; s < spokes && out.length < n; s += 1) {
      const long = 2 + Math.floor((0.5 + 0.5 * Math.sin(s * 0.7)) * 4 + rnd(s) * 2);
      if (k < long || k > 9) out.push([0.4 + k * 0.105, (s / spokes) * TAU, k]);
    }
  }
  const max = Math.max(...out.map(o => o[0]));
  return out.map(([r, a, k]) => [r / max, a, k]);
}

function core(n) {
  const inner = Math.round(n * 0.3);
  return [...fibSphere(inner).map(p => [...p.map(v => v * 0.34), 0]), ...fibSphere(n - inner).map(p => [...p, 1])];
}

/** One arch of the trail: three stones of path, trunks either side, branches meeting overhead. */
const ARCH = [[-0.5, 0.72], [0, 0.78], [0.5, 0.72], [-1.05, 0.42], [1.05, 0.42], [-1.15, -0.05], [1.15, -0.05], [-1.05, -0.5], [1.05, -0.5], [-0.65, -0.88], [0, -1], [0.65, -0.88]];
const trail = n => Array.from({ length: n }, (_, i) => {
  const [x, y] = ARCH[i % 12], wild = i % 12 > 2 ? 0.16 : 0.05;
  return [x + (rnd(i) - 0.5) * wild * 2, y + (rnd(i, 1) - 0.5) * wild * 2, Math.floor(i / 12) / Math.ceil(n / 12)];
});

const ARMS = [0.5, 0.31, 0.2, 0.135, 0.095, 0.07];
function chain(n) {
  const total = ARMS.reduce((a, b) => a + b, 0), out = [];
  ARMS.forEach((r, j) => {
    const c = j === ARMS.length - 1 ? n - out.length : Math.min(n - out.length, Math.round((r / total) * n));
    for (let k = 0; k < c; k += 1) out.push([j, (k / c) * TAU, 0]);
  });
  return out;
}

function scatter(n) {
  const pts = [];
  for (let i = 0; i < n; i += 1) { // of a few tries, keep the one furthest from the rest
    let best = null, far = -1;
    for (let k = 0; k < 8; k += 1) {
      const p = [(rnd(i, k * 3) * 2 - 1) * 1.15, (rnd(i, k * 3 + 1) * 2 - 1) * 0.75, (rnd(i, k * 3 + 2) * 2 - 1) * 0.75];
      let d = 9; for (const q of pts) d = Math.min(d, Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]));
      if (d > far) { far = d; best = p; }
    }
    pts.push(best);
  }
  return pts;
}
function nearEdges(pts, k = 2) {
  const seen = new Set(), out = [];
  pts.forEach((p, i) => {
    pts.map((q, j) => [j, Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])]).filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]).slice(0, k)
      .forEach(([j]) => { const id = i < j ? `${i},${j}` : `${j},${i}`; if (!seen.has(id)) { seen.add(id); out.push([i, j]); } });
  });
  return out;
}

/** Two strands and the rungs between them, four circles to a step. */
const dna = n => Array.from({ length: n }, (_, i) => {
  const k = Math.floor(i / 4), steps = Math.ceil(n / 4), a = k * 0.36, side = [1, -1, 0.34, -0.34][i % 4];
  return [Math.cos(a) * 0.46 * side, ((k + 0.5) / steps - 0.5) * 2.5, Math.sin(a) * 0.46 * side];
});
function dnaEdges(n) {
  const out = [];
  for (let i = 0; i < n; i += 4) {
    [[0, 2], [2, 3], [3, 1], [0, 4], [1, 5]].forEach(([a, b]) => { if (i + a < n && i + b < n) out.push([i + a, i + b]); });
  }
  return out;
}

const lanes = (n, k) => Array.from({ length: n }, (_, i) => [i % k, Math.floor(i / k) / Math.ceil(n / k) + ((i % k) % 2) * (0.5 / Math.ceil(n / k)), 0]);

function streets(n) {
  const roads = 12; // six each way
  return Array.from({ length: n }, (_, i) => [i % roads, Math.floor(i / roads) / Math.ceil(n / roads), 0]);
}

const galaxy = n => Array.from({ length: n }, (_, i) => {
  const arm = i % 4, u = Math.sqrt((Math.floor(i / 4) + 0.6) / Math.ceil(n / 4)), spread = (rnd(i) - 0.5) * 0.3 * u;
  const a = (arm / 4) * TAU + u * 3.4 + spread, r = 0.1 + u * 0.95 + (rnd(i, 2) - 0.5) * 0.06;
  return [Math.cos(a) * r, Math.sin(a) * r, (rnd(i, 1) - 0.5) * 0.16 * (1.2 - u)];
});

function aurora(n) {
  const rows = 5, cols = Math.ceil(n / rows);
  return Array.from({ length: n }, (_, i) => [(Math.floor(i / rows) / Math.max(1, cols - 1)) * 2.6 - 1.3, (i % rows) / (rows - 1), 0]);
}

const vortexU = (u, t) => mod1(u - t * 0.025);

export const COLS = 6, ROWS = 4; // the jigsaw's pieces

export const PATTERN_DEFS = {
  jigsaw: {
    n: COLS * ROWS,
    flat: true, fixed: true,
    base: n => Array.from({ length: n }, (_, i) => [((i % COLS) - (COLS - 1) / 2) / 4, (Math.floor(i / COLS) - (ROWS - 1) / 2) / 4, 0]),
    // Locked most of the time; now and then the pieces loosen a little and close up again.
    move: ([x, y], i, t) => { const u = mod1(t / 15 + 0.35 - rnd(i, 3) * 0.05), k = Math.sin(Math.min(1, u / 0.16) * Math.PI) ** 2; return [x * (1 + k * 0.022) + (rnd(i) - 0.5) * 0.01 * k, y * (1 + k * 0.022) + (rnd(i, 1) - 0.5) * 0.01 * k, 0]; },
    view: { rx: 0, ry: 0, spin: 0, ortho: true, scale: 0.5 },
  },
  globe: {
    n: 240,
    base: fibSphere,
    view: { rx: -0.18, ry: 0, spin: 0.06, ortho: true, scale: 0.74, front: true },
  },
  lattice: {
    n: 216,
    base: n => lattice(n).map(q => q.p),
    edges: latticeEdges,
    // Seen along the cube's long diagonal: the hexagon in the reference picture.
    view: { rx: 0.6155, ry: Math.PI / 4, spin: 0.05, cam: 3.2, scale: 0.46, dot: 0.42 },
  },
  hive: {
    n: 91,
    base: n => hive(n).map(c => c.p),
    edges: hiveEdges,
    move: ([x, y], i, t) => [x, y, Math.sin(x * 3 + t * 0.9) * Math.cos(y * 3 - t * 0.7) * 0.12],
    view: { rx: 0.35, ry: 0, spin: 0, cam: 3, scale: 0.62, dot: 0.78 },
  },
  pent: {
    n: 150,
    base: pent,
    // Each ring turns its own way.
    move: ([x, y, ring], i, t) => {
      const a = t * 0.08 * (ring % 2 ? 1 : -1) / Math.sqrt(ring), c = Math.cos(a), s = Math.sin(a);
      return [x * c - y * s, x * s + y * c, Math.sin(ring * 0.9 + t * 0.6) * 0.05];
    },
    view: { rx: 0.3, ry: 0, spin: 0, cam: 3, scale: 0.6 },
  },
  helix: {
    n: 132,
    base: helix,
    move: ([x, y, z], i, t) => [x, ((y + 1.3 + t * 0.08) % 2.6) - 1.3, z],
    fade: ([, y], i, t) => ends(((y + 1.3 + t * 0.08) % 2.6) / 2.6),
    view: { rx: 0.12, ry: 0, spin: 0.35, cam: 3, scale: 0.42 },
  },
  spiral: {
    n: 180,
    base: spiral,
    move: ([x, y], i, t) => { const a = t * 0.12, c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c, 0]; },
    view: { rx: 0.9, ry: 0, spin: 0, cam: 3, scale: 0.7 },
  },
  torus: {
    n: 196,
    base: torus,
    view: { rx: 0.75, ry: 0, spin: 0.12, cam: 3.2, scale: 0.5 },
  },
  wave: {
    n: 170,
    base: grid,
    move: ([x, y], i, t) => [x, y, Math.sin(x * 4 + t * 1.2) * 0.14 + Math.cos(y * 3 - t * 0.8) * 0.1],
    view: { rx: 0.95, ry: 0, spin: 0, cam: 2.6, scale: 0.62 },
  },
  tunnel: {
    n: 198,
    base: tunnel,
    // Flying through: each ring comes toward the camera and wraps to the back.
    move: ([x, y, z], i, t) => [x, y, ((z + t * 0.05) % 1) * 3.4 - 2.4],
    view: { rx: 0, ry: 0, spin: 0.05, cam: 1.5, scale: 0.36, tunnel: true },
  },
  orbits: {
    n: 120,
    base: orbits,
    move: ([r, a, ring], i, t) => { const b = a + t * (0.35 / (1 + ring * 0.35)) * (ring % 2 ? -1 : 1); return [Math.cos(b) * r, Math.sin(b) * r, 0]; },
    view: { rx: 0.55, ry: 0, spin: 0, cam: 3, scale: 0.66 },
  },
  watchwall: {
    n: 60,
    base: watchwall,
    view: { rx: 0, ry: 0, spin: 0.07, cam: 3.6, scale: 0.5, front: true, dot: 0.97 },
  },
  watchgears: {
    n: 45,
    base: gears,
    move: ([x, y, k, r, turn], i, t) => {
      if (k === 0) return [x, y, 0.02];
      const dir = turn % 2 ? -1 : 1, a = (k / 8) * TAU + dir * t * 0.16 + (dir < 0 ? TAU / 16 : 0);
      return [x + Math.cos(a) * r, y + Math.sin(a) * r, 0];
    },
    size: ([, , k]) => (k === 0 ? 1.5 : 1),
    view: { rx: 0.22, ry: 0, spin: 0, cam: 3.2, scale: 0.6, dot: 0.94 },
  },
  almanac: {
    n: 116,
    base: almanac,
    move: ([r, a, k], i, t) => { const b = a + t * 0.05, q = r * (1 + 0.035 * Math.sin(t * 0.9 - k * 0.6 + a * 3)); return [Math.cos(b) * q, Math.sin(b) * q, 0]; },
    size: ([r]) => 0.45 + r * 0.85,
    view: { rx: 0.45, ry: 0, spin: 0, cam: 3, scale: 0.6 },
  },
  core: {
    n: 230,
    base: core,
    move: ([x, y, z, shell], i, t) => {
      if (shell) return [x, y, z];
      const a = -t * 0.3, q = 1 + 0.07 * Math.sin(t * 1.4);
      return [(x * Math.cos(a) - z * Math.sin(a)) * q, y * q, (x * Math.sin(a) + z * Math.cos(a)) * q];
    },
    size: ([, , , shell]) => (shell ? 1.05 : 0.62),
    view: { rx: 0.3, ry: 0, spin: 0.1, cam: 3.4, scale: 0.46 },
  },
  trail: {
    n: 192,
    base: trail,
    move: ([x, y, z], i, t) => { const q = mod1(z + t * 0.035) * 3.4 - 2.4, bend = Math.sin(q * 1.5 + t * 0.12) * (1 - q) * 0.12; return [x + bend, y, q]; },
    view: { rx: 0, ry: 0, spin: 0, cam: 1.55, scale: 0.4, tunnel: true, dot: 0.8 },
  },
  chain: {
    n: 84,
    base: chain,
    move: ([j, a], i, t) => {
      let x = -0.62, y = 0;
      for (let k = 0; k < j; k += 1) { const w = t * 0.09 * (k + 1) * (k % 2 ? -1 : 1) + k * 0.25; x += Math.cos(w) * (ARMS[k] + ARMS[k + 1] * 0.55); y += Math.sin(w) * (ARMS[k] + ARMS[k + 1] * 0.55); }
      const b = a + t * 0.12 * (j % 2 ? -1 : 1);
      return [x + Math.cos(b) * ARMS[j], y + Math.sin(b) * ARMS[j], j * 0.06];
    },
    view: { rx: 0.25, ry: 0, spin: 0, cam: 3.2, scale: 0.62, dot: 1.05 },
  },
  constellation: {
    n: 96,
    base: scatter,
    edges: n => nearEdges(scatter(n)),
    move: ([x, y, z], i, t) => [x + Math.sin(t * 0.3 + i) * 0.03, y + Math.cos(t * 0.26 + i * 1.7) * 0.03, z],
    view: { rx: 0.2, ry: 0.3, spin: 0.07, cam: 3.2, scale: 0.5, dot: 0.62 },
  },
  dna: {
    n: 88,
    base: dna,
    edges: dnaEdges,
    size: (p, i) => (i % 4 < 2 ? 1.25 : 0.85),
    view: { rx: 0.12, ry: 0, spin: 0.24, cam: 3.2, scale: 0.44, dot: 1 },
  },
  vortex: {
    n: 210,
    base: n => Array.from({ length: n }, (_, i) => [mod1(i / n), i * golden, 0]),
    move: ([u, a], i, t) => { const q = vortexU(u, t), r = 0.08 + Math.sqrt(q) * 1.05, b = a + (1 - q) * 2.6 + t * 0.05; return [Math.cos(b) * r, Math.sin(b) * r, -((1 - q) ** 2) * 1.5]; },
    size: ([u], i, t) => 0.4 + vortexU(u, t) * 0.8,
    fade: ([u], i, t) => ends(vortexU(u, t)),
    view: { rx: 0.5, ry: 0, spin: 0, cam: 3, scale: 0.6 },
  },
  river: {
    n: 90,
    base: n => lanes(n, 5),
    move: ([lane, u], i, t) => { const x = mod1(u + t * 0.018) * 3.2 - 1.6, o = (lane - 2) * 0.15; return [x + o * 0.4, Math.sin(x * 2.3) * 0.42 + Math.sin(x * 4.1 + 1) * 0.1 + o, Math.sin(x * 3 + t * 0.5 + lane) * 0.07]; },
    fade: ([, u], i, t) => ends(mod1(u + t * 0.018), 0.08),
    view: { rx: 0.6, ry: 0, spin: 0, cam: 3, scale: 0.6 },
  },
  rain: {
    n: 170,
    base: n => lanes(n, 17),
    move: ([col, u], i, t) => [(col / 16) * 2.7 - 1.35, mod1(u + rnd(col) + t * (0.018 + rnd(col, 1) * 0.02)) * 2 - 1, (rnd(col, 2) - 0.5) * 0.5],
    size: ([col]) => 0.8 + rnd(col, 2) * 0.3,
    fade: ([col, u], i, t) => ends(mod1(u + rnd(col) + t * (0.018 + rnd(col, 1) * 0.02)), 0.12),
    view: { rx: 0, ry: 0, spin: 0, cam: 3.2, scale: 0.42 },
  },
  streets: {
    n: 96,
    base: streets,
    move: ([road, u], i, t) => {
      const k = road >> 1, at = ((k + 0.5) / 6 - 0.5) * 2.1, go = mod1(u + (k % 2 ? 1 : -1) * t * 0.014 + k * 0.03) * 2.8 - 1.4;
      return road % 2 ? [at * 1.2, go, 0] : [go, at, 0.05];
    },
    fade: ([road, u], i, t) => ends(mod1(u + ((road >> 1) % 2 ? 1 : -1) * t * 0.014 + (road >> 1) * 0.03), 0.07),
    view: { rx: 0.75, ry: 0, spin: 0, cam: 3, scale: 0.55, dot: 0.72 },
  },
  galaxy: {
    n: 120,
    base: galaxy,
    move: ([x, y, z], i, t) => { const a = t * 0.07, c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c, z]; },
    size: ([x, y]) => 0.55 + Math.hypot(x, y) * 0.75,
    view: { rx: 0.85, ry: 0, spin: 0, cam: 3, scale: 0.64, dot: 1.15 },
  },
  aurora: {
    n: 100,
    base: aurora,
    move: ([x, h], i, t) => [x, (h - 0.5) * 1.15 + Math.sin(x * 2.2 + t * 0.35) * 0.22, Math.sin(x * 3.2 + t * 0.5) * 0.45 + h * 0.15],
    size: ([, h]) => 0.75 + h * 0.4,
    view: { rx: 0.18, ry: 0, spin: 0, cam: 3.1, scale: 0.46, dot: 1.05 },
  },
};

/** Where pattern `id` puts point i at time t, before turning. */
export function pointAt(id, base, i, t, n) {
  const def = PATTERN_DEFS[id];
  return def.move ? def.move(base[i], i, t, n) : base[i];
}

/**
 * Project one point to the screen. rot = { rx, ry }; w, h = screen size.
 * Returns { x, y, k, z, vis }: screen position, scale k (1 = base size), depth z (-1 far .. 1 near), vis 0..1.
 */
export function project([x, y, z], view, rot, w, h) {
  const cy = Math.cos(rot.ry), sy = Math.sin(rot.ry), cx = Math.cos(rot.rx), sx = Math.sin(rot.rx);
  if (!view.tunnel) {
    [x, z] = [x * cy - z * sy, x * sy + z * cy];
    [y, z] = [y * cx - z * sx, y * sx + z * cx];
  } else {
    [x, y] = [x * cy - y * sy, x * sy + y * cy]; // the tunnel rolls around its own axis
  }
  const R = Math.max(w, h) * view.scale;
  if (view.ortho) {
    const vis = view.front ? Math.max(0, Math.min(1, z * 6)) : 1;
    return { x: w / 2 + x * R, y: h / 2 + y * R, k: 0.2 + 0.8 * Math.max(0, z), z, vis };
  }
  const cam = view.cam ?? 3;
  const depth = cam - z;
  if (depth < 0.15) return { x: w / 2, y: h / 2, k: 0, z, vis: 0 };
  const k = cam / depth;
  const facing = view.front ? Math.max(0, Math.min(1, z * 4 + 0.4)) : 1;
  const fade = facing * (view.tunnel ? Math.min(1, (z + 2.4) / 1.2) * Math.min(1, (cam - 0.2 - z) / 0.6) : Math.min(1, 0.35 + (z + 1) * 0.4));
  return { x: w / 2 + x * R * k, y: h / 2 + y * R * k, k, z: Math.max(-1, Math.min(1, z)), vis: Math.max(0, Math.min(1, fade)) };
}

/** Size of each circle as a share of the base size: "even" is all alike, "mixed" is mostly small with a few large. */
export function sizeOf(i, mode) {
  const r = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
  return mode === 'mixed' ? 0.42 + 1.1 * r ** 4 + (r > 0.94 ? 0.4 : 0) : 1;
}

/** One pattern's ebb: it arrives close up and holds, eases out until its whole shape shows, stays, and comes back in. */
export const NEAR = 1.03, FAR = 0.5;
export function swayAt(sec, length, far = FAR) {
  const hold = Math.min(2.6, length * 0.2), out = length * 0.62, back = length * 1.25, s = sec % back, smooth = k => k * k * (3 - 2 * k);
  const k = s < hold ? 0 : s < out ? smooth((s - hold) / (out - hold)) : s < length ? 1 : 1 - smooth((s - length) / (back - length));
  return NEAR + (far - NEAR) * k;
}

/** Ease for blending one pattern into the next. */
export const ease = k => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
