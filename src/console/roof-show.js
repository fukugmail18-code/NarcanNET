// When the houses are sunk (the sink key, or the console's own lift), the city turns into the console:
//   1  The six black roofs of the block nearest you rise off the ground and turn inside out, and the console's glass
//      boxes come out of them, each from its own roof.
//   2  The other roofs slide together into a wall of glass screens, each showing the city round its own house, and the
//      wall sweeps along until the screen with the active overdose is in the middle.
// Raised again, the wall goes and the boxes stay. Drawn over the city as page elements, so the boxes stay real,
// readable and clickable. With motion off it all jumps straight to the end.
import { HOME } from './logic.js';

const ORDER = ['spo2', 'bpm', 'answer', 'ask', 'ready', 'route']; // which box comes out of which of the six roofs

/** `box` is the .console element, `od` the overdose's home. */
export function createRoofShow(box, { quiet, od }) {
  const layer = document.createElement('div');
  layer.className = 'roof-show';
  layer.setAttribute('aria-hidden', 'true');
  box.append(layer);
  const blockFigure = box.querySelector('.block'), canvas = box.querySelector('.philly');
  let mode = 'up', started = 0, wall = null, screens = [], tiles = [], found = false;
  const panels = () => ORDER.map(n => box.querySelector(`.panel.${n}`)).filter(Boolean);
  const local = r => { const b = box.getBoundingClientRect(); return { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height }; };
  const still = () => quiet.matches;
  const run = (el, frames, options) => (still() ? (Object.assign(el.style, frames.at(-1)), null) : el.animate(frames, { fill: 'forwards', easing: 'cubic-bezier(.2,.8,.2,1)', ...options }));

  /** A roof as a tile over the canvas: its box, and its shape inside the box as a clip-path. */
  function roofTile(city, home, kind) {
    const c = city.roofCorners(home), xs = c.map(p => p[0]), ys = c.map(p => p[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
    const at = local(canvas.getBoundingClientRect());
    const shape = `polygon(${c.map(([x, y]) => `${(((x - x0) / w) * 100).toFixed(1)}% ${(((y - y0) / h) * 100).toFixed(1)}%`).join(',')})`;
    const tile = document.createElement('div');
    tile.className = `roof-tile ${kind}`;
    tile.innerHTML = '<div class="roof-turn"><div class="roof-face roof-top"></div><div class="roof-face roof-under"></div></div>';
    Object.assign(tile.style, { left: `${at.x + x0}px`, top: `${at.y + y0}px`, width: `${w}px`, height: `${h}px` });
    tile.querySelectorAll('.roof-face').forEach(f => { f.style.clipPath = shape; });
    layer.append(tile);
    return { tile, home, x: at.x + x0, y: at.y + y0, w, h, shape };
  }

  /** The block nearest the bottom of the picture whose six roofs are all in sight. */
  function nearestBlock(city) {
    const r = canvas.getBoundingClientRect();
    let best = null, bestY = -Infinity;
    city.plan.blocks.forEach((b, i) => {
      const six = city.plan.homes.slice(i * 6, i * 6 + 6);
      const pts = six.flatMap(h => city.roofCorners(h));
      if (six.includes(od) || pts.some(([x, y]) => x < 8 || y < 8 || x > r.width - 8 || y > r.height - 8)) return;
      const y = pts.reduce((a, p) => a + p[1], 0) / pts.length;
      if (y > bestY) { bestY = y; best = six; }
    });
    return best;
  }

  function down(city) {
    mode = 'down'; started = performance.now(); found = false;
    const six = nearestBlock(city);
    if (!six) return;
    const boxes = panels();
    // 1 the boxes go back into their roofs, and come out again turned inside out.
    tiles = six.map((home, i) => roofTile(city, home, 'console-roof'));
    tiles.forEach(({ tile, w, h }, i) => {
      const target = boxes[i] && local(boxes[i].getBoundingClientRect());
      run(tile, [{ transform: 'translateY(0)' }, { transform: `translateY(${-Math.max(24, h * 0.6)}px)` }], { duration: 600, delay: 150 + i * 90 });
      run(tile.firstChild, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }], { duration: 650, delay: 800 + i * 90, easing: 'cubic-bezier(.5,0,.3,1.2)' });
      if (!target) return;
      const fly = run(tile, [
        { left: tile.style.left, top: `${parseFloat(tile.style.top) - Math.max(24, h * 0.6)}px`, width: `${w}px`, height: `${h}px`, transform: 'none', opacity: 1 },
        { left: `${target.x}px`, top: `${target.y}px`, width: `${target.w}px`, height: `${target.h}px`, transform: 'none', opacity: 0.0 },
      ], { duration: 700, delay: 1500 + i * 90 });
      boxes[i].classList.add('from-roof');
      const show = () => { boxes[i].classList.remove('from-roof'); boxes[i].classList.add('out-of-roof'); };
      if (fly) fly.finished.then(show, show); else show();
    });
    // 2 the other roofs slide together into the wall of screens.
    later(() => buildWall(city, six), still() ? 0 : 2100);
  }

  const timers = new Set();
  const later = (fn, ms) => { if (!ms) return fn(); const t = setTimeout(() => { timers.delete(t); if (mode === 'down') fn(); }, ms); timers.add(t); };

  function buildWall(city, six) {
    const r = canvas.getBoundingClientRect(), at = local(r), phone = r.width < 700;
    const cols = phone ? 5 : 8, rows = 3, count = cols * rows;
    // The roofs nearest the middle of the picture, the overdose's always among them.
    const others = city.plan.homes.filter(h => !six.includes(h) && h !== od).map(h => {
      const c = city.roofCorners(h), x = c.reduce((a, p) => a + p[0], 0) / 4, y = c.reduce((a, p) => a + p[1], 0) / 4;
      return { h, d: Math.hypot(x - r.width / 2, y - r.height / 2), inside: x > 0 && y > 0 && x < r.width && y < r.height };
    }).filter(o => o.inside).sort((a, b) => a.d - b.d).slice(0, count - 1).map(o => o.h);
    const homes = [...others];
    const odSlot = cols - 3 + cols; // near the far end of the middle row: the sweep has to travel to it
    homes.splice(Math.min(odSlot, homes.length), 0, od);
    const frame = document.createElement('div');
    frame.className = 'screen-frame';
    Object.assign(frame.style, { left: `${at.x}px`, top: `${at.y}px`, width: `${at.w}px`, height: `${at.h}px` });
    wall = document.createElement('div');
    wall.className = 'screen-wall';
    frame.append(wall);
    layer.append(frame);
    const gap = Math.max(8, at.w * 0.012), tileW = (at.w * (phone ? 0.42 : 0.27)), tileH = Math.min(tileW * 0.62, (at.h - gap * (rows + 1)) / rows);
    const x0 = gap * 2, y0 = Math.min(at.h - rows * (tileH + gap) - gap, (at.h - (rows * tileH + (rows - 1) * gap)) / 2 + at.h * 0.07);
    screens = homes.map((home, n) => {
      const t = roofTile(city, home, 'wall-roof'), col = n % cols, row = Math.floor(n / cols);
      wall.append(t.tile);
      t.tile.style.left = `${t.x - at.x}px`; t.tile.style.top = `${t.y - at.y}px`;
      const screen = document.createElement('canvas');
      screen.className = 'screen-picture';
      t.tile.querySelector('.roof-under').append(screen);
      if (home === od) { t.tile.classList.add('screen-od'); t.tile.querySelector('.roof-under').insertAdjacentHTML('beforeend', '<span class="screen-label">Active O.D.</span>'); }
      const goal = { left: `${x0 + col * (tileW + gap)}px`, top: `${y0 + row * (tileH + gap)}px`, width: `${tileW}px`, height: `${tileH}px` };
      const delay = still() ? 0 : n * 35;
      run(t.tile, [{ left: t.tile.style.left, top: t.tile.style.top, width: `${t.w}px`, height: `${t.h}px` }, goal], { duration: 900, delay });
      // The roof's diamond opens out into a rounded screen as it lands, then turns over.
      t.tile.querySelectorAll('.roof-face').forEach(f => run(f, [{ clipPath: t.shape }, { clipPath: 'inset(0 round 18px)' }], { duration: 900, delay }));
      run(t.tile.firstChild, [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(180deg)' }], { duration: 700, delay: 900 + delay, easing: 'cubic-bezier(.5,0,.3,1.2)' });
      return { ...t, screen, col, row };
    });
    // The sweep: along the wall until the overdose's screen is in the middle.
    const odScreen = screens.find(s => s.home === od);
    const shift = odScreen ? at.w / 2 - (x0 + odScreen.col * (tileW + gap) + tileW / 2) : 0;
    const sweep = run(wall, [{ transform: 'translateX(0)' }, { transform: `translateX(${Math.min(0, shift) - 24}px)`, offset: 0.85 }, { transform: `translateX(${Math.min(0, shift)}px)` }],
      { duration: 2600, delay: 1900, easing: 'cubic-bezier(.45,0,.2,1)' });
    const mark = () => { found = true; odScreen?.tile.classList.add('found'); };
    if (sweep) sweep.finished.then(mark, mark); else mark();
  }

  function up() {
    mode = 'up';
    timers.forEach(clearTimeout); timers.clear();
    panels().forEach(p => p.classList.remove('from-roof', 'out-of-roof'));
    const gone = [...layer.children];
    gone.forEach(el => { const a = run(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 }); if (a) a.finished.then(() => el.remove(), () => el.remove()); else el.remove(); });
    wall = null; screens = []; tiles = [];
  }

  return {
    /** After each frame of the city: `sunk` is whether the houses are down. */
    update(city, built, sunk) {
      if (!city) return;
      if (sunk && mode === 'up' && built <= 0.11) down(city);
      else if (!sunk && mode === 'down') up();
      // Each screen shows the city round its own house, live.
      if (screens.length) {
        const r = canvas.getBoundingClientRect(), k = canvas.width / Math.max(1, r.width);
        for (const s of screens) {
          const c = city.roofCorners(s.home), cx = c.reduce((a, p) => a + p[0], 0) / 4, cy = c.reduce((a, p) => a + p[1], 0) / 4;
          const w = s.screen.clientWidth, h = s.screen.clientHeight;
          if (!w || !h) continue;
          if (s.screen.width !== Math.round(w * 1.5)) { s.screen.width = Math.round(w * 1.5); s.screen.height = Math.round(h * 1.5); }
          const sw = r.width * 0.3, sh = sw * (h / w);
          s.screen.getContext('2d').drawImage(canvas, (cx - sw / 2) * k, (cy - sh / 2) * k, sw * k, sh * k, 0, 0, s.screen.width, s.screen.height);
        }
      }
    },
    get found() { return found; },
    stop() { timers.forEach(clearTimeout); layer.remove(); },
  };
}

export const ROOF = HOME;
