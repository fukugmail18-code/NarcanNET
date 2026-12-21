/**
 * The network as a field of portals. Each one is a member or NURSE somewhere in the U.S.; its picture is a window
 * into that place (placeholder art until real, consented video exists).
 *
 * The look (src/net/look.js) decides how they are grouped and travel, their shape, sizes, skin, fabric and colour.
 * Auto-run plays every chosen pattern in two shapes: a round with all sizes even, then a round with small and large.
 * Each pattern arrives close up, holds, then eases out until its whole shape shows (swayAt in patterns.js), and the next
 * one comes in close again. Watch patterns, and the "watches" skin on any pattern, show running watches instead of
 * pictures. Now and then the portals turn see-through, each member a selfie with their city. Click one in auto-run: onRespond() takes over. Click one
 * otherwise: smaller ones start orbiting it and a card shows who is responding.
 *
 * Kept smooth: every portal is painted once to its own small canvas (sprites.js), a few per frame and ahead of time,
 * and all of them are drawn on one canvas, so the page never restyles. A governor slows large, fast patterns.
 *
 * speak() lets an AI write in one of them. Puzzles (puzzle.js): the portals become windows onto one large picture, or the pieces of a jigsaw.
 * Everyone, every place and every name here is simulated.
 */
import { PATTERN_DEFS, pointAt, project, sizeOf, ease, swayAt, NEAR } from './patterns.js';
import { validate, PATTERNS, textureAt, FACES, autoSteps, isWatch } from './look.js';
import { lensOf } from './lens.js';
import { bake, LARGE, shapePath } from './sprites.js';
import { ART, SCHEMES, artUrl } from './art.js';
import { isMaterial, madeOf, sheetReady } from './materials.js';
import { cutPiece, lidOf, pieceOf, piecePath, COLS, ROWS } from './puzzle.js';
import { createScenes, linesOf, FACES_GOODBYE } from './scenes.js';
import { cityTime, drawWatch, forgetDials, warmWatch, WATCHES } from './watches.js';

const CITIES = ['Kensington, PA', 'Baltimore, MD', 'Dayton, OH', 'Huntington, WV', 'Albuquerque, NM', 'Seattle, WA', 'Tucson, AZ',
  'Louisville, KY', 'Detroit, MI', 'Portland, OR', 'Camden, NJ', 'St. Louis, MO', 'Bronx, NY', 'Charleston, WV', 'Phoenix, AZ',
  'Chicago, IL', 'Boston, MA', 'Denver, CO', 'Atlanta, GA', 'Memphis, TN', 'Fresno, CA', 'Tulsa, OK', 'Reno, NV', 'Boise, ID',
  'Cleveland, OH', 'Pittsburgh, PA', 'Nashville, TN', 'Austin, TX', 'Oakland, CA', 'Bangor, ME', 'Duluth, MN', 'Wichita, KS'];
const NURSE_NAMES = ['Dee R.', 'Marcus T.', 'Rosa M.', 'Theo K.', 'Ana P.', 'Jamal W.', 'Keisha L.', 'Owen S.', 'Lina V.', 'Rico D.', 'Sam J.', 'Priya N.'];
const SPONSORS = ['Aunt Lisa', 'Coach Ray', 'Pastor Dale', 'Mia (sister)', 'Hope House', 'Dr. Ortiz', 'Uncle Benny', 'Recovery Café'];
const FAMILY = [['Brother: Kev'], ['Mom'], [], ['Partner: Jo', 'Dad'], ['Grandma Pearl'], [], ['Sister: Tasha']];
const IMAGES = 130;
const MIX = ['photos', 'solar', 'textures', 'faces', 'watches', 'yinyang', 'photos', 'lotus', 'textures', 'moon', 'iris', 'watches', 'faces', 'photos', 'rays', 'textures', 'spiral', 'halftone'];
const pad = (n, w = 3) => String(n).padStart(w, '0');

// One portal turning over to its next shape, the wave of them across the screen, and the travel between patterns.
// Auto-run takes its time; a choice someone just made answers at once.
const CALM_PACE = { turn: 620, wave: 700, blend: 1800 }, QUICK_PACE = { turn: 360, wave: 180, blend: 800 };
const HOLD = 15000; // a pattern or shape someone asked for stays at least this long before auto-run moves on
const TOP_SPEED = 95; // px per second at 1× speed; larger, faster patterns are slowed to this
const MIN_STEP = 4000; // a shape stays at least this long, so the turning over is a moment and not a flicker
const TAU = Math.PI * 2;

