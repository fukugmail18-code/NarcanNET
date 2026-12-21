// The ANON map's triangle: three globes bounce round inside a triangle that stands over the Pacific, and each time
// one hits a wall it rings a bell for a second and leaves a line. Three small copies of the globes, a quarter of
// their size, make the same moves inside North America, where their lines lay the track of the network: a frame of
// lines over the continent that builds up bounce by bounce, holds, then fades and starts again.
// The nubs on the triangle's left side jump to the other parts of the site. The tinted tip of the triangle opens the
// Planets panel (colours, pictures, sizes, everything). The globes can be dragged and thrown, spun, and grown or
// shrunk with the wheel over them; a double click changes a globe's colours.
// With motion off the globes stand still in the triangle and no bells ring.
import { landAt, readMask } from './mask.js';
import { createPanel } from './planet-panel.js';
import { NAMES, PAIRS, pairOf, startPlanets } from './planets.js';

const RAD = Math.PI / 180;
// The triangle over North America that the small globes bounce in: its tip in the far north, then the Pacific coast,
// then off Florida, so their lines cover Canada, the States and Mexico's north.
const NA = [[-97, 72], [-128, 30], [-70, 24]];
// The parts of the site the nubs go to, top to bottom.
export const STOPS = [
  ['story', 'Our story'], ['count', 'The Count'], ['why', 'Why I started NarcanNet'], ['what', 'What it is'],
  ['how', 'How it works'], ['console', 'Ready2Respond'], ['help', 'Help us launch'], ['nurse', 'Become a N.U.R.S.E.'],
];
// One note for each globe, a calm open chord (G, D, G an octave up), each wall a step of the same chord.
const NOTES = [[196, 293.66, 392], [246.94, 329.63, 440], [293.66, 392, 587.33]];
// A singing bowl's overtones: not whole multiples, which is what makes it sound like metal rather than a string.
const BOWL = [[1, 1], [2.02, 0.28], [2.76, 0.42], [4.07, 0.14], [5.4, 0.08]];
// The triangle fills with light as the globes cross it, a rainbow from magenta at the tip to gold at the base,
// and counts how much of it is lit. Full, it holds a moment, then goes dark and starts again.
const CELL = 4, BRUSH = 5;
const KEEP = 48; // lines each small globe lays before the frame is finished

const cl = v => Math.min(1, Math.max(0, v));
const tint = (hex, a) => `rgb(${parseInt(hex.slice(1, 3), 16)} ${parseInt(hex.slice(3, 5), 16)} ${parseInt(hex.slice(5, 7), 16)} / ${a})`;

/** The walls of a convex shape (the triangle, or the rectangle it opens into), each with its inward normal. */
export function walls(points) {
  const mid = [points.reduce((s, p) => s + p[0], 0) / points.length, points.reduce((s, p) => s + p[1], 0) / points.length];
  return points.map((p, n) => [p, points[(n + 1) % points.length]]).map(([p, q]) => {
    let n = [q[1] - p[1], p[0] - q[0]];
    const len = Math.hypot(...n); n = [n[0] / len, n[1] / len];
    if ((mid[0] - p[0]) * n[0] + (mid[1] - p[1]) * n[1] < 0) n = [-n[0], -n[1]];
    return { p, q, n };
  });
}

/**
 * Move a ball { x, y, vx, vy, r } on by `dt` inside the walls. Returns the walls it hit, as
 * [{ wall, x, y }] with the point on the wall where it touched.
 */
export function bounce(ball, sides, dt) {
  ball.x += ball.vx * dt; ball.y += ball.vy * dt;
  const hits = [];
  sides.forEach((side, wall) => {
    const d = (ball.x - side.p[0]) * side.n[0] + (ball.y - side.p[1]) * side.n[1];
    const towards = ball.vx * side.n[0] + ball.vy * side.n[1];
    if (d < ball.r && towards < 0) {
      ball.vx -= 2 * towards * side.n[0]; ball.vy -= 2 * towards * side.n[1];
      ball.x += (ball.r - d) * side.n[0]; ball.y += (ball.r - d) * side.n[1];
      hits.push({ wall, x: ball.x - side.n[0] * ball.r, y: ball.y - side.n[1] * ball.r });
    }
  });
  return hits;
}

/** Barycentric weights of point p in triangle [a, b, c]. */
export function weights(p, [a, b, c]) {
  const det = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
  const u = ((b[1] - c[1]) * (p[0] - c[0]) + (c[0] - b[0]) * (p[1] - c[1])) / det;
  const v = ((c[1] - a[1]) * (p[0] - c[0]) + (a[0] - c[0]) * (p[1] - c[1])) / det;
  return [u, v, 1 - u - v];
}
const blend = (w, [a, b, c]) => [w[0] * a[0] + w[1] * b[0] + w[2] * c[0], w[0] * a[1] + w[1] * b[1] + w[2] * c[1]];

