// AI Sentry Mode: when the console comes into view the houses stay underground and a wall of thick glass screens
// stands over the city, one for every part of Philadelphia and Delaware County, each a live feed of the city. The AI
// scans them all at once while our view slides sideways, then hops up and over through three stacked sets of
// screens, restless, like a camera searching; the bend of the wall follows the view, so it is we who move.
// One screen finds the overdose: it shimmers baby blue, yellow, red, then it and the screen below it melt into one
// card: the anonymous user above, the nearest nurse below. The other screens fall away and the houses rise.
// With motion off it jumps straight to the found card.

const AREAS = [
  ['Kensington', 'North Philly'], ['Fishtown', 'River Wards'], ['Port Richmond', 'River Wards'], ['Frankford', 'Northeast'],
  ['Germantown', 'Northwest'], ['Manayunk', 'Northwest'], ['Strawberry Mansion', 'North Philly'],
  ['Upper Darby', 'Delco'], ['Chester', 'Delco'], ['Media', 'Delco'], ['Darby', 'Delco'], ['Norwood', 'Delco'],
  ['Havertown', 'Delco'], ['Drexel Hill', 'Delco'],
  ['Center City', 'Downtown'], ['Point Breeze', 'South Philly'], ['Grays Ferry', 'South Philly'], ['West Philly', 'University City'],
  ['Hunting Park', 'North Philly'], ['Tioga', 'North Philly'], ['Olney', 'North Philly'],
  ['Ridley', 'Delco'], ['Folcroft', 'Delco'], ['Sharon Hill', 'Delco'], ['Lansdowne', 'Delco'], ['Yeadon', 'Delco'],
  ['Mayfair', 'Northeast'], ['Bridesburg', 'River Wards'],
  ['Roxborough', 'Northwest'], ['Brewerytown', 'North Philly'], ['Nicetown', 'North Philly'],
  ['Glenolden', 'Delco'], ['Collingdale', 'Delco'], ['Prospect Park', 'Delco'],
];
// Three sets of four rows, stacked; each set has the cameras in its own order. The view starts in the bottom set and
// climbs to the top one, where it lands on Kensington.
const COLS = 7, SET_ROWS = 4, SETS = 3, ROWS = SET_ROWS * SETS;
const FOUND = { col: 5, row: 1 }; // Kensington is placed here, in the top set: the screen the AI lands on
// The climb, in screens (column, row, counted from the top left): a slide sideways along the bottom set, then hops:
// up, up, one left, up two to the right, up, up, one right, then up three to the right onto Kensington.
const SLIDE = [[0.9, 10.2], [2.6, 9.9]];
const HOPS = [[2.6, 9], [2.6, 8], [1.6, 8], [3.6, 6], [3.6, 5], [3.6, 4], [4.6, 4], [5, 1]];
const SLIDE_MS = 2000, HOP_MS = 360, REST_MS = 250;
const rand = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const PERSON = `<svg viewBox="0 0 120 150" class="anon-figure" aria-hidden="true">
  <defs><linearGradient id="anon-fig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FE3FF"/><stop offset="1" stop-color="#3B82F6"/></linearGradient></defs>
  <g fill="none" stroke="url(#anon-fig)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M60 14c-12 0-20 9-20 22 0 9 3 16 8 21 3 3 7 5 12 5s9-2 12-5c5-5 8-12 8-21 0-13-8-22-20-22z"/>
    <path d="M50 60v10c0 3-2 5-5 6L26 83c-9 3-14 10-15 19l-3 40"/><path d="M70 60v10c0 3 2 5 5 6l19 7c9 3 14 10 15 19l3 40"/>
    <path d="M30 104l2 38M90 104l-2 38M42 92c6 5 12 7 18 7s12-2 18-7"/><path d="M34 128h52" stroke-dasharray="3 5" opacity=".6"/>
  </g>
  <g stroke="#9FE3FF" stroke-width="1" opacity=".55"><path d="M8 40h18M94 40h18M60 2v8"/><circle cx="60" cy="36" r="30" fill="none" stroke-dasharray="2 6"/></g>
</svg>`;
const PRINT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 10a6 6 0 0 1 12 0v3"/><path d="M9 10a3 3 0 0 1 6 0v4a6 6 0 0 1-1.5 4"/><path d="M12 10v5a7 7 0 0 1-2 4.5"/><path d="M6 13.5a9 9 0 0 0 1 4.5"/><path d="M18 16a8 8 0 0 1-1 3"/></svg>';

