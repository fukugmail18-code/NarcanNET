// The responder console's moving parts that need no page: the city's plan and how it goes up, the oxygen wave,
// the READY2RESPOND check-in, the route and the vital signs' limits. Everything here is demo data.

/** Repeatable 0..1 noise, so the city looks the same on every visit. */
export const noise = n => { const s = Math.sin(n * 91.7 + 1.3) * 43758.5453; return s - Math.floor(s); };

/** One building, in city units. They are all the same height, and neighbours almost touch, like Philly rowhomes. */
export const HOME = { width: 1.5, depth: 1.7, height: 3.3, gap: 0.05 };
export const STREET = 2.7;

/**
 * The city, centred on 0,0: blocks of 3 x 2 buildings with a street all round each one.
 * Returns { homes: [{ x, z, col, row, variant, beacon }], blocks: [{ x, z, w, d }], streets: [{ along, at, length }] }.
 */
export function cityPlan({ across = 7, down = 8 } = {}) {
  const PER = 3, w = PER * HOME.width + (PER - 1) * HOME.gap, d = 2 * HOME.depth + HOME.gap;
  const stepX = w + STREET, stepZ = d + STREET, homes = [], blocks = [], streets = [];
  for (let bz = 0; bz < down; bz++) for (let bx = 0; bx < across; bx++) {
    const x = (bx - (across - 1) / 2) * stepX, z = (bz - (down - 1) / 2) * stepZ;
    blocks.push({ x, z, w, d });
    // One relay beacon on most blocks, on a different roof each time.
    const n = bz * across + bx, lit = noise(n + 3) > 0.5 ? Math.floor(noise(n * 5 + 1) * PER * 2) : -1;
    for (let i = 0; i < PER * 2; i++) {
      const col = i % PER, row = Math.floor(i / PER);
      homes.push({
        x: x + (col - (PER - 1) / 2) * (HOME.width + HOME.gap), z: z + (row - 0.5) * (HOME.depth + HOME.gap),
        col: bx * PER + col, row: bz * 2 + row, variant: Math.floor(noise(n * 7 + i * 3) * 4), beacon: i === lit,
      });
    }
  }
  for (let i = 0; i <= across; i++) streets.push({ along: 'z', at: (i - across / 2) * stepX, length: down * stepZ });
  for (let j = 0; j <= down; j++) streets.push({ along: 'x', at: (j - down / 2) * stepZ, length: across * stepX });
  return { homes, blocks, streets };
}

/** How far up a building is (0..1) when `progress` (0..1) of the city is built: the middle first, then outward. */
export function riseAt({ x, z }, progress) {
  const start = 0.1 + 0.42 * Math.min(1, Math.hypot(x, z) / 18) + 0.14 * noise(x * 3.1 + z * 7.7);
  const t = Math.min(1, Math.max(0, (progress - start) / 0.34));
  return t * t * (3 - 2 * t);
}

/** How much of the city should be built for where the page is scrolled: none as it enters, all once it is mostly in view. */
export const buildTarget = (top, height, screen) => Math.min(1, Math.max(0, (screen - top) / (0.8 * Math.min(height, screen))));

/** The block that keeps its chimneys: the first four hide the wall controls, the next four the street lights'. */
export const HIDDEN_BLOCK = 33;

/**
 * The keys that raise and sink the houses: Windows+O and Windows+J, or Alt with the same letters where Windows keeps
 * the first pair for itself. Returns 'raise', 'sink' or null.
 */
export function liftKey({ code, metaKey, altKey, ctrlKey, shiftKey }) {
  if (ctrlKey || shiftKey || metaKey === altKey) return null;
  return code === 'KeyO' ? 'raise' : code === 'KeyJ' ? 'sink' : null;
}
/** How much of the city is built when the houses are sunk: none of the houses, but the streets stay lit. */
export const SUNK = 0.1;

// ---------------------------------------------------------------- traffic
/**
 * A drive round a rectangle { x0, x1, z0, z1 } with corners of radius `r`, `t` of the way (0..1, repeating), turning
 * right at each corner, or left with `back`. Returns { x, z, angle }: heading (cos angle, sin angle) in x and z.
 */