/** A bell, struck once: about a second of sound. */
// The notes of the light-filling clip: short, clear pings, high up, climbing as the shape fills.
// A pentatonic scale over three octaves from C5, so any notes that land together still sound right.
const PING = [523.25, 587.33, 659.25, 783.99, 880].flatMap(f => [f, f * 2, f * 4]).sort((a, b) => a - b);
/** A ping, as in the clip: a pure tone with a little sparkle an octave up, gone in under half a second. */
function ping(audio, out, freq, loud) {
  const now = audio.currentTime;
  for (const [k, amp, length] of [[1, 1, 0.45], [2, 0.18, 0.2], [3.01, 0.06, 0.12]]) {
    const osc = audio.createOscillator(), gain = audio.createGain();
    osc.type = 'sine'; osc.frequency.value = freq * k;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.11 * loud * amp, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
    osc.connect(gain).connect(out);
    osc.start(now); osc.stop(now + length + 0.05);
  }
}
/** A bell, struck once (the first sound the triangle had; kept for later). */
function strike(audio, out, freq, loud) {
  const now = audio.currentTime;
  for (const [k, amp] of BOWL) {
    const osc = audio.createOscillator(), gain = audio.createGain();
    osc.type = 'sine'; osc.frequency.value = freq * k;
    const top = 0.16 * loud * amp, length = 1.05 / Math.sqrt(k);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(top, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
    osc.connect(gain).connect(out);
    osc.start(now); osc.stop(now + length + 0.05);
  }
}

/** `box` is the map; `world` its data; `fit()` gives the world map's projection (liquid.js), or null before it has one. */
/**
 * The shape the globes are in. At 0 it is the triangle [tip, bottom left, bottom right]; as `open` goes to 1 the
 * right wall is pushed straight up from the bottom right corner, until the shape is the tip's height all along:
 * a rectangle whose left side still leans like the triangle's.
 */
export function opened(tri, open) {
  if (open <= 0) return tri;
  const [a, b, c] = tri;
  return [a, b, c, [c[0], c[1] - open * (c[1] - a[1])]];
}

/** `box` is the map; `world` its data; `fit()` gives the world map's projection (liquid.js), or null before it has one;
 * `paint()` gives the world map's paint (liquid.js), for the rings of light and North America's colour. */
export function startTriangle(box, world, { quiet, fit, paint = () => null }) {
  const canvas = document.createElement('canvas');
  canvas.className = 'anon-tri';
  canvas.setAttribute('aria-hidden', 'true');
  // North America's lines and small globes have a canvas of their own, so they zoom in with the map while the
  // triangle tips over in front of it.
  const naCanvas = document.createElement('canvas');
  naCanvas.className = 'anon-na';
  naCanvas.setAttribute('aria-hidden', 'true');
  const tilt = document.createElement('div');
  tilt.className = 'tri-tilt';
  const layer = document.createElement('div');
  layer.className = 'tri-layer';
  layer.innerHTML = `
    <nav class="tri-nubs" aria-label="Go to">${STOPS.map(([id, name]) => `<a class="tri-nub" href="#${id}"><span>${name}</span></a>`).join('')}
      <button type="button" class="tri-nub tri-nub-edit"><span>Edit ANON letters</span></button></nav>
    <button type="button" class="tri-tip" aria-label="Planets: change the globes" aria-expanded="false"></button>
    <button type="button" class="tri-bells" aria-pressed="true" aria-label="Bells">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a5 5 0 0 0-5 5v4l-2 3h14l-2-3V8a5 5 0 0 0-5-5z"/><path d="M10 18a2 2 0 0 0 4 0"/></svg></button>`;
  const nubs = [...layer.querySelectorAll('.tri-nub')], edit = layer.querySelector('.tri-nub-edit'), tip = layer.querySelector('.tri-tip'), bells = layer.querySelector('.tri-bells');
  box.append(naCanvas, tilt, layer);
  tilt.append(canvas, layer.querySelector('.tri-nubs'), tip);

  // The land, as dots for the globes' own continents.
  const mask = readMask(world.mask), dots = [];
  for (let r = 0; r < mask.height; r += 4) for (let c = 0; c < mask.width; c += 4)
    if (landAt(mask, c, r)) dots.push([(mask.west + (c + 0.5) * mask.cell) * RAD, (mask.north - (r + 0.5) * mask.cell) * RAD]);
  let panel = null;
  const planets = startPlanets(dots, { onChange: () => panel?.refresh() });
  panel = createPanel(layer, planets);
  const panelButton = layer.querySelector('.planet-button'), panelBox = layer.querySelector('.planet-panel');
  tip.addEventListener('click', () => { panelButton.click(); tip.setAttribute('aria-expanded', String(!panelBox.hidden)); });
  new MutationObserver(() => tip.setAttribute('aria-expanded', String(!panelBox.hidden))).observe(panelBox, { attributes: true, attributeFilter: ['hidden'] });

  // The last notch, under the others, opens the letters' editor (its own button is hidden off the map's corner).
  edit.addEventListener('click', () => document.querySelector('#network .ae-open')?.click());
  // ---- Sound: bells, once the visitor has touched the page (browsers allow no sound before).
  let audio = null, out = null, ringing = true;
  const wake = () => {
    if (audio || quiet.matches) return;
    try {
      audio = new AudioContext();
      out = audio.createGain(); out.gain.value = 0.5;
      // A little room round the bells.
      const echo = audio.createDelay(), back = audio.createGain();
      echo.delayTime.value = 0.18; back.gain.value = 0.22;
      out.connect(audio.destination); out.connect(echo); echo.connect(back); back.connect(echo); back.connect(audio.destination);
    } catch { audio = null; }
  };
  for (const type of ['pointerdown', 'keydown']) window.addEventListener(type, wake, { once: false, passive: true });
  bells.addEventListener('click', () => { ringing = !ringing; bells.setAttribute('aria-pressed', String(ringing)); wake(); });

  // ---- The globes, in the triangle's own frame: x and y in pixels, before the triangle's sway is applied.
  const GS = [0, 1, 2].map(i => ({ x: 0, y: 0, vx: 0, vy: 0, r: 10, scale: 1, rot: i * 2, spin: 0, orbit: 0, name: 0, slow: 0, alpha: 1, rang: 0, path: [], small: [], drag: null }));
  // What the globes are doing: 'bounce' in the triangle; at three quarters lit they 'gather' in a row along the bottom,
  // then 'rise' together and push the right wall up into a rectangle; then 'bounce' again in it, and North America
  // turns orange. Once that is lit right up, everything goes back to the triangle and starts again.
  let phase = 'bounce', phaseAt = 0, open = 0, shape = null, takeover = 0, takeoverAim = 0, south = 0, southAim = 0;
  // Where the small globes lay their lines once the triangle has opened: North America first, then South America.
  let region = 'north';
  // Once the rectangle is up it tips forward until it leans back at about 18 degrees off flat, and the view moves
  // in a little closer to North America.
  let fall = 0, fallAim = 0, fallSpeed = 0;
  const FALL_DEG = 72, ZOOM = 0.28;
  let width = 1, height = 1, ratio = 1, tri = null, sides = null, centre = [0, 0], angle = 0, placed = false, running = false, last = 0, done = 0;
  const lit = document.createElement('canvas');
  let grid = null, inside = 0, marked = 0, cols = 0, bright = 0;
  /** Clear the light, and work out which cells of the grid are inside the triangle. */
  function darken(keep = false) {
    const before = keep ? grid : null;
    if (!keep) { lit.width = width; lit.height = height; }
    cols = Math.ceil(width / CELL);
    grid = new Uint8Array(cols * Math.ceil(height / CELL));
    inside = 0; marked = 0; bright = 0;
    const tipH = (tri[1][1] - tri[0][1]) * 0.17;
    for (let n = 0; n < grid.length; n++) {
      const x = (n % cols + 0.5) * CELL, y = (Math.floor(n / cols) + 0.5) * CELL;
      // The tinted tip is the Planets door and the globes seldom reach it, so it does not count.
      const tip = open < 1 ? y < tri[0][1] + tipH : Math.hypot(x - tri[0][0], y - tri[0][1]) < tipH;
      if (!tip && sides.every(side => (x - side.p[0]) * side.n[0] + (y - side.p[1]) * side.n[1] > 0)) {
        grid[n] = before?.[n] === 2 ? 2 : 1; inside++; if (grid[n] === 2) marked++;
      }
    }
  }
  const hue = y => 300 - cl((y - tri[0][1]) / (tri[1][1] - tri[0][1])) * 245;
  // The light is kept as a white mask and coloured as it is drawn, so a change of colours in the Planets panel
  // shows at once: a rainbow from the tip down, or the two colours chosen there.
  const tinted = document.createElement('canvas');
  function colouredLight() {
    if (tinted.width !== lit.width || tinted.height !== lit.height) { tinted.width = lit.width; tinted.height = lit.height; }
    const tg = tinted.getContext('2d'), fill = planets.look.triFill;
    tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, tinted.width, tinted.height); tg.drawImage(lit, 0, 0);
    tg.globalCompositeOperation = 'source-in';
    const grad = tg.createLinearGradient(0, tri[0][1], 0, tri[1][1]);
    if (fill.mode === 'pair') { grad.addColorStop(0, fill.top); grad.addColorStop(1, fill.bottom); }
    else for (let k = 0; k <= 6; k++) grad.addColorStop(k / 6, `hsl(${hue(tri[0][1] + (k / 6) * (tri[1][1] - tri[0][1]))} 100% 55%)`);
    tg.fillStyle = grad; tg.fillRect(0, 0, tinted.width, tinted.height);
    return tinted;
  }
  /** Light the strip a globe crossed, from one wall to the next. */
  function light([x0, y0], [x1, y1]) {
    if (!grid) return;
    const brush = marked / inside > 0.93 ? BRUSH * 2.4 : BRUSH;
    const lg = lit.getContext('2d');
    lg.strokeStyle = '#FFFFFF'; lg.lineWidth = brush * 2; lg.lineCap = 'round';
    lg.beginPath(); lg.moveTo(x0, y0); lg.lineTo(x1, y1); lg.stroke();
    const dx = x1 - x0, dy = y1 - y0, len2 = dx * dx + dy * dy || 1;
    const c0 = Math.max(0, Math.floor((Math.min(x0, x1) - brush) / CELL)), c1 = Math.min(cols - 1, Math.floor((Math.max(x0, x1) + brush) / CELL));
    const r0 = Math.max(0, Math.floor((Math.min(y0, y1) - brush) / CELL)), r1 = Math.floor((Math.max(y0, y1) + brush) / CELL);
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
      const n = r * cols + c;
      if (grid[n] !== 1) continue;
      const px = (c + 0.5) * CELL, py = (r + 0.5) * CELL, t = cl(((px - x0) * dx + (py - y0) * dy) / len2);
      if (Math.hypot(px - x0 - t * dx, py - y0 - t * dy) <= brush) { grid[n] = 2; marked++; }
    }
  }

  function layout() {
    const b = box.getBoundingClientRect();
    ratio = Math.min(2, devicePixelRatio || 1);
    width = Math.max(1, Math.round(b.width)); height = Math.max(1, Math.round(b.height));
    for (const c of [canvas, naCanvas]) { c.width = Math.round(width * ratio); c.height = Math.round(height * ratio); }
    // Over the Pacific: tall, its tip leaning over its left side, as drawn.
    const tall = height * (width < 700 ? 0.5 : 0.74), base = Math.min(tall * 0.72, width * (width < 700 ? 0.34 : 0.2));
    const x0 = width * (width < 700 ? 0.03 : 0.025), bottom = height * 0.96;
    tri = [[x0 + base * 0.24, bottom - tall], [x0, bottom], [x0 + base, bottom]];
    shape = opened(tri, open); sides = walls(shape);
    centre = [(tri[0][0] + tri[1][0] + tri[2][0]) / 3, (tri[0][1] + tri[1][1] + tri[2][1]) / 3];
    const r = base * 0.105;
    GS.forEach((G, i) => {
      G.r = r * G.scale * planets.look.size ** 0.5;
      if (!placed) {
        // Start stacked as in the drawing: high, middle, low.
        const w = [[0.62, 0.2, 0.18], [0.3, 0.2, 0.5], [0.12, 0.66, 0.22]][i];
        [G.x, G.y] = blend(w, tri);
        const a = [0.9, 2.4, 4.1][i], speed = base * 0.55;
        G.vx = Math.cos(a) * speed; G.vy = Math.sin(a) * speed;
      }
      G.speed = base * 0.55;
    });
    placed = true;
    if (lit.width !== width || lit.height !== height || !grid) { if (open) back(); darken(); }
    // The nubs along the left side, and the tip.
    place();
  }
  const turned = ([x, y]) => {
    const c = Math.cos(angle), s = Math.sin(angle), dx = x - centre[0], dy = y - centre[1];
    return [centre[0] + dx * c - dy * s, centre[1] + dx * s + dy * c];
  };
  function place() {
    // The editor only exists while editing the site, so its notch shows only then.
    edit.hidden = !document.querySelector('#network .ae-open');
    const [a, b] = [tri[0], tri[1]];
    nubs.forEach((nub, i) => {
      const k = 0.2 + (i / (nubs.length - 1)) * 0.7, [x, y] = turned([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
      nub.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${angle.toFixed(3)}rad)`;
    });
    const [tx, ty] = turned([tri[0][0], tri[0][1] + (tri[1][1] - tri[0][1]) * 0.09]);
    tip.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)`;
    const [bx, by] = turned([tri[2][0], tri[2][1]]);
    bells.style.transform = `translate(${(bx + 10).toFixed(1)}px, ${(by - 40).toFixed(1)}px)`;
  }

  // The small globes' triangle over North America, on screen; and once the triangle has opened into a rectangle,
  // all of North America from the tip of Mexico to the far north, without reaching over to Europe or Africa.
  const naTri = () => { const f = fit(); return f ? NA.map(([lo, la]) => f.project(lo, la)) : null; };
  const BOXES = { north: [[-166, 72], [-56, 16]], south: [[-80, 9], [-37, -50]] };
  const naBox = () => { const f = fit(); return f ? BOXES[region].map(([lo, la]) => f.project(lo, la)) : null; };
  /** Whether a point on screen is over land: the small globes only lay their lines on land, never out at sea. */
  function onLand([x, y]) {
    const f = fit();
    if (!f) return false;
    const [[west], [, north]] = world.mask.bounds, lon = west + (x - f.rect[0]) / f.scale, lat = north - (y - f.rect[1]) / f.scale;
    return landAt(mask, Math.floor((lon - mask.west) / mask.cell), Math.floor((mask.north - lat) / mask.cell));
  }
  /** Where a point in the globes' shape falls in North America. */
  function toNA([x, y], na) {
    const inTri = blend(weights([x, y], tri), na);
    if (!open) return inTri;
    const [[l, t], [r, b]] = naBox(), xs = shape.map(p => p[0]), ys = shape.map(p => p[1]);
    const u = cl((x - Math.min(...xs)) / (Math.max(...xs) - Math.min(...xs))), v = cl((y - Math.min(...ys)) / (Math.max(...ys) - Math.min(...ys)));
    const inBox = [l + u * (r - l), t + v * (b - t)];
    return [inTri[0] + (inBox[0] - inTri[0]) * open, inTri[1] + (inBox[1] - inTri[1]) * open];
  }
  /** The left wall's x at height y. */
  const leftAt = y => tri[0][0] + (tri[1][0] - tri[0][0]) * (y - tri[0][1]) / (tri[1][1] - tri[0][1]);
  /** Back to the triangle: the globes start over where they began. */
  function back() {
    phase = 'bounce'; open = 0; takeoverAim = 0; southAim = 0; region = 'north'; fallAim = 0;
    shape = tri; sides = walls(shape);
    GS.forEach((G, i) => {
      [G.x, G.y] = blend([[0.62, 0.2, 0.18], [0.3, 0.2, 0.5], [0.12, 0.66, 0.22]][i], tri);
      const a = [0.9, 2.4, 4.1][i]; G.vx = Math.cos(a) * G.speed; G.vy = Math.sin(a) * G.speed; G.path.length = 0;
    });
  }

  function ring(i, wall) {
    if (!audio || !ringing || quiet.matches || document.hidden) return;
    if (audio.state === 'suspended') audio.resume();
    // Higher the more of the triangle is lit; each globe and each wall a step apart.
    const share = inside ? marked / inside : 0, n = Math.floor(share * 9) + i * 2 + wall;
    ping(audio, out, PING[Math.min(PING.length - 1, n)], 1);
  }

  function step(dt, now) {
    angle = quiet.matches ? 0 : Math.sin(now / 1000 * 0.22) * 0.1;
    const na = naTri();
    // The rings of light on the land, and North America's colour, as chosen in the Planets panel.
    const map = paint();
    takeover += (takeoverAim - takeover) * Math.min(1, dt * (takeoverAim ? 0.35 : 1.2));
    south += (southAim - south) * Math.min(1, dt * (southAim ? 0.35 : 1.2));
    if (map) { Object.assign(map.rings, planets.look.landRings); map.orange.color = planets.look.takeover; map.orange.amount = takeover; map.orange.south = south; }
    if (phase === 'gather' || phase === 'rise') { gather(dt, now, na); return; }
    GS.forEach((G, i) => {
      // Spin settles back to the chosen speed.
      const turn = planets.turn, fast = Math.abs(G.spin), way = Math.sign(G.spin) || (i === 1 ? -1 : 1);
      G.spin = fast > turn ? way * Math.max(turn, fast * Math.exp(-dt * 0.9)) : way * Math.min(turn, fast + dt * 0.8);
      G.rot += G.spin * dt; G.orbit += 0.4 * dt; G.name += 0.3 * dt; G.slow += 0.2 * dt;
      if (G.drag) return;
      // Thrown faster or slower, it eases back to its own pace.
      const v = Math.hypot(G.vx, G.vy) || 1, want = G.speed * (0.85 + i * 0.15);
      const k = 1 + (want / v - 1) * Math.min(1, dt * 0.8);
      G.vx *= k; G.vy *= k;
      for (const hit of bounce(G, sides, dt)) {
        if (G.path.length && !bright) light(G.path.at(-1), [hit.x, hit.y]);
        G.path.push([hit.x, hit.y]);
        if (G.path.length > 24) G.path.shift();
        if (now - G.rang > 90) { ring(i, hit.wall); G.rang = now; }
        if (na) {
          const p = toNA([hit.x, hit.y], na);
          if (!open || onLand(p)) { G.small.push(p); if (G.small.length > KEEP) G.small.shift(); }
        }
      }
    });
    // Globes push each other apart.
    for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) {
      const A = GS[a], B = GS[b], dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy), min = A.r + B.r;
      if (d > 0 && d < min) {
        const nx = dx / d, ny = dy / d, push = (min - d) / 2;
        if (!A.drag) { A.x -= nx * push; A.y -= ny * push; }
        if (!B.drag) { B.x += nx * push; B.y += ny * push; }
        const rel = (B.vx - A.vx) * nx + (B.vy - A.vy) * ny;
        if (rel < 0) { A.vx += rel * nx; A.vy += rel * ny; B.vx -= rel * nx; B.vy -= rel * ny; }
      }
    }
    // Three quarters lit, the globes gather to push the triangle open. Lit right up after that: hold it, then go
    // dark and start again from the triangle.
    if (!open && inside && marked / inside >= 0.65) { phase = 'gather'; phaseAt = now; GS.forEach(G => { G.from = [G.x, G.y]; }); }
    // North America done, the small globes drop down to South America, and the orange follows them.
    if (open === 1 && region === 'north' && inside && marked / inside >= 0.85) { region = 'south'; southAim = 1; GS.forEach(G => { G.small.length = 0; }); }
    if (open && !bright && inside && marked / inside >= 0.99) bright = now;
    if (bright && now - bright > 5000) { back(); darken(); }
    // When the small globes have laid every line, the frame holds for a while, then fades and they start again.
    const laid = GS.every(G => G.small.length >= KEEP);
    if (laid && !done) done = now;
    if (done && now - done > 9000) { GS.forEach(G => { G.small.length = 0; }); done = 0; }
  }

  /** The globes in a row along the bottom, then rising together, pushing the right wall up. */
  function gather(dt, now, na) {
    GS.forEach(G => { G.rot += G.spin * dt; G.orbit += 0.4 * dt; G.name += 0.3 * dt; G.slow += 0.2 * dt; G.drag = null; });
    const r = Math.max(...GS.map(G => G.r)), bottom = tri[1][1] - r - 6, top = tri[0][1] + r + 4;
    let y = bottom;
    if (phase === 'gather') {
      const k = cl((now - phaseAt) / 1300), ease = k * k * (3 - 2 * k);
      const row = spots(bottom, r);
      GS.forEach((G, i) => { G.x = G.from[0] + (row[i][0] - G.from[0]) * ease; G.y = G.from[1] + (row[i][1] - G.from[1]) * ease; });
      if (k >= 1) { phase = 'rise'; phaseAt = now; takeoverAim = 1; }
      return;
    }
    // Rising: slowly at first, the row pushing the wall up ahead of it.
    const k = cl((now - phaseAt) / 4200), ease = k * k * (3 - 2 * k);
    y = bottom + (top - bottom) * ease;
    spots(y, r).forEach(([x, yy], i) => { GS[i].x = x; GS[i].y = yy; });
    open = cl((tri[2][1] - (y - r)) / (tri[2][1] - tri[0][1]));
    if (k >= 1) open = 1;
    shape = opened(tri, open); sides = walls(shape);
    if (k >= 1) {
      phase = 'bounce';
      darken(true);
      fallAim = 1;
      GS.forEach((G, i) => { const a = [-1.1, -2, -0.5][i]; G.vx = Math.cos(a) * G.speed; G.vy = Math.sin(a) * G.speed; G.path = [[G.x, G.y]]; });
    }
    if (na && Math.random() < dt * 6) GS.forEach(G => { const p = toNA([G.x, G.y], na); if (onLand(p)) { G.small.push(p); if (G.small.length > KEEP) G.small.shift(); } });
  }
  /** Three places in a row at height y, from the left wall to the right one. */
  function spots(y, r) {
    const left = leftAt(y) + r + 4, right = tri[2][0] - r;
    return GS.map((G, i) => [left + (right - left) * (i / 2), y]);
  }

  function draw(now) {
    const g = canvas.getContext('2d');
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    g.clearRect(0, 0, width, height);
    if (!tri) return;
    const fade = done ? cl(1 - (now - done - 7000) / 2000) : 1;

    const gn = naCanvas.getContext('2d');
    gn.setTransform(ratio, 0, 0, ratio, 0, 0);
    gn.clearRect(0, 0, width, height);
    // ---- North America: the small globes' lines, the frame of the network, over the land.
    const na = naTri();
    if (na) {
      gn.lineCap = 'round'; gn.lineJoin = 'round';
      GS.forEach((G, i) => {
        const pair = pairOf(planets.look.planets[i].pair), colour = pair.clear ? '#9FE8FF' : pair.a;
        if (G.small.length > 1) {
          gn.strokeStyle = tint(colour, 0.38 * fade); gn.lineWidth = 0.9; gn.shadowColor = tint(colour, 0.7); gn.shadowBlur = 5;
          gn.beginPath(); G.small.forEach(([x, y], n) => (n ? gn.lineTo(x, y) : gn.moveTo(x, y))); gn.stroke();
          gn.shadowBlur = 0;
          gn.fillStyle = tint('#FFFFFF', 0.85 * fade);
          for (const [x, y] of G.small) { gn.beginPath(); gn.arc(x, y, 1.3, 0, 7); gn.fill(); }
        }
        // The small globe itself, where the big one is, mapped into North America, a quarter of its size.
        const [x, y] = toNA([G.x, G.y], na);
        if (G.small.length) { gn.strokeStyle = tint(colour, 0.5); gn.lineWidth = 1; gn.beginPath(); gn.moveTo(...G.small.at(-1)); gn.lineTo(x, y); gn.stroke(); }
        const r = Math.max(3, G.r / 4), body = gn.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
        body.addColorStop(0, '#FFFFFF'); body.addColorStop(0.35, colour); body.addColorStop(1, tint(pair.b, 1));
        gn.fillStyle = body; gn.shadowColor = colour; gn.shadowBlur = 10;
        gn.beginPath(); gn.arc(x, y, r, 0, 7); gn.fill(); gn.shadowBlur = 0;
      });
    }

    // ---- The triangle: a thick grey glass frame, swaying.
    g.save();
    g.translate(centre[0], centre[1]); g.rotate(angle); g.translate(-centre[0], -centre[1]);
    const path = () => { g.beginPath(); shape.forEach((p, n) => (n ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); };
    path(); g.fillStyle = 'rgb(8 12 18 / 0.42)'; g.fill();
    // The tinted tip, where the Planets panel hides.
    g.save(); path(); g.clip();
    const tipH = (tri[1][1] - tri[0][1]) * 0.17, shimmer = (Math.sin(now / 900) + 1) / 2;
    const glow = g.createLinearGradient(tri[0][0], tri[0][1], tri[0][0], tri[0][1] + tipH);
    glow.addColorStop(0, `rgb(255 196 90 / ${0.5 + shimmer * 0.2})`); glow.addColorStop(0.6, 'rgb(61 235 196 / 0.28)'); glow.addColorStop(1, 'rgb(61 235 196 / 0)');
    g.fillStyle = glow; g.fillRect(tri[1][0], tri[0][1], tri[2][0] - tri[1][0], tipH * (open ? 0.5 : 1));
    // The light the globes have left so far, glowing brighter as it fills.
    const share = inside ? marked / inside : 0, out = bright ? cl(1 - (now - bright - 3500) / 1500) : 1;
    g.globalAlpha = (0.35 + share * 0.45) * out; g.drawImage(colouredLight(), 0, 0, width, height); g.globalAlpha = 1;
    // Each globe's lines: the way it went from wall to wall.
    GS.forEach((G, i) => {
      const pair = pairOf(planets.look.planets[i].pair), colour = pair.clear ? '#7FE3FF' : pair.a;
      g.lineWidth = 1.2; g.lineCap = 'round';
      for (let n = 1; n < G.path.length; n++) {
        g.strokeStyle = tint(colour, 0.08 + 0.6 * (n / G.path.length));
        g.beginPath(); g.moveTo(...G.path[n - 1]); g.lineTo(...G.path[n]); g.stroke();
      }
      if (G.path.length) { g.strokeStyle = tint(colour, 0.7); g.beginPath(); g.moveTo(...G.path.at(-1)); g.lineTo(G.x, G.y); g.stroke(); }
    });
    g.restore();
    path();
    g.lineJoin = 'round';
    g.lineWidth = 9; g.strokeStyle = 'rgb(70 78 90 / 0.95)'; g.stroke();
    g.lineWidth = 4; g.strokeStyle = 'rgb(176 186 200 / 0.9)'; g.stroke();
    g.lineWidth = 1.2; g.strokeStyle = 'rgb(255 255 255 / 0.85)'; g.stroke();
    // How much is lit, by the tip.
    const fs = Math.max(13, Math.min(22, (tri[2][0] - tri[1][0]) * 0.07));
    // Outside, to the left of the tip; where there is no room for it there, just above the tip.
    const room = tri[0][0] > fs * 3.6, lx = room ? tri[0][0] - 12 : tri[0][0] - 4, ly = room ? tri[0][1] + fs * 0.6 : tri[0][1] - fs * 2.2;
    g.textAlign = room ? 'right' : 'left'; g.textBaseline = 'alphabetic';
    g.font = `700 ${fs * 0.6}px system-ui, sans-serif`; g.fillStyle = 'rgb(255 255 255 / 0.7)';
    g.fillText('LIT', lx, ly);
    g.font = `800 ${fs}px system-ui, sans-serif`; g.fillStyle = bright ? '#FFE08A' : '#F5C96B';
    g.shadowColor = 'rgb(0 0 0 / 0.8)'; g.shadowBlur = 4;
    g.fillText(`${(Math.min(share, 1) * 100).toFixed(1)}%`, lx, ly + fs * 1.1);
    g.shadowBlur = 0;
    // The globes.
    GS.forEach((G, i) => planets.draw(g, G, i, 1));
    g.restore();
  }

  /** Tip the rectangle over, with a little bounce as it lands, and zoom the map in towards North America. */
  function tipOver(dt) {
    fallSpeed += ((fallAim - fall) * 14 - fallSpeed * 4.2) * dt;
    fall = Math.max(0, fall + fallSpeed * dt);
    if (fall > 1.04) { fall = 1.04; fallSpeed = -Math.abs(fallSpeed) * 0.3; }
    const base = [(tri[1][0] + tri[2][0]) / 2, tri[1][1]];
    tilt.style.transformOrigin = `${base[0].toFixed(1)}px ${base[1].toFixed(1)}px`;
    tilt.style.transform = fall > 0.001 ? `perspective(${Math.round(height * 1.6)}px) rotateX(${(fall * FALL_DEG).toFixed(2)}deg)` : '';
    const f = fit(), at = f ? f.project(-98, 42) : [width / 2, height / 2];
    box.style.setProperty('--zoom', (1 + ZOOM * cl(fall)).toFixed(4));
    box.style.setProperty('--zx', `${at[0].toFixed(1)}px`); box.style.setProperty('--zy', `${at[1].toFixed(1)}px`);
  }

  const frame = now => {
    if (!running) return;
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    if (!quiet.matches) { step(dt, now); tipOver(dt); }
    place();
    draw(now);
    requestAnimationFrame(frame);
  };
  const go = yes => {
    if (yes === running) return;
    running = yes; last = 0;
    if (running) requestAnimationFrame(frame);
  };
  const seen = new IntersectionObserver(([e]) => go(e.isIntersecting && !quiet.matches));
  seen.observe(box);
  const resized = new ResizeObserver(() => { layout(); if (quiet.matches) draw(0); });
  resized.observe(box);
  layout();
  if (quiet.matches) draw(0);

  // ---- Hands on: drag and throw a globe, spin it with a flick, the wheel over it grows or shrinks it,
  // a double click gives it the next colours.
  const local = e => { const r = box.getBoundingClientRect(); const c = Math.cos(-angle), s = Math.sin(-angle), dx = e.clientX - r.left - centre[0], dy = e.clientY - r.top - centre[1]; return [centre[0] + dx * c - dy * s, centre[1] + dx * s + dy * c]; };
  const under = e => { const [x, y] = local(e); return GS.find(G => Math.hypot(G.x - x, G.y - y) < G.r * 1.1); };
  const on = { signal: (box.__tri = new AbortController()).signal };
  box.addEventListener('pointerdown', e => {
    const G = under(e);
    if (!G || fall > 0.05 || e.target.closest('button, a, .planet-panel')) return;
    e.preventDefault();
    box.setPointerCapture(e.pointerId);
    const [x, y] = local(e);
    G.drag = { id: e.pointerId, dx: G.x - x, dy: G.y - y, at: [x, y], t: performance.now(), v: [0, 0] };
  }, on);
  box.addEventListener('pointermove', e => {
    const G = GS.find(H => H.drag?.id === e.pointerId);
    if (!G) { canvas.style.cursor = ''; box.style.cursor = under(e) ? 'grab' : ''; return; }
    const [x, y] = local(e), t = performance.now(), dt = Math.max(1, t - G.drag.t) / 1000;
    G.drag.v = [(x - G.drag.at[0]) / dt, (y - G.drag.at[1]) / dt];
    G.spin += (x - G.drag.at[0]) * 0.02;
    G.drag.at = [x, y]; G.drag.t = t;
    G.x = x + G.drag.dx; G.y = y + G.drag.dy;
    // Kept inside the triangle.
    for (const side of sides) {
      const d = (G.x - side.p[0]) * side.n[0] + (G.y - side.p[1]) * side.n[1];
      if (d < G.r) { G.x += (G.r - d) * side.n[0]; G.y += (G.r - d) * side.n[1]; }
    }
  }, on);
  const drop = e => {
    const G = GS.find(H => H.drag?.id === e.pointerId);
    if (!G) return;
    const [vx, vy] = G.drag.v, fast = Math.hypot(vx, vy), most = G.speed * 4;
    if (fast > 20) { const k = Math.min(1, most / fast); G.vx = vx * k; G.vy = vy * k; }
    G.drag = null;
  };
  box.addEventListener('pointerup', drop, on);
  box.addEventListener('pointercancel', drop, on);
  box.addEventListener('wheel', e => {
    const G = under(e);
    if (!G) return;
    e.preventDefault();
    G.scale = Math.min(1.9, Math.max(0.5, G.scale * Math.exp(-e.deltaY * 0.0015)));
    layout();
  }, { passive: false, signal: on.signal });
  box.addEventListener('dblclick', e => {
    const G = under(e);
    if (!G) return;
    const i = GS.indexOf(G);
    planets.change(look => { const n = PAIRS.findIndex(p => p.id === look.planets[i].pair); look.planets[i].pair = PAIRS[(n + 1) % PAIRS.length].id; });
  }, on);

  return {
    names: NAMES,
    stop() {
      go(false); seen.disconnect(); resized.disconnect(); box.__tri.abort();
      for (const type of ['pointerdown', 'keydown']) window.removeEventListener(type, wake);
      audio?.close(); naCanvas.remove(); tilt.remove(); layer.remove();
    },
  };
}