/**
 * `box` is the .console element. `onFound()` is called as the two screens become one (raise the alert, raise the
 * houses); `press()` and `letGo()` drive the console's own thumbprint, so the card's pad is the same pad.
 */
export function createSentry(box, { quiet, onFound, press, letGo }) {
  const figure = box.querySelector('.block'), canvas = box.querySelector('.philly');
  const stage = document.createElement('div');
  stage.className = 'sentry';
  stage.innerHTML = `
    <p class="sentry-title" aria-hidden="true"><span class="sentry-dot"></span>AI Sentry Mode<small>Scanning every camera in Philadelphia and Delaware County</small></p>
    <div class="sentry-view"><div class="sentry-track"></div></div>
    <p class="sentry-status" role="status"></p>`;
  figure.append(stage);
  const view = stage.querySelector('.sentry-view'), track = stage.querySelector('.sentry-track'), status = stage.querySelector('.sentry-status');
  let mode = 'waiting', tiles = [], merged = null, size = null;
  const anims = new Set(), timers = new Set();
  const still = () => quiet.matches;
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, still() ? 0 : ms); timers.add(t); };
  const play = (el, frames, options) => {
    if (still()) { Object.assign(el.style, frames.at(-1)); return null; }
    const a = el.animate(frames, { fill: 'forwards', ...options });
    anims.add(a); a.finished.then(() => anims.delete(a), () => anims.delete(a));
    return a;
  };

  // ---- the wall: a grid of screens bent gently towards us, the middle nearest.
  function layout() {
    const w = view.clientWidth, h = view.clientHeight, phone = w < 700;
    const tw = phone ? w * 0.72 : Math.min(500, w * 0.36), th = tw * 0.64, gap = Math.max(14, tw * 0.06);
    const width = COLS * tw + (COLS - 1) * gap, height = ROWS * th + (ROWS - 1) * gap;
    return { w, h, tw, th, gap, width, height, phone };
  }
  function place(tile, col, row) {
    const { tw, th, gap } = size;
    Object.assign(tile.style, { left: `${col * (tw + gap)}px`, top: `${row * (th + gap)}px`, width: `${tw}px`, height: `${th}px` });
  }
  // The bend follows the view, not the wall: the screen in the middle of the view faces us, and screens towards the
  // edges of the view turn away and sit further back. As the view moves, the bend moves with it, so it is we who move.
  function bend(t) {
    const { tw, th, gap, w, h } = size;
    const d = Math.max(-2, Math.min(2, (t.col * (tw + gap) + tw / 2 - cam.x) / (w * 0.6)));
    const e = Math.max(-2, Math.min(2, (t.row * (th + gap) + th / 2 - cam.y) / (h * 0.75)));
    return `translateZ(${(-(Math.abs(d) ** 1.6) * tw * 0.55 - (Math.abs(e) ** 1.6) * th * 0.4).toFixed(1)}px) rotateY(${(-d * 16).toFixed(2)}deg) rotateX(${(e * 9).toFixed(2)}deg)`;
  }
  function aim() {
    track.style.transform = `translate3d(${(size.w / 2 - cam.x).toFixed(1)}px, ${(size.h / 2 - cam.y).toFixed(1)}px, 0)`;
    for (const t of tiles) t.tile.style.transform = bend(t);
  }
  // The cameras in a mixed order for each set, the same every visit.
  function shuffled(seed) {
    return AREAS.map((a, i) => [rand(i * 7.3 + seed * 31.1), a]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  }
  function build() {
    size = layout();
    Object.assign(track.style, { width: `${size.width}px`, height: `${size.height}px` });
    const order = [];
    for (let s = 0; s < SETS; s++) {
      const set = shuffled(s + 1).filter(a => a[0] !== 'Kensington' && a[0] !== 'Fishtown');
      if (s === 0) {
        // Kensington goes where the AI will land, Fishtown under it.
        const at = FOUND.row * COLS + FOUND.col;
        set.splice(at, 0, ['Kensington', 'North Philly']);
        set.splice(at + COLS, 0, ['Fishtown', 'River Wards']);
      }
      order.push(...set.slice(0, COLS * SET_ROWS));
    }
    tiles = order.map(([name, part], n) => {
      const col = n % COLS, row = Math.floor(n / COLS), code = String(n + 1).padStart(2, '0');
      const tile = document.createElement('div');
      tile.className = 'sentry-tile';
      tile.style.setProperty('--scan-delay', `${(-rand(n) * 3.2).toFixed(2)}s`);
      tile.style.setProperty('--scan-time', `${(2.4 + rand(n + 9) * 1.6).toFixed(2)}s`);
      tile.innerHTML = `<canvas class="sentry-feed"></canvas><span class="sentry-glass"></span><span class="sentry-scan"></span>
        <span class="sentry-code">CAM-${code}<span class="sentry-long"> &nbsp;${part.toUpperCase()}</span></span><span class="sentry-live"><span class="sentry-long">AI SENTRY · </span>LIVE</span>
        <span class="sentry-name">${name}</span><span class="sentry-sub">${rand(n + 3) > 0.5 ? 'No alerts' : 'Clear'} · ${Math.round(2 + rand(n + 5) * 40)} people in view</span>`;
      place(tile, col, row);
      track.append(tile);
      // Each screen watches its own part of the city: a crop of the live picture, at its own spot and zoom.
      return { tile, col, row, name, feed: tile.querySelector('.sentry-feed'), fx: 0.12 + rand(n * 3 + 1) * 0.76, fy: 0.15 + rand(n * 3 + 2) * 0.7, zoom: 0.2 + rand(n * 3 + 4) * 0.22 };
    });
  }

  // Where the track sits so that a point on it (x, y) is at the middle of the view.
  let cam = { x: 0, y: 0 }, raf = 0;
  const centre = (x, y, scale = 1) => `translate3d(${(size.w / 2 - x * scale).toFixed(1)}px, ${(size.h / 2 - y * scale).toFixed(1)}px, 0) scale(${scale})`;

  function start() {
    mode = 'scanning';
    build();
    stage.classList.add('on');
    status.textContent = 'AI Sentry Mode: scanning every camera in Philadelphia and Delaware County.';
    const { tw, th, gap } = size, target = tiles.find(t => t.col === FOUND.col && t.row === FOUND.row);
    const at = ([c, r]) => ({ x: c * (tw + gap) + tw / 2, y: r * (th + gap) + th / 2 });
    const end = at([FOUND.col, FOUND.row]);
    if (still()) { cam = end; aim(); shimmer(target); return; }
    // The view: two seconds sliding sideways along the bottom set, then quick hops up and over, resting a beat on
    // each screen, never quite still, landing on the found screen.
    const stops = [at(SLIDE[1]), ...HOPS.slice(0, -1).map(at), end];
    const t0 = performance.now(), total = SLIDE_MS + stops.length * (HOP_MS + REST_MS) - REST_MS;
    const ease = k => k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
    let last = { ...at(SLIDE[0]) }, lean = { x: 0, y: 0 };
    const frame = now => {
      const ms = now - t0;
      let p;
      if (ms < SLIDE_MS) {
        const a = at(SLIDE[0]), b = stops[0], k = ms / SLIDE_MS;
        p = { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k + Math.sin(ms / 170) * th * 0.03 };
      } else {
        const m = ms - SLIDE_MS, i = Math.min(stops.length - 1, Math.floor(m / (HOP_MS + REST_MS)));
        const into = m - i * (HOP_MS + REST_MS), a = i === 0 ? stops[0] : stops[i - 1], b = i === 0 ? stops[0] : stops[i];
        const k = ease(Math.min(1, into / HOP_MS));
        // A little overshoot and settle at the end of each hop, and a small restless drift while resting.
        const over = Math.sin(Math.min(1, into / (HOP_MS + REST_MS)) * Math.PI) * 0.06 * (1 - k * 0.5);
        const fid = i === stops.length - 1 && into > HOP_MS ? 0 : 1;
        p = { x: a.x + (b.x - a.x) * (k + over) + Math.sin(ms / 97) * tw * 0.012 * fid, y: a.y + (b.y - a.y) * (k + over) + Math.cos(ms / 113) * th * 0.015 * fid };
      }
      // The view leans into the way it is moving, like a head turning, and straightens up when it stops.
      const vx = (p.x - last.x) / tw, vy = (p.y - last.y) / th;
      lean = { x: lean.x * 0.8 + Math.max(-4, Math.min(4, vx * 60)) * 0.2, y: lean.y * 0.8 + Math.max(-4, Math.min(4, vy * 60)) * 0.2 };
      view.style.transform = `rotateY(${lean.x.toFixed(2)}deg) rotateX(${(-lean.y).toFixed(2)}deg)`;
      last = p; cam = p; aim();
      if (ms < total + 200) raf = requestAnimationFrame(frame);
      else { cam = end; aim(); view.style.transform = ''; raf = 0; shimmer(target); }
    };
    raf = requestAnimationFrame(frame);
  }

  function shimmer(target) {
    mode = 'found';
    status.textContent = 'Overdose detected in Kensington.';
    target.tile.classList.add('alarm');
    later(() => merge(target), 1900);
  }

  function merge(target) {
    const below = tiles.find(t => t.col === target.col && t.row === target.row + 1);
    const { tw, th, gap } = size;
    // The two screens close the gap between them, and the line between them goes.
    play(target.tile, [{ transform: target.tile.style.transform }, { transform: `${target.tile.style.transform} translateY(${gap / 2}px)` }], { duration: 420, easing: 'cubic-bezier(.6,0,.4,1)' });
    play(below.tile, [{ transform: below.tile.style.transform }, { transform: `${below.tile.style.transform} translateY(${-gap / 2}px)` }], { duration: 420, easing: 'cubic-bezier(.6,0,.4,1)' });
    later(() => {
      merged = document.createElement('div');
      merged.className = 'sentry-merged';
      merged.innerHTML = `
        <section class="merged-anon">
          <header><span class="merged-tag">ANON USER</span><span class="merged-live">KENSINGTON · LIVE</span></header>
          <div class="merged-person">${PERSON}
            <dl><div><dt>Age</dt><dd>34</dd></div><div><dt>DOB</dt><dd>10/10/1991</dd></div>
            <div><dt>Location</dt><dd>Kensington Ave &amp; E Allegheny Ave</dd></div>
            <div><dt>State</dt><dd class="merged-unresp">Unresponsive</dd></div></dl>
          </div>
        </section>
        <section class="merged-nurse">
          <header><span class="merged-tag nurse">NURSE · NaughtyNurse</span><span class="merged-live">NEAREST</span></header>
          <dl><div><dt>Narcan</dt><dd class="merged-doses">2 doses</dd></div><div><dt>Location</dt><dd>Tasker St &amp; S 9th St</dd></div>
          <div><dt>From O.D.</dt><dd>0.9 mi</dd></div><div><dt>Fingerprint</dt><dd class="merged-print-state">Not validated</dd></div></dl>
          <button type="button" class="merged-print" aria-label="Hold for one second to validate your fingerprint">${PRINT}<span>Hold</span></button>
        </section>`;
      // On a phone the joined screen is wider than a tile, so everything on it can be read; it grows to fit its words.
      const wide = size.phone ? Math.max(tw, size.w * 0.9) : tw;
      Object.assign(merged.style, { left: `${parseFloat(target.tile.style.left) + (tw - wide) / 2}px`, top: target.tile.style.top, width: `${wide}px`,
        [size.phone ? 'minHeight' : 'height']: `${th * 2 + gap}px`, transform: target.tile.style.transform });
      merged.classList.toggle('phone', size.phone);
      track.append(merged);
      target.tile.classList.add('gone'); below.tile.classList.add('gone');
      play(merged, [{ opacity: 0, filter: 'brightness(2)' }, { opacity: 1, filter: 'none' }], { duration: 450 });
      const pad = merged.querySelector('.merged-print');
      pad.addEventListener('pointerdown', e => { e.preventDefault(); pad.setPointerCapture?.(e.pointerId); press(); });
      pad.addEventListener('pointerup', letGo); pad.addEventListener('pointercancel', letGo);
      pad.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(); } });
      pad.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') letGo(); });
      sync();
      onFound();
      // The rest of the wall falls away as the houses rise, and the card comes forward to the right of the city.
      tiles.filter(t => t !== target && t !== below).forEach((t, i) =>
        play(t.tile, [{ opacity: 1 }, { opacity: 0, transform: `${t.tile.style.transform} translateY(${60 + rand(i) * 80}px) scale(.9)` }],
          { duration: 700, delay: 500 + rand(i + 50) * 500, easing: 'cubic-bezier(.5,0,.75,0)' }));
      const v = view.getBoundingClientRect(), cw = merged.offsetWidth || tw, ch = merged.offsetHeight || th * 2;
      const scale = Math.min(1.25, (v.height * 0.88) / ch, size.phone ? (v.width * 0.94) / cw : 9);
      const cx = parseFloat(merged.style.left) + cw / 2, cy = parseFloat(merged.style.top) + ch / 2;
      const x = size.phone ? cx : cx - (size.w * 0.3) / scale;
      play(track, [{ transform: getComputedStyle(track).transform }, { transform: centre(x, cy, scale) }], { duration: 1400, delay: 600, easing: 'cubic-bezier(.3,.9,.3,1)' });
      stage.classList.add('merged');
      mode = 'merged';
      status.textContent = 'Overdose in Kensington. Nearest nurse: 0.9 miles away. Hold the fingerprint pad to respond.';
    }, 440);
  }

  // The card reads the console's own state: the doses switch, and the thumbprint.
  function sync() {
    if (!merged) return;
    const doses = box.querySelector('.glass-switch')?.getAttribute('aria-checked') !== 'false';
    merged.querySelector('.merged-doses').textContent = doses ? '2 doses' : 'None';
    const state = box.dataset.ready || 'idle', ok = state === 'verified';
    merged.querySelector('.merged-print-state').textContent = ok ? 'Validated' : state === 'scanning' ? 'Reading…' : 'Not validated';
    merged.classList.toggle('verified', ok);
    merged.querySelector('.merged-print span').textContent = ok ? 'Ready' : state === 'scanning' ? 'Reading' : 'Hold';
  }
  const watch = new MutationObserver(sync);
  watch.observe(box, { attributes: true, attributeFilter: ['data-ready', 'aria-checked'], subtree: true });

  // ---- the feeds: every screen redraws its own part of the city from the live picture, a few screens a frame.
  let turn = 0;
  function feed() {
    if (!tiles.length || !canvas.width) return;
    const k = canvas.width, kh = canvas.height;
    const { tw, th, gap, w: vw, h: vh } = size;
    const live = tiles.filter(t => !t.tile.classList.contains('gone') && Math.abs(t.col * (tw + gap) + tw / 2 - cam.x) < vw / 2 + tw && Math.abs(t.row * (th + gap) + th / 2 - cam.y) < vh / 2 + th);
    if (!live.length) return;
    const n = still() ? live.length : Math.min(live.length, 10);
    for (let i = 0; i < n; i++) {
      const t = live[(turn + i) % live.length], c = t.feed, w = c.clientWidth, h = c.clientHeight;
      if (!w || !h) continue;
      // Drawn at the screen's own sharpness (up to twice its size on a fine screen), so the picture is crisp, not soft.
      const sharp = Math.min(2, window.devicePixelRatio || 1);
      if (c.width !== Math.round(w * sharp)) { c.width = Math.round(w * sharp); c.height = Math.round(h * sharp); }
      const sw = k * t.zoom, sh = sw * (h / w);
      const sx = Math.max(0, Math.min(k - sw, t.fx * k - sw / 2)), sy = Math.max(0, Math.min(kh - sh, t.fy * kh - sh / 2));
      c.getContext('2d').drawImage(canvas, sx, sy, sw, sh, 0, 0, c.width, c.height);
    }
    turn += n;
  }

  return {
    /** After each frame of the city. Starts the scan once the streets are lit and the console is in view. */
    update(city, built) {
      if (mode === 'waiting' && built >= 0.095) start();
      if (mode !== 'waiting') feed();
    },
    get mode() { return mode; },
    stop() { cancelAnimationFrame(raf); anims.forEach(a => a.cancel()); timers.forEach(clearTimeout); watch.disconnect(); stage.remove(); },
  };
}