export function lapAt({ x0, x1, z0, z1 }, r, t, back = false) {
  const w = x1 - x0 - 2 * r, d = z1 - z0 - 2 * r, bend = Math.PI * r / 2, length = 2 * (w + d) + 4 * bend;
  const sides = [[x0 + r, z0, w], [x1, z0 + r, d], [x1 - r, z1, w], [x0, z1 - r, d]];
  const turn = ((t % 1) + 1) % 1;
  let left = (back ? 1 - turn : turn) * length;
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2, [x, z, side] = sides[i], flip = back ? Math.PI : 0;
    if (left <= side) return { x: x + Math.cos(a) * left, z: z + Math.sin(a) * left, angle: a + flip };
    left -= side;
    if (left <= bend || i === 3) {
      const b = Math.min(left, bend) / r, cx = x + Math.cos(a) * side - Math.sin(a) * r, cz = z + Math.sin(a) * side + Math.cos(a) * r;
      return { x: cx + Math.sin(a + b) * r, z: cz - Math.cos(a + b) * r, angle: a + b + flip };
    }
    left -= bend;
  }
}

/** Everyone takes the same time for a lap, so cars that miss each other once always do. */
export const LAP_SECONDS = 56, LANE = 0.55;
/** Each car's streets (from and to, by number), where it starts on its lap, and which way round it goes. */
export const CARS = [
  { kind: 'police', x: [2, 4], z: [3, 5], from: 0, back: false },
  { kind: 'police', x: [3, 5], z: [4, 6], from: 0.2, back: true },
  { kind: 'police', x: [3, 5], z: [2, 4], from: 0.4, back: false },
  { kind: 'hooptie', paint: '#6B1FB0', rim: '#E9EDF2', x: [3, 5], z: [3, 5], from: 0.6, back: false },
  { kind: 'hooptie', paint: '#0B8F3A', rim: '#FFC94A', x: [2, 4], z: [4, 6], from: 0.8, back: true },
  { kind: 'hooptie', paint: '#E0A400', rim: '#E9EDF2', x: [2, 4], z: [2, 4], from: 0.68, back: true },
  { kind: 'hooptie', paint: '#0E6FD6', rim: '#FFC94A', x: [4, 6], z: [3, 5], from: 0.6, back: true },
  { kind: 'hooptie', paint: '#C4122F', rim: '#E9EDF2', x: [1, 3], z: [4, 6], from: 0.68, back: false },
];
/** Where a car is: on the right-hand side of the streets round its lap. */
export function carAt({ streets }, car, seconds) {
  const xs = streets.filter(s => s.along === 'z').map(s => s.at), zs = streets.filter(s => s.along === 'x').map(s => s.at);
  const lane = car.back ? -LANE : LANE;
  const lap = { x0: xs[car.x[0]] + lane, x1: xs[car.x[1]] - lane, z0: zs[car.z[0]] + lane, z1: zs[car.z[1]] - lane };
  return lapAt(lap, car.back ? 1.2 : 0.5, car.from + seconds / LAP_SECONDS, car.back);
}

/** People on the pavements of the middle blocks: some walk round their block, some stand bent over and sway. */
export function people({ blocks }) {
  const out = [];
  blocks.forEach((b, n) => {
    if (Math.hypot(b.x, b.z) > 15) return;
    const standing = noise(n * 3 + 2) > 0.68, count = standing ? 2 : 3;
    for (let i = 0; i < count; i++) out.push({ block: b, standing, from: (i + 0.15 + 0.5 * noise(n * 11 + i)) / count, back: noise(n + 5) > 0.5, stoop: standing ? 0.75 + 0.35 * noise(n + i * 7) : 0.12 + 0.3 * noise(n * 5 + i), shade: noise(n * 13 + i * 29) });
  });
  return out;
}
export function personAt({ block: b, from, back, standing }, seconds) {
  const out = 0.14, lap = { x0: b.x - b.w / 2 - out, x1: b.x + b.w / 2 + out, z0: b.z - b.d / 2 - out, z1: b.z + b.d / 2 + out };
  return lapAt(lap, 0.1, from + (standing ? 0 : seconds / 75), back);
}

/** One oxygen (pleth) pulse at phase 0..1: a quick rise, a slow fall and a small second bump. */
export function pleth(phase) {
  const p = ((phase % 1) + 1) % 1;
  return Math.exp(-(((p - 0.18) / 0.11) ** 2)) + 0.32 * Math.exp(-(((p - 0.5) / 0.09) ** 2));
}