export function createPortals(stage, { count = Math.max(...Object.values(PATTERN_DEFS).map(d => d.n)), onPick, onDrill, onRespond, look: startLook } = {}) {
  let look = validate(startLook);
  const make = (tag, cls = '') => Object.assign(document.createElement(tag), { className: cls });
  const field = make('div', 'portal-field'), canvas = make('canvas', 'portal-canvas');
  canvas.setAttribute('aria-hidden', 'true');
  // One real button stands for whichever portal is pointed at, or chosen with the arrow keys.
  const cursor = make('button', 'portal-cursor');
  cursor.type = 'button';
  cursor.innerHTML = '<span class="portal-tag"></span>';
  stage.append(field);
  field.append(canvas, cursor);
  const card = make('aside', 'pick-card');
  card.hidden = true;
  stage.append(card);
  const g = canvas.getContext('2d');

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = Array.from({ length: count }, (_, i) => ({
    i, city: CITIES[i % CITIES.length], nurses: 1 + ((i * 7) % 9), img: 1 + (i * 37) % IMAGES, face: FACES[i % FACES.length],
    screen: { x: 0, y: 0, d: 4, z: -1, vis: 0 }, grow: 1, sides: [null, null], keys: ['', ''], up: 0, shape: 'circle',
  }));

  // ── Patterns ──
  const cache = {}, turns = {}; // turns: how far each pattern has been turned, kept when the number of circles changes
  const patternOf = name => {
    const id = `${name}|${look.amount}`;
    if (!cache[id]) {
      const def = PATTERN_DEFS[name], n = def.fixed ? def.n : Math.max(12, Math.min(count, Math.round(def.n * look.amount))), base = def.base(n);
      // Typical gap between neighbours, in unit space: sets the base circle size for this pattern.
      const at0 = base.map((_, i) => pointAt(name, base, i, 0, n));
      const sample = at0.filter((_, i) => i % 7 === 0).map(p => {
        let best = Infinity;
        for (const q of at0) { const d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); if (d > 1e-6 && d < best) best = d; }
        return best;
      }).sort((a, b) => a - b);
      const gap = name === 'globe' ? Math.sqrt((4 * Math.PI) / n) * 1.12 : sample[Math.floor(sample.length / 2)] * (def.view.dot ?? 0.95);
      cache[id] = { id: name, n, def, base, gap, edges: def.edges?.(n) ?? null, rot: (turns[name] ??= { rx: def.view.rx, ry: def.view.ry }) };
    }
    return cache[id];
  };

  // ── What is showing now: a pattern, a shape, and whether sizes are even or mixed ──
  let steps = autoSteps(look), step = 0, round = 0;
  const still = () => ({ pattern: look.patterns.includes(active) ? active : look.patterns[0], shape: look.shape, sizes: look.sizes === 'rounds' ? ['even', 'mixed'][round % 2] : look.sizes, puzzle: look.puzzle === 'on' });
  let active = look.autorun ? steps[0].pattern : look.patterns[0], previous = null, blendStart = 0, pace = CALM_PACE, urgent = 0;
  let show = look.autorun ? steps[0] : still();
  let t = 0, mode = 'field', paused = false, frozen = false, drag = null, boost = 1, calm = 1;
  let raf, last = performance.now(), stepAt = performance.now();
  let picked = null;
  let close = look.zoom, regroup = 0, places = null; // regroup: when the number of circles last changed; places: where each one was then

  function switchTo(id, now = performance.now()) {
    if (id === active) return;
    previous = active; active = id; blendStart = now; swungBefore = swing; swing = NEAR; swayFrom = now;
  }
  // The sway: how close the pattern is now, on top of the zoom someone chose. The tunnels are long already, so they stay.
  let swing = NEAR, swungBefore = NEAR, swayFrom = performance.now();
  const swayOf = (id, now) => (!look.sway || reduce || PATTERN_DEFS[id].view.tunnel ? 1 : swayAt((now - swayFrom) / 1000, Math.max(9, look.cycleSec), isJig(id) ? 0.6 : whole() ? 0.8 : undefined));
  /** Move on to a step: the pattern travels, and each portal turns over to its new shape in a wave. */
  let sceneNo = 0, family = 0; // which large picture is showing; which colour set the drawings start from
  const isJig = id => id === 'jigsaw';
  const whole = () => isJig(active) || Boolean(show.puzzle && !isWatch(active));
  function goTo(next, now = performance.now(), quick = false) {
    const turned = next.shape !== show.shape || isJig(next.pattern) || isJig(active) || (next.pattern !== active && ART.includes(look.skin));
    if (next.scene != null) sceneNo = next.scene; // a story page: always its own picture
    else if (next.puzzle || isJig(next.pattern)) sceneNo += 1;
    show = next;
    pace = quick ? QUICK_PACE : CALM_PACE;
    if (quick) urgent = now + 1200;
    ahead = 0;
    switchTo(next.pattern, now);
    if (turned) turnAll(now);
  }
  /** Where the time has come to move on. Auto-run gives each pattern two halves, one per shape. */
  function tour(now) {
    if (frozen || paused || drag) { stepAt += now - last; swayFrom += now - last; return; }
    if (look.autorun) {
      if (now - stepAt < Math.max(MIN_STEP, look.cycleSec * 500)) return;
      stepAt = now; step = (step + 1) % steps.length; goTo(steps[step], now);
    } else if (now - stepAt > look.cycleSec * 1000 && (look.patterns.length > 1 || look.sizes === 'rounds' || whole())) {
      stepAt = now;
      const at = (look.patterns.indexOf(active) + 1) % look.patterns.length;
      if (at === 0) round += 1;
      goTo({ ...still(), pattern: look.patterns[at] }, now);
    }
  }

  const shapeOf = it => (show.shape === 'mixed' ? look.shapes[it.i % look.shapes.length] : show.shape);
  let W = 1, H = 1, dpr = 1;
  function measure() {
    W = stage.clientWidth || 1; H = stage.clientHeight || 1; dpr = Math.min(devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ahead = 0;
  }

  /** A jigsaw piece, before zoom: the grid always covers the stage. */
  const cellSize = () => Math.max(Math.max(W, H) / COLS, Math.min(W, H) / ROWS);
  function screenFor(P, it, sway = swing) {
    const zoom = close * sway;
    const i = it.i % P.n, extra = it.i >= P.n; // this pattern has fewer portals: the others wait, unseen, behind one of it
    const s = project(pointAt(P.id, P.base, i, t, P.n), P.def.view, P.rot, W, H);
    const long = Math.max(W, H);
    if (P.def.flat) {
      const cell = cellSize(), [px, py] = pointAt(P.id, P.base, i, t, P.n), [x, y] = H > W ? [py, px] : [px, py];
      return { x: W / 2 + x * 4 * cell * zoom, y: H / 2 + y * 4 * cell * zoom, d: cell * zoom * (extra ? 0.5 : 1), z: i * 1e-3, vis: extra ? 0 : 1 };
    }
    // Perspective makes near circles grow; damp it so the nearest never swallow the screen.
    const k = P.def.view.ortho ? s.k : Math.min(s.k, 1.7) ** 0.9;
    const own = P.def.size?.(P.base[i], i, t, P.n) ?? 1, fade = P.def.fade?.(P.base[i], i, t, P.n) ?? 1;
    const cap = Math.min(long * 0.26, H * 0.46) * Math.max(1, look.sizeScale); // the Size setting still counts where circles are already large
    const d = Math.min(cap, long * P.def.view.scale * P.gap * own * it.grow * look.sizeScale * k * (1 + 0.45 * one)) * (0.4 + 0.6 * fade); // a puzzle closes up its gaps
    // Zoom moves the whole pattern closer: places and sizes grow together, from the middle.
    const near = Math.min(H * 0.9, d * zoom);
    return { x: W / 2 + (s.x - W / 2) * zoom, y: H / 2 + (s.y - H / 2) * zoom, d: extra ? near * 0.5 : near, z: s.z, vis: extra ? 0 : s.vis * fade };
  }

  function place(now, dt = 0) {
    const A = patternOf(active);
    const blending = previous && now - blendStart < pace.blend, B = blending ? patternOf(previous) : null;
    const k = blending ? ease((now - blendStart) / pace.blend) : 1;
    if (!blending) previous = null;
    close += (look.zoom - close) * (dt ? Math.min(1, dt * 9) : 1);
    const was = swing; swing += (swayOf(active, now) - swing) * (dt ? Math.min(1, dt * 2.4) : 1);
    const settle = regroup ? Math.min(1, (now - regroup) / 700) : 1;
    if (settle >= 1) { regroup = 0; places = null; }
    let fast = 0, seen = 0;
    for (const it of items) {
      const goal = sizeOf(it.i, whole() ? 'even' : show.sizes);
      it.grow = dt ? it.grow + (goal - it.grow) * Math.min(1, dt * 2.5) : goal;
      if (it.i >= A.n && !(B && it.i < B.n)) { it.screen = { x: W / 2, y: H / 2, d: 4, z: -1, vis: 0 }; continue; }
      let s = screenFor(A, it);
      if (B) {
        const o = screenFor(B, it, swungBefore);
        s = { x: o.x + (s.x - o.x) * k, y: o.y + (s.y - o.y) * k, d: o.d + (s.d - o.d) * k, z: o.z + (s.z - o.z) * k, vis: o.vis + (s.vis - o.vis) * k };
      } else if (dt && s.vis > 0.3 && it.screen.vis > 0.3 && s.d > 30) {
        fast += Math.hypot(s.x - it.screen.x, s.y - it.screen.y) / dt; seen += 1;
      }
      if (places?.[it.i]) {
        const o = places[it.i], e = ease(settle);
        s = { ...s, x: o.x + (s.x - o.x) * e, y: o.y + (s.y - o.y) * e, d: o.d + (s.d - o.d) * e, vis: o.vis + (s.vis - o.vis) * e };
      }
      it.screen = s;
    }
    // The governor: large portals crossing the screen fast are what the eye reads as a glitch.
    if (seen && !regroup && Math.abs(close - look.zoom) < 0.01 && Math.abs(swing - was) < dt * 0.012 && !frozen && !drag && !paused && boost === 1) {
      const natural = fast / seen / Math.max(0.05, calm * Math.max(0.2, look.speed));
      calm += (Math.min(1, TOP_SPEED / Math.max(1, natural)) - calm) * Math.min(1, dt * 1.5);
    }
    if (picked) orbit(now);
    if (talker) talk(now);
    if (shove) push(now);
    for (const it of items) { const { x, y, d, vis } = it.screen; it.on = vis > 0.02 && d > 3 && x > -d && x < W + d && y > -d && y < H + d; }
    return [A, B, k];
  }

  // ── Painting ──
  let one = 0, pane = null, paneNo = 0; // one: 0 = each its own picture, 1 = all of them windows onto one
  let clear = 0; // 0 = portals, 1 = see-through: the map and the selfies
  let order = [];
  const scenes = createScenes(url => loaded(url)), grids = new Map(), sheen = { angle: 0, ring: null };
  const fillOf = (pic, w, h, x = 0, y = 0) => { const f = g.createPattern(pic, 'no-repeat'); f?.setTransform(new DOMMatrix([w / pic.width, 0, 0, h / pic.height, x, y])); return f; };
  /** A jigsaw piece: its own part of the moving picture. The pattern is made once per frame and slid under each piece. */
  function piece(it, pic, d) {
    const [w, h] = gridSize(); let grid = grids.get(pic.no);
    if (grid === undefined) { const c = scenes.get(pic.no, w, h, last); grid = c ? { c, fill: g.createPattern(c, 'no-repeat') } : null; grids.set(pic.no, grid); }
    const { c, r, sides } = pieceOf(it.i, H > W), k = (d * (H > W ? ROWS : COLS)) / (grid?.c.width ?? 1);
    if (grid?.fill) { grid.fill.setTransform(new DOMMatrix([k, 0, 0, k, -d / 2 - c * d, -d / 2 - r * d])); g.fillStyle = grid.fill; } else g.fillStyle = '#1a0d07';
    piecePath(g, sides, -d / 2, -d / 2, d); g.fill();
  }
  /** Light going round a ring of liquid glass: the wall's copper, clear white, orange and baby blue. */
  const rimTone = getComputedStyle(document.documentElement);
  function ringLight(a) {
    const c = g.createConicGradient?.(a, 0, 0); if (!c) return 'rgba(255,255,255,.5)';
    const rim = rimTone.getPropertyValue('--rim').trim() || '#9a6240';
    [[0, rim], [0.12, 'rgba(255,255,255,.95)'], [0.2, look.palette.accent], [0.42, rim], [0.56, look.palette.glow], [0.64, 'rgba(255,255,255,.9)'], [0.74, rim], [0.88, look.palette.accent], [1, rim]].forEach(([k, v]) => c.addColorStop(k, v));
    return c;
  }
  /** The outline of a portal: clear liquid running round it, with thicker drops that chase each other. */
  function rimOn(q, shape, d, now, n) {
    const lw = Math.max(1.4, d * 0.02), round = d * 3.14, run = (reduce ? 0 : now * 0.00006 * round) + (n * round) / RIMS;
    q.strokeStyle = sheen.ring; q.lineCap = 'round';
    shapeAtMiddle(shape, d, q);
    q.lineWidth = lw * 0.8; q.stroke();
    if (d < 46) return;
    const alpha = q.globalAlpha; q.globalAlpha = alpha * 0.4; q.lineWidth = lw * 2.7; q.setLineDash([round * 0.17, round * 0.12, round * 0.05, round * 0.16]); q.lineDashOffset = -run; q.stroke();
    q.globalAlpha = alpha * 0.9; q.lineWidth = lw * 0.9; q.strokeStyle = 'rgba(255,255,255,.85)'; q.setLineDash([round * 0.06, round * 0.44]); q.lineDashOffset = -run - round * 0.03; q.stroke();
    q.setLineDash([]); q.globalAlpha = alpha;
  }
  // Hundreds of strokes a frame halve the frame rate, so the portals share a few outlines, each painted afresh every
  // other frame. Only the very largest get their own.
  const RIMS = 4, rims = new Map();
  function liquidEdge(it, d, now) {
    if (d > 330) { rimOn(g, it.shape, d, now, it.i % RIMS); return; }
    const n = it.i % RIMS, size = d * dpr < 84 ? 72 : 320, box = Math.round(size * 1.1), key = `${it.shape}|${n}|${size}`;
    let c = rims.get(key);
    if (!c) { c = { pic: make('canvas'), at: -9 }; c.pic.width = c.pic.height = box; rims.set(key, c); }
    if (beat - c.at > 1) {
      c.at = beat;
      const q = c.pic.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, box, box); q.translate(box / 2, box / 2); rimOn(q, it.shape, size, now, n);
    }
    const w = (d * box) / size; g.drawImage(c.pic, -w / 2, -w / 2, w, w);
  }
  function shapeAtMiddle(shape, d, q = g) { shapePath(q, shape, d, 0.6, -d / 2, -d / 2); }
  function paint(now, dt, [A, B, k]) {
    if (!g) return;
    const goal = stage.classList.contains('is-reveal') ? 1 : 0;
    clear += Math.sign(goal - clear) * Math.min(Math.abs(goal - clear), dt / 0.55);
    const open = ease(clear), stamp = Date.now();
    beat += 1; if (scenic !== whole()) stage.classList.toggle('is-scene', scenic = whole());
    const plate = show.puzzle && !isJig(active) && !isWatch(active) ? scenes.get(sceneNo, W, H, now) : null; // null until its pictures have loaded
    if (plate) paneNo = sceneNo;
    // The fire moves, so the picture is taken afresh for every frame it shows.
    pane = plate ?? (one > 0 ? scenes.get(paneNo, W, H, now) : null); const fill = pane && one + (plate ? 1 : 0) > 0 ? fillOf(pane, W, H) : null;
    grids.clear(); sheen.angle = (now / 5200) % TAU; sheen.ring = ringLight(sheen.angle);
    one += Math.sign((plate ? 1 : 0) - one) * Math.min(Math.abs((plate ? 1 : 0) - one), dt / 0.8);
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, W, H);
    // The puzzle's board: the picture, faint, behind its pieces, so the eye joins it up across the gaps.
    if (one > 0 && pane) { g.globalAlpha = 0.3 * one * (1 - clear); g.drawImage(pane, 0, 0, W, H); g.globalAlpha = 1; }
    if (open < 1) threads(A, B, k, 1 - open);
    order = items.filter(it => it.on).sort((a, b) => (a.orbitZ ?? a.screen.z) - (b.orbitZ ?? b.screen.z));
    for (const it of order) {
      const { x, y, d, vis } = it.screen, a = Math.min(1, vis);
      let flip = 1;
      if (it.turn && it !== talker?.it) {
        const p = (now - it.turn) / pace.turn;
        if (p >= 0.5 && !it.turned) wear(it);
        if (p >= 1) finishTurn(it); else if (p > 0) flip = Math.max(0.03, Math.abs(Math.cos(Math.PI * p)));
      }
      if (open < 1) {
        const watch = asWatch(it, now), pic = it.sides[it.up], s = d * (pic?.pad ?? 1), piecewise = !watch && pic?.piece, window = fill && one > 0 && !piecewise ? ease(one) : 0;
        g.globalAlpha = a * (1 - open) * (window < 1 ? 1 : 0);
        g.setTransform(dpr * flip, 0, 0, dpr, x * dpr, y * dpr);
        if (watch) { if (window < 1) tick(g, it, d, stamp); }
        else if (pic) { if (piecewise) piece(it, pic, d); if (window < 1) g.drawImage(pic, -s / 2, -s / 2, s, s); }
        else { g.fillStyle = '#15171a'; g.beginPath(); g.arc(0, 0, d / 2, 0, TAU); g.fill(); }
        if (window) {
          g.globalAlpha = a * (1 - open) * window;
          g.setTransform(dpr * flip, 0, 0, dpr, x * dpr * (1 - flip), 0); g.fillStyle = fill; shapePath(g, it.shape, d, 0.5, x - d / 2, y - d / 2); g.fill();
          g.drawImage(lidOf(it.shape, lensOf(look, it.i), madeOf(look, it.i).edge), x - d / 2, y - d / 2, d, d);
          g.setTransform(dpr * flip, 0, 0, dpr, x * dpr, y * dpr);
        }
        if (!piecewise && d > 20) { g.globalAlpha = a * (1 - open); liquidEdge(it, d, now); }
        if (it === talker?.it) words(it, d);
        else if (it.orbitZ != null) outline(it, d);
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      if (open > 0) selfie(it, x, y, d, a * open, open);
    }
    g.globalAlpha = 1;
    moveCursor();
  }
  function outline(it, d) {
    const chosen = picked?.it === it;
    g.save(); g.translate(-d / 2, -d / 2);
    g.strokeStyle = chosen ? look.palette.accent : 'rgba(255,255,255,.8)'; g.lineWidth = chosen ? 3 : 1.2;
    g.shadowColor = look.palette.accent; g.shadowBlur = 18;
    shapePath(g, it.shape, d); g.stroke(); g.restore();
  }

  // Threads between neighbours: thin, so the portals stay the subject; a few glow, like light running along them.
  function threads(A, B, k, fade) {
    for (const [P, alpha] of [[A, B ? k : 1], ...(B ? [[B, 1 - k]] : [])]) {
      if (!P.edges) continue;
      const draw = choose => {
        g.beginPath();
        P.edges.forEach(([a, b], j) => {
          if (!choose(j)) return;
          const p = items[a].screen, q = items[b].screen;
          if (p.vis > 0.05 && q.vis > 0.05) { g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); }
        });
        g.stroke();
      };
      const phase = Math.floor(t * 2);
      g.lineWidth = 1; g.globalAlpha = alpha * fade; g.strokeStyle = 'rgba(235,240,255,.2)'; draw(() => true);
      g.globalAlpha = alpha * fade * 0.5; g.strokeStyle = look.palette.accent; draw(j => (j + phase) % 23 === 0);
    }
  }

  // A member as a selfie with their city, while the map shows.
  const selfies = new Map(), labels = new Map();
  function selfie(it, x, y, d, alpha, open) {
    let c = selfies.get(it.face);
    if (!c) {
      const img = loaded(`textures/t${pad(it.face, 2)}.webp`); if (!img) return;
      c = make('canvas'); c.width = c.height = 128;
      const q = c.getContext('2d'), m = Math.min(img.naturalWidth, img.naturalHeight);
      q.beginPath(); q.arc(64, 64, 58, 0, TAU);
      q.save(); q.clip(); q.drawImage(img, (img.naturalWidth - m) / 2, (img.naturalHeight - m) / 2, m, m, 4, 4, 120, 120); q.restore();
      q.lineWidth = 3; q.strokeStyle = '#fff'; q.stroke();
      selfies.set(it.face, c);
    }
    const r = Math.max(8, Math.min(56, d * 0.31)) * (0.5 + 0.5 * open);
    g.globalAlpha = alpha; g.drawImage(c, x - r, y - r, r * 2, r * 2);
    g.strokeStyle = look.palette.accent; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r + 1, 0, TAU); g.stroke();
    if (d < 64) return;
    const name = it.city.split(',')[0];
    let tag = labels.get(name);
    if (!tag) {
      tag = make('canvas');
      const font = '30px "Sedgwick Ave Display", cursive';
      let q = tag.getContext('2d'); q.font = font;
      tag.width = q.measureText(name).width + 40; tag.height = 50;
      q = tag.getContext('2d'); q.font = font;
      q.fillStyle = '#000'; q.strokeStyle = 'rgba(255,176,46,.6)'; q.lineWidth = 2;
      q.beginPath(); q.roundRect(1, 1, tag.width - 2, 48, 24); q.fill(); q.stroke();
      q.fillStyle = '#ff8a1f'; q.textBaseline = 'middle'; q.fillText(name, 20, 26);
      labels.set(name, tag);
    }
    g.drawImage(tag, x - tag.width / 4, y + r + 8, tag.width / 2, 25);
  }

  // ── Shape, lens and skin. A portal turns over like a coin; its new face, already painted, is on the other side ──
  const pictures = new Map();
  const loaded = url => {
    if (!pictures.has(url)) { const img = new Image(); img.src = url; pictures.set(url, img); }
    const img = pictures.get(url);
    return img.complete && img.naturalWidth ? img : null;
  };
  const skinName = it => (look.skin === 'mixed' ? MIX[it.i % MIX.length] : look.skin);
  /** The colour set of a drawing: each pattern uses three that sit next to each other, one of them twice as often. */
  const schemeNo = (it, P) => (family + PATTERNS.findIndex(p => p.id === P) + [0, 0, 1, 2][it.i % 4]) % SCHEMES.length;
  const schemeAt = n => (n === 5 ? { ...SCHEMES[5], a: look.palette.accent } : SCHEMES[n]);
  function sourceOf(it, P = active) {
    const s = skinName(it);
    if (s === 'photos') return `portals/p${pad(it.img)}.webp`;
    if (s === 'watches') return 'watch';
    if (s === 'faces') return `memorial/g${1 + (it.i * 5) % FACES_GOODBYE}.webp`;
    if (s === 'textures') return `textures/t${pad(look.texture || textureAt(it.i * 7), 2)}.webp`;
    return `art:${s}:${(it.i >> 2) % 4}:${schemeNo(it, P)}`;
  }
  const gridSize = () => { const c = cellSize(); return H > W ? [ROWS * c, COLS * c] : [COLS * c, ROWS * c]; };
  const keyOf = (it, shape, P = active, no = sceneNo) => {
    if (isJig(P)) return `jig|${no}|${Math.round(cellSize())}|${H > W}|${madeOf(look, no).edge}`;
    const m = madeOf(look, it.i); return `${sourceOf(it, P)}|${shape}|${lensOf(look, it.i)}|${m.fabric}|${m.finish}|${m.edge}`;
  };
  // Drawings are vectors: each one used is turned into dots once, at the finest size a portal needs.
  const drawn = new Map();
  function drawing(src, ground) {
    const key = `${src}|${ground}|${src.endsWith(':5') ? look.palette.accent : ''}`;
    if (drawn.has(key)) return drawn.get(key);
    const [, id, v, n] = src.split(':'), url = artUrl(id, schemeAt(+n), { v: +v, ground, px: LARGE }), img = loaded(url); if (!img) return null;
    const c = make('canvas'); c.width = c.height = LARGE; c.getContext('2d')?.drawImage(img, 0, 0, LARGE, LARGE);
    if (drawn.size > 95) drawn.clear();
    drawn.set(key, c); pictures.delete(url); return c;
  }

  /** Put on the current shape, if its face is painted; until then the old one stays. */
  function wear(it) {
    it.turned = true;
    const shape = shapeOf(it), side = it.keys.indexOf(keyOf(it, shape));
    it.shape = isJig(active) ? 'square' : shape;
    if (side >= 0) it.up = side;
  }
  // Always look again at the end: a face painted during the second half of the turn is ready only now.
  function finishTurn(it) { wear(it); it.turn = 0; }
  function turnAll(now) {
    items.forEach(it => { it.turned = false; it.turn = now + Math.max(0, Math.min(1, it.screen.x / W)) * pace.wave; });
  }

  // How far the painting has got: first everything showing now (on screen first), then the shape that comes next.
  let ahead = 0, waiting = false, line = items;
  function paintSome(ms) {
    const N = items.length, until = performance.now() + (ahead >= N ? Math.min(ms, 3) : ms); // what comes next can wait
    const next = look.autorun ? steps[(step + 1) % steps.length] : show;
    if (!ahead) line = [...items].sort((a, b) => (b.on ?? 0) - (a.on ?? 0) || b.screen.d - a.screen.d);
    while (ahead < N * 2 && performance.now() < until) {
      if (ahead === N) { // each portal holds two faces: paint the next step's only once every turn is over, or it would replace the one still to be shown
        const now = performance.now();
        for (const it of items) if (it.turn && now - it.turn >= pace.turn) finishTurn(it);
        if (items.some(it => it.turn)) return;
      }
      const it = line[ahead % N], later = ahead >= N, P = later ? next.pattern : active;
      ahead += 1;
      if (it.i >= patternOf(P).n) continue;
      const shape = later && next.shape !== 'mixed' ? next.shape : shapeOf(it), no = later ? (next.scene ?? sceneNo + 1) : sceneNo, settled = !later && (!it.turn || it.turned);
      if (isWatch(P) || (skinName(it) === 'watches' && !isJig(P))) { warmWatch(designOf(it), shape, lensOf(look, it.i), madeOf(look, it.i).fabric, it.screen.d / swing > 235); if (settled) wear(it); continue; }
      const key = keyOf(it, shape, P, no);
      if (it.keys.includes(key)) { if (settled) wear(it); continue; }
      if (later && !it.sides[it.up] && it.i < patternOf(active).n && !asWatch(it)) { waiting = true; continue; } // nothing to show yet: the next face must not take its place
      const m = madeOf(look, it.i), src = sourceOf(it, P), art = src.startsWith('art:'), pic = isJig(P) ? scenes.get(no, ...gridSize(), last) : art ? drawing(src, !isMaterial(m.fabric)) : loaded(src);
      if (!pic || (!isJig(P) && !sheetReady(m.fabric, schemeAt(schemeNo(it, P)).c))) { waiting = true; continue; }
      const side = it.sides[it.up] ? 1 - it.up : it.up;
      it.sides[side] ??= make('canvas');
      if (isJig(P)) { cutPiece(it.sides[side], it.i, cellSize(), H > W, madeOf(look, no).edge); Object.assign(it.sides[side], { piece: true, no }); }
      else { Object.assign(it.sides[side], { pad: 1, piece: false }); bake(it.sides[side], pic, { ...m, shape, kind: lensOf(look, it.i), tone: schemeAt(schemeNo(it, P)).c, art, size: it.screen.d / swing > 235 ? LARGE : undefined }); }
      it.keys[side] = key;
      if (settled) wear(it);
    }
    if (ahead >= N * 2 && next.puzzle && !isWatch(next.pattern) && !isJig(next.pattern)) scenes.get(next.scene ?? sceneNo + 1, W, H, last); // the next puzzle's picture, in good time
    if (ahead >= N * 2 && waiting) { waiting = false; ahead = 0; }
  }

  // ── Watches: drawn live, straight onto the page, so shape, size, lens and fabric all apply at once ──
  let wound = 0; // how far the gears have turned: follows the Speed setting and Pause (the time shown is always real)
  const designOf = it => (it.i * 7 + 3) % WATCHES;
  function asWatch(it, now = performance.now()) {
    const P = previous && now - blendStart < pace.blend / 2 ? previous : active;
    return isWatch(P) || (skinName(it) === 'watches' && !isJig(P));
  }
  // Design, city, lens and shape all repeat every 32 portals, so small watches share one picture for each of the 32,
  // redrawn a few at a time (each about 12 times a second). Large ones are drawn in full, every frame.
  const minis = new Map(), MINI = 208;
  let beat = 0, scenic = false;
  function tick(q, it, d, stamp) {
    const n = it.i % CITIES.length, draw = (to, size) => drawWatch(to, designOf(it), cityTime(it.city, stamp), wound + n * 3.7, { d: size, shape: it.shape, lens: lensOf(look, it.i), fabric: madeOf(look, n).fabric });
    if (d > 210) { draw(q, d); return; }
    const key = `${n}|${it.shape}`;
    let c = minis.get(key);
    if (!c) { if (minis.size > 96) minis.clear(); c = { pic: make('canvas'), at: -9 }; c.pic.width = c.pic.height = MINI; minis.set(key, c); }
    if (c.at < 0 || (c.at !== beat && (beat + n) % 5 === 0)) {
      c.at = beat;
      const p = c.pic.getContext('2d'); p.setTransform(1, 0, 0, 1, 0, 0); p.clearRect(0, 0, MINI, MINI); p.translate(MINI / 2, MINI / 2); draw(p, MINI);
    }
    q.drawImage(c.pic, -d / 2, -d / 2, d, d);
  }
  document.fonts?.ready.then(() => { forgetDials(); labels.clear(); });

  function frame(now) {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    if (mode === 'field') {
      tour(now);
      if (!paused && !frozen && !drag) {
        const go = dt * look.speed * boost * calm;
        t += go; wound += dt * look.speed;
        for (const id of [active, previous]) if (id) patternOf(id).rot.ry += PATTERN_DEFS[id].view.spin * go;
      }
      const view = place(now, dt);
      paint(now, dt, view);
      paintSome(now < urgent ? 9 : previous ? 3 : 5);
    }
    last = now;
    raf = requestAnimationFrame(frame);
  }

  function dress() { urgent = performance.now() + 1200; canvas.style.filter = look.tint ? `hue-rotate(${look.tint}deg)` : ''; ahead = 0; }

  function setLook(next) {
    const before = look;
    look = validate(next);
    const same = (...keys) => keys.every(k => JSON.stringify(before[k]) === JSON.stringify(look[k]));
    if (look.autorun) {
      if (!before.autorun || !same('patterns', 'order', 'shapes', 'sizes', 'puzzle')) {
        steps = autoSteps(look);
        // Stay where it is if that is still on the list, so editing the list never makes the page jump.
        const here = steps.findIndex(s => s.pattern === active && s.shape === show.shape && s.sizes === show.sizes);
        step = Math.max(0, here >= 0 ? here : steps.findIndex(s => s.pattern === active)); stepAt = performance.now();
        if (mode === 'field') goTo(steps[step], stepAt, true);
      }
    } else if (before.autorun || !same('patterns', 'shape', 'sizes', 'puzzle')) {
      stepAt = performance.now();
      const only = look.patterns.length > before.patterns.length && !before.autorun ? look.patterns.at(-1) : null; // the one just chosen
      if (mode === 'field') goTo({ ...still(), ...(only ? { pattern: only } : {}) }, stepAt, true);
    }
    // "Show me this one": go there now, and stay a while.
    if (look.now && look.now.at !== before.now?.at && mode === 'field') {
      const now = performance.now(), { pattern = active, shape = show.shape } = look.now;
      if (look.now.top && look.autorun) { step = 0; stepAt = now; goTo(steps[0], now, true); } else {
        if (look.autorun) { const at = steps.findIndex(s => s.pattern === pattern && s.scene == null); step = Math.max(0, at >= 0 ? at : steps.findIndex(s => s.pattern === pattern)); }
        stepAt = now + HOLD - (look.autorun ? Math.max(MIN_STEP, look.cycleSec * 500) : look.cycleSec * 1000);
        if (stepAt < now) stepAt = now;
        goTo({ ...(look.autorun ? steps[step] : still()), pattern, shape }, now, true);
      }
    }
    if (!same('skin', 'texture', 'fabric', 'finish', 'edge', 'tint', 'palette', 'lens')) { minis.clear(); dress(); }
    if (!same('reveal')) scheduleReveal();
    if (!same('amount')) { places = items.map(it => it.screen); regroup = performance.now(); ahead = 0; }
  }

  // ── Reveal: every few seconds the portals turn see-through, the map shows, each member a selfie and a city ──
  let revealTimer = 0, revealEnd = 0;
  function scheduleReveal() {
    clearTimeout(revealTimer); clearTimeout(revealEnd);
    stage.classList.remove('is-reveal');
    if (!look.reveal.on || reduce) return;
    const every = look.reveal.every * 1000, hold = Math.min(1800, every * 0.45);
    revealTimer = setTimeout(function go() {
      if (mode === 'field' && !picked && !drag && !isWatch(active) && !whole() && !talker && swing < 0.62 * NEAR && document.visibilityState === 'visible') {
        stage.classList.add('is-reveal');
        revealEnd = setTimeout(() => stage.classList.remove('is-reveal'), hold);
      }
      revealTimer = setTimeout(go, every);
    }, every);
  }

  // ── Pointing and choosing ──
  let hover = null;
  const under = (x, y) => {
    for (let k = order.length - 1; k >= 0; k -= 1) {
      const { screen: s } = order[k];
      if (s.vis > 0.25 && s.d > 14 && Math.hypot(s.x - x, s.y - y) < s.d * 0.48) return order[k];
    }
    return null;
  };
  function point(it) {
    if (it === hover) return;
    hover = it;
    cursor.classList.toggle('is-on', Boolean(it));
    canvas.style.cursor = it ? 'pointer' : '';
    if (!it) return;
    cursor.querySelector('.portal-tag').innerHTML = `${it.city}<small>${it.nurses} NURSE${it.nurses > 1 ? 's' : ''} online</small>`;
    cursor.setAttribute('aria-label', `${it.city}: ${it.nurses} NURSEs online. Open portal. Arrow keys move between portals`);
  }
  function moveCursor() {
    if (!hover) return;
    if (!hover.on) { point(null); return; }
    const { x, y, d } = hover.screen;
    cursor.style.transform = `translate(${x}px, ${y + d * 0.32}px)`;
  }
  cursor.setAttribute('aria-label', 'Portals. Use the arrow keys to move between them');
  cursor.addEventListener('focus', () => { if (!hover) point(under(W / 2, H / 2) ?? order.at(-1) ?? null); });
  cursor.addEventListener('blur', () => point(null));
  cursor.addEventListener('click', () => { if (hover) pick(hover); });
  cursor.addEventListener('keydown', e => {
    const dir = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
    if (!dir || !hover) return;
    e.preventDefault();
    const c = hover.screen;
    const best = order.filter(({ screen: s }) => s !== c && s.vis > 0.3 && s.x > 0 && s.x < W && s.y > 0 && s.y < H).map(o => {
      const dx = o.screen.x - c.x, dy = o.screen.y - c.y, on = dx * dir[0] + dy * dir[1];
      return [o, on > 4 ? on + 2 * Math.abs(dx * dir[1] + dy * dir[0]) : Infinity];
    }).sort((a, b) => a[1] - b[1])[0];
    if (best && best[1] < Infinity) point(best[0]);
  });

  /** In auto-run the click starts a response. Otherwise smaller portals orbit the chosen one, and a card opens. */
  function pick(it) {
    if (mode !== 'field') return;
    if (look.autorun && onRespond) { onRespond(it); return; }
    if (picked?.it === it) { unpick(); return; }
    unpick();
    stage.classList.remove('is-reveal');
    const c = it.screen;
    const small = items.filter(o => o !== it && o.on && o.screen.vis > 0.3)
      .sort((a, b) => a.screen.d - b.screen.d || Math.hypot(a.screen.x - c.x, a.screen.y - c.y) - Math.hypot(b.screen.x - c.x, b.screen.y - c.y))
      .slice(0, 3);
    small.forEach((o, k) => { o.orbit = { k, from: { ...o.screen }, d: Math.max(16, Math.min(34, c.d * 0.22)) }; });
    picked = { it, electrons: small, t0: performance.now() };
    frozen = true;
    showCard(it);
    onPick?.(it);
  }

  function unpick() {
    if (!picked) return;
    [picked.it, ...picked.electrons].forEach(o => { o.orbit = null; o.orbitZ = null; });
    picked = null; frozen = false;
    clearInterval(cardTimer);
    card.hidden = true;
  }

  function orbit(now) {
    const c = picked.it.screen, age = (now - picked.t0) / 1000;
    const zc = 10; // the chosen one comes to the front, its electrons just before and behind it
    picked.it.orbitZ = zc;
    const tilts = [-1.2, 1.15, 0.25]; // two steep, nearly vertical paths and one shallow, like electrons
    for (const o of picked.electrons) {
      const { k, from, d } = o.orbit;
      const a = c.d / 2 + 26 + k * 18, b = a * 0.3, th = age * (1.7 + k * 0.45) + k * 2.1;
      const lx = Math.cos(th) * a, ly = Math.sin(th) * b, tilt = tilts[k];
      const ox = c.x + lx * Math.cos(tilt) - ly * Math.sin(tilt), oy = c.y + lx * Math.sin(tilt) + ly * Math.cos(tilt);
      const front = Math.sin(th) > 0, scale = 0.8 + 0.3 * (Math.sin(th) + 1) / 2;
      const kin = Math.min(1, age / 0.7), e = ease(kin);
      const dd = d * scale;
      o.screen = { x: from.x + (ox - from.x) * e, y: from.y + (oy - from.y) * e, d: from.d + (dd - from.d) * e, z: c.z, vis: 1 };
      o.orbitZ = front ? zc + 1 : zc - 1;
    }
  }

  let cardTimer = 0;
  function showCard(it) {
    const i = it.i;
    const nurse = NURSE_NAMES[(i * 5) % NURSE_NAMES.length], backup = NURSE_NAMES[(i * 5 + 3) % NURSE_NAMES.length];
    const sponsor = SPONSORS[(i * 3) % SPONSORS.length], family = FAMILY[i % FAMILY.length];
    let eta = 120 + ((i * 53) % 300);
    const fmt = s => `${Math.floor(s / 60)}:${pad(s % 60, 2)}`;
    card.innerHTML = `
      <header><b class="pc-city">${it.city}</b><span class="sim">Simulated</span><button type="button" class="pc-x" aria-label="Close">✕</button></header>
      <dl>
        <div><dt>Responding NURSE</dt><dd>${nurse} <i class="ok">fingerprint ✓ · Narcan ✓</i></dd></div>
        <div class="pc-eta"><dt>ETA</dt><dd><b>${fmt(eta)}</b><small>backup: ${backup}</small></dd></div>
        <div><dt>Sponsor</dt><dd>${sponsor} <i>texted</i></dd></div>
        <div><dt>Family</dt><dd>${family.length ? `${family.join(', ')} <i>told, by consent</i>` : '<i>not told: member’s choice</i>'}</dd></div>
      </dl>
      <button type="button" class="big-btn pc-drill">◉ Run the drill here</button>`;
    card.querySelector('.pc-x').addEventListener('click', unpick);
    card.querySelector('.pc-drill').addEventListener('click', () => { const target = it; unpick(); onDrill?.(target); });
    card.hidden = false;
    // Beside the portal, on whichever side has room.
    const w = stage.clientWidth, h = stage.clientHeight, cw = Math.min(320, w - 24);
    const right = it.screen.x + it.screen.d / 2 + 70;
    const left = right + cw > w - 12 ? Math.max(12, it.screen.x - it.screen.d / 2 - 70 - cw) : right;
    card.style.left = `${left}px`;
    card.style.top = `${Math.max(84, Math.min(h - 330, it.screen.y - 140))}px`;
    card.style.width = `${cw}px`;
    clearInterval(cardTimer);
    cardTimer = setInterval(() => { eta = Math.max(0, eta - 1); const b = card.querySelector('.pc-eta b'); if (b) b.textContent = fmt(eta); }, 1000);
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') unpick(); });

  // Drag to turn the pattern; a press that does not move is a click.
  const spot = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  field.addEventListener('pointerdown', e => {
    if (mode !== 'field' || e.button) return;
    const P = patternOf(active);
    drag = { x: e.clientX, y: e.clientY, ry: P.rot.ry, rx: P.rot.rx, moved: false };
  });
  field.addEventListener('pointermove', e => { if (mode === 'field' && !drag && e.pointerType !== 'touch') point(under(...spot(e))); });
  field.addEventListener('pointerleave', () => { if (document.activeElement !== cursor) point(null); });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 5) drag.moved = true;
    if (!drag.moved) return;
    const P = patternOf(active);
    P.rot.ry = drag.ry + dx * 0.005; P.rot.rx = Math.max(-1.4, Math.min(1.4, drag.rx + dy * 0.004));
  });
  addEventListener('pointerup', e => {
    if (!drag) return;
    const { moved } = drag; drag = null;
    if (moved) return;
    const [x, y] = spot(e);
    let it = under(x, y);
    const reach = look.autorun && onRespond ? Infinity : e.pointerType === 'touch' ? 28 : 0;
    if (!it && reach) { // a fingertip is wider than the gap between two portals; during auto-run any click counts, for the nearest one
      const near = o => Math.hypot(o.screen.x - x, o.screen.y - y) - o.screen.d / 2;
      it = order.filter(o => o.screen.vis > 0.25 && near(o) < reach).sort((p, q) => near(p) - near(q))[0];
    }
    if (it) pick(it); else unpick();
  });
  addEventListener('pointercancel', () => { drag = null; });

  // ── The AIs' words on a portal: it comes forward, large enough to read, says it, and goes back to its place ──
  let talker = null, shove = null;
  const front = () => order.filter(o => o.screen.vis > 0.5 && !o.orbit && o.screen.x > W * 0.12 && o.screen.x < W * 0.88 && o.screen.y > 90 && o.screen.y < H - 110)
    .map(o => [o, o.screen.d - Math.hypot(o.screen.x - W * 0.52, o.screen.y - H * 0.42) * 0.35]).sort((a, b) => b[1] - a[1])[0]?.[0];
  /** Write `text` on a portal. Returns false when there is none to write on (a puzzle's pieces are left alone). */
  function speak(text, { seconds = 10, color = '#fff' } = {}) {
    if (mode !== 'field' || picked || !text || isJig(active)) return false;
    const it = talker?.it ?? front(); if (!it) return false;
    const now = performance.now(); stage.classList.remove('is-reveal'); stage.classList.add('is-speaking');
    talker = { it, text: String(text), color, from: talker ? now - 700 : now, until: now + seconds * 1000, d: Math.min(Math.max(250, 215 + text.length * 1.35), Math.min(W * 0.86, H * 0.52)), x: it.screen.x, y: it.screen.y, lines: null };
    return true;
  }
  const lift = (now, from, until) => ease(Math.max(0, Math.min(1, (now - from) / 700, (until - now) / 700)));
  function talk(now) {
    const { it, d, from, until } = talker;
    if (now >= until) { it.orbitZ = null; talker = null; stage.classList.remove('is-speaking'); return; }
    const k = talker.k = lift(now, from, until), s = it.screen, gap = d / 2 + 20, small = W <= 820;
    const x = small ? W / 2 : Math.max(gap, Math.min(W - gap - (H > 560 ? W * 0.2 : 0), talker.x)), y = small ? H * 0.42 : Math.max(gap + 66, Math.min(H - gap - 90, talker.y));
    it.screen = { x: s.x + (x - s.x) * k, y: s.y + (y - s.y) * k, d: s.d + (d - s.d) * k, z: 1, vis: Math.max(s.vis, k) }; it.orbitZ = 20;
  }
  function words(it, d) {
    const k = talker.k ?? 0, alpha = g.globalAlpha, font = px => `${px}px "Sedgwick Ave Display", cursive`; if (k < 0.05) return;
    g.globalAlpha = alpha * k * 0.84; g.fillStyle = '#0a0604'; shapeAtMiddle(it.shape, d * 0.97); g.fill();
    if (!talker.lines) { // the largest letters that fit the middle of the shape
      const room = talker.d * ({ square: 0.8, puzzle: 0.56, pentagon: 0.58 }[it.shape] ?? 0.68); let px = talker.d * 0.24, lines;
      do { px *= 0.94; g.font = font(px); lines = linesOf(g, talker.text, room); } while (px > 13 && (lines.length * px * 1.04 > room || lines.some(l => g.measureText(l).width > room)));
      Object.assign(talker, { lines, px });
    }
    g.globalAlpha = alpha * ease(Math.max(0, (k - 0.4) / 0.6)); g.scale(d / talker.d, d / talker.d); g.font = font(talker.px); g.fillStyle = talker.color; g.textAlign = 'center'; g.textBaseline = 'middle';
    let left = Math.max(0, Math.floor((last - talker.from - 450) / 26)); if (reduce) left = 1e4;
    talker.lines.forEach((l, i) => { if (left > 0) { const w = g.measureText(l).width; g.textAlign = 'left'; g.fillText(l.slice(0, left), -w / 2, (i - (talker.lines.length - 1) / 2) * talker.px * 1.04); left -= l.length; } });
    g.globalAlpha = alpha;
  }
  /** Slide the front portal x, y pixels; it drifts home by itself. */
  function nudge(x, y) { const it = front(); if (it) shove = { it, x, y, from: performance.now(), until: performance.now() + 12000 }; }
  function push(now) {
    if (now >= shove.until) { shove = null; return; }
    const k = lift(now, shove.from, shove.until), s = shove.it.screen, r = s.d / 2;
    shove.it.screen = { ...s, x: Math.max(r, Math.min(W - r, s.x + shove.x * k)), y: Math.max(r, Math.min(H - r, s.y + shove.y * k)), vis: Math.max(s.vis, k) };
  }

  /** While a film covers the page, nothing here is worked out or drawn; then it goes on where it was. */
  function rest(on) {
    mode = on ? 'rest' : 'field'; unpick(); point(null);
    if (!on) { const gone = performance.now() - restFrom; stepAt += gone; swayFrom += gone; blendStart += gone; if (talker) { talker.it.orbitZ = null; talker = null; stage.classList.remove('is-speaking'); } } else restFrom = performance.now();
  }
  let restFrom = 0;

  function shuffle() {
    items.forEach(it => { it.img = 1 + Math.floor(Math.random() * IMAGES); });
    family += 1; sceneNo += 1;
    dress();
    boost = 9; setTimeout(() => { boost = 1; }, 600);
  }

  measure();
  new ResizeObserver(measure).observe(stage);
  dress();
  raf = requestAnimationFrame(frame);
  scheduleReveal();

  return {
    /** What is on screen now, for the zoom and fit panel: only circles whose middle is inside the stage. */
    stats() {
      return { total: patternOf(active).n, list: items.filter(it => it.on && it.screen.vis > 0.25 && it.screen.x > 0 && it.screen.x < W && it.screen.y > 0 && it.screen.y < H).map(it => it.screen) };
    },
    items, speak, nudge, rest, shuffle, setLook, unpick, pick,
    /** How close the pattern is right now, the sway included: 1 = its usual size. */
    get zoom() { return close * swing; },
    get pattern() { return active; },
    get show() { return { ...show, step, of: steps.length }; },
    get calm() { return calm; },
    get paused() { return paused; },
    pause(v = !paused) { paused = v; return paused; },
    stop() { cancelAnimationFrame(raf); clearTimeout(revealTimer); clearTimeout(revealEnd); },
  };
}