/** Points of the oxygen wave across `width`, moving left with time, one pulse per heartbeat. */
export function plethPoints({ width, height, seconds, bpm = 72, pulseWidth = 140 }) {
  const shift = (seconds * bpm) / 60, points = [];
  for (let x = 0; x <= width; x += 3) {
    const v = pleth(x / pulseWidth + shift);
    points.push([x, height * 0.85 - v * height * 0.65]);
  }
  return points;
}

/** Normal, Low or High: never shown by colour alone. */
export function vitalState(kind, value) {
  if (!Number.isFinite(value)) return 'No reading';
  if (kind === 'bpm') return value < 50 ? 'Low' : value > 120 ? 'High' : 'Normal';
  // Healthy oxygen reads 95 to 100. Below 90 is hypoxemia: the blood is not carrying enough oxygen.
  return value < 90 ? 'Hypoxemia' : value < 95 ? 'Low' : 'Normal';
}

/**
 * READY2RESPOND check-in. States: idle (on call), alerted (overdose reported), scanning (thumb held),
 * verified (Narcan confirmed). Events: alert, press, release (let go too soon), held (a full second), fallback, reset.
 */
const MOVES = {
  idle: { alert: 'alerted' },
  alerted: { press: 'scanning', fallback: 'verified' },
  scanning: { release: 'alerted', held: 'verified' },
  verified: {},
};
export function nextReady(state, event) {
  if (event === 'reset') return 'idle';
  return MOVES[state]?.[event] ?? state;
}

/** The demo route: map points (viewBox 320 x 200) and the turn for each leg. Streets are a South Philly-style grid. */
export const ROUTE = {
  points: [[34, 168], [134, 168], [134, 92], [262, 92]],
  steps: [
    { text: 'Head east on Tasker St', miles: 0.3 },
    { text: 'Turn left onto S 9th St', miles: 0.25 },
    { text: 'Turn right onto Wharton St', miles: 0.35 },
  ],
  arrive: 'Arrive: Wharton St & S 7th St',
  seconds: 240,
};

/** Length of each leg of a path of points. */
export const legs = points => points.slice(1).map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));

/** Where along the route `progress` (0..1) is: { at: [x, y], step (index of the leg), angle (degrees) }. */
export function along(points, progress) {
  const lengths = legs(points), total = lengths.reduce((a, b) => a + b, 0);
  let left = Math.min(1, Math.max(0, progress)) * total;
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i] || i === lengths.length - 1) {
      const t = lengths[i] ? Math.min(1, left / lengths[i]) : 0, [x1, y1] = points[i], [x2, y2] = points[i + 1];
      return { at: [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t], step: i, angle: (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI };
    }
    left -= lengths[i];
  }
  return { at: points[0], step: 0, angle: 0 };
}

/** "4 min · 0.9 mi", "Under 1 min · 0.1 mi", or "Arrived". */
export function formatEta(seconds, miles) {
  if (seconds <= 0) return 'Arrived';
  const time = seconds < 60 ? 'Under 1 min' : `${Math.ceil(seconds / 60)} min`;
  return `${time} · ${miles.toFixed(1)} mi`;
}

/** Miles left from step `step` with `t` (0..1) of that leg done. */
export function milesLeft(steps, step, t) {
  return steps.slice(step).reduce((sum, s, i) => sum + (i === 0 ? s.miles * (1 - t) : s.miles), 0);
}

/** Canned replies for the demo assistant: the first rule whose words appear wins. */
export const REPLIES = [
  [/narcan|naloxone|spray|dose/i, 'Call 911 first. Lay them on their back, tilt the head, and spray one dose into one nostril. No response in 2 to 3 minutes? Give a second dose in the other nostril with a new device.'],
  [/breath|breathing|rescue/i, 'If they are not breathing, call 911 and give Narcan. Then give rescue breaths if you are trained. Stay with them.'],
  [/side|recovery|position/i, 'Once they are breathing, roll them onto their side, top knee bent, so they cannot choke. Stay until help arrives.'],
  [/where|route|direction|eta|far/i, 'Your route is in the panel beside this one. Follow the next turn at the top.'],
];
export const FALLBACK_REPLY = 'This is a demo: when ANON is live it will answer here. In an emergency, call 911.';
export const replyTo = text => REPLIES.find(([words]) => words.test(text))?.[1] ?? FALLBACK_REPLY;
