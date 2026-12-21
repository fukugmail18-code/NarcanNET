/**
 * Zoom and fit: − and + on the dock, and a small panel with zoom, circle size and how many, that says what is on
 * screen right now and whether the circles fit: gaps, just right, or overlapping. "Fit for me" finds the largest size
 * that does not overlap. Also: + and − keys, 0 for 100%, and pinch or Ctrl + wheel over the stage.
 */
import './fit.css';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

/**
 * How tightly circles sit. list = [{x, y, d, z}] on screen. Only circles at a similar depth are compared, since one
 * passing in front of another is not a bad fit. room: 1 = touching, under 1 = overlapping, over 1 = gaps.
 */
export function fitOf(list) {
  const sizes = list.map(a => a.d).sort((a, b) => a - b);
  const rooms = [];
  for (const a of list) {
    let near = Infinity;
    for (const b of list) {
      if (a === b || Math.abs(a.z - b.z) > 0.25) continue;
      near = Math.min(near, Math.hypot(a.x - b.x, a.y - b.y) / ((a.d + b.d) / 2 || 1));
    }
    if (near < Infinity) rooms.push(near);
  }
  rooms.sort((a, b) => a - b);
  const room = rooms.length ? rooms[Math.floor(rooms.length * 0.25)] : 1;
  return { on: list.length, typical: Math.round(sizes[sizes.length >> 1] ?? 0), largest: Math.round(sizes.at(-1) ?? 0), room, word: wordFor(room) };
}
const wordFor = room => (room < 0.85 ? 'Overlapping' : room > 1.25 ? 'Room to spare' : 'Fits right');

export function mountFit({ stage, dock, portals, store }) {
  const bar = document.createElement('div');
  bar.className = 'fit-bar';
  bar.innerHTML = `<button type="button" data-z="-1" aria-label="Zoom out">−</button>
    <button type="button" class="fit-now" aria-expanded="false" aria-controls="fit-panel" aria-label="Zoom, size and how many">100%</button>
    <button type="button" data-z="1" aria-label="Zoom in">+</button>`;
  dock.prepend(bar);
  const panel = document.createElement('div');
  panel.className = 'fit-panel'; panel.id = 'fit-panel'; panel.hidden = true;
  const row = (key, label, min, max, step) => `<label>${label}<output data-out="${key}"></output><input type="range" data-key="${key}" min="${min}" max="${max}" step="${step}" /></label>`;
  panel.innerHTML = `<p class="fit-read"><b data-r="on"></b> on screen <i>·</i> <b data-r="typical"></b> wide <i>·</i> <span data-r="word"></span></p>
    ${row('zoom', 'Zoom', 0.4, 3, 0.05)}${row('sizeScale', 'Circle size', 0.4, 2.2, 0.05)}${row('amount', 'How many', 0.2, 1.6, 0.05)}
    <div class="fit-acts"><button type="button" data-act="fit">Fit for me</button><button type="button" data-act="reset">Reset</button></div>`;
  stage.append(panel);
  panel.addEventListener('pointerdown', e => e.stopPropagation()); // sliding here must not turn the pattern

  const look = () => store.get();
  const zoomTo = v => store.set({ zoom: Math.round(clamp(v, 0.4, 3) * 100) / 100 });
  const now = bar.querySelector('.fit-now');

  // Patterns move, so one moment says little: keep a running average of the circle size that would just touch.
  let ideal = 0, of = '', again = 0;
  function measure() {
    const l = look(), s = portals.stats(), f = fitOf(s.list), key = `${portals.pattern}|${l.amount}|${l.zoom}`;
    if (f.on > 1) { ideal = key === of ? ideal + (l.sizeScale * f.room - ideal) * 0.12 : l.sizeScale * f.room; of = key; }
    return { ...f, total: s.total, word: wordFor(ideal ? ideal / l.sizeScale : f.room) };
  }

  function paint() {
    const l = look();
    now.textContent = `${Math.round((portals.zoom ?? l.zoom) * 100)}%`;
    if (panel.hidden) return;
    const f = measure();
    panel.querySelector('[data-r="on"]').textContent = f.on;
    panel.querySelector('[data-r="typical"]').textContent = `${f.typical} px`;
    const word = panel.querySelector('[data-r="word"]');
    word.textContent = f.word; word.dataset.fit = f.word === 'Fits right' ? 'yes' : 'no';
    const text = { zoom: `${Math.round(l.zoom * 100)}%`, sizeScale: `${l.sizeScale.toFixed(2)}×`, amount: `${f.total} in all` };
    for (const key of Object.keys(text)) {
      panel.querySelector(`[data-out="${key}"]`).textContent = text[key];
      const input = panel.querySelector(`[data-key="${key}"]`);
      if (document.activeElement !== input) input.value = l[key];
    }
  }

  bar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.z) zoomTo(look().zoom * (b.dataset.z === '1' ? 1.2 : 1 / 1.2));
    else { panel.hidden = !panel.hidden; b.setAttribute('aria-expanded', String(!panel.hidden)); paint(); }
  });
  panel.addEventListener('input', e => { clearTimeout(again); store.set({ [e.target.dataset.key]: Number(e.target.value) }); });
  panel.addEventListener('click', e => {
    const act = e.target.dataset.act;
    if (act === 'reset') store.set({ zoom: 1, sizeScale: 1, amount: 1 });
    if (act === 'fit') {
      const fit = () => store.set({ sizeScale: Math.round(clamp((ideal || 1) * 0.97, 0.4, 2.2) * 20) / 20 });
      fit(); of = '';
      clearTimeout(again); again = setTimeout(fit, 1600); // the largest circles are held to a limit, so check once more
    }
    else if (act) clearTimeout(again);
  });
  stage.addEventListener('wheel', e => {
    if (!e.ctrlKey && !e.metaKey) return; // plain scrolling still scrolls the page
    if (e.target.closest('.ring, .pick-card')) return;
    e.preventDefault();
    zoomTo(look().zoom * Math.exp(-clamp(e.deltaY, -60, 60) * 0.006));
  }, { passive: false });
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (e.key === '+' || e.key === '=') zoomTo(look().zoom * 1.2);
    else if (e.key === '-') zoomTo(look().zoom / 1.2);
    else if (e.key === '0') zoomTo(1);
  });
  store.subscribe(paint);
  setInterval(paint, 250); // the number follows the sway
  paint();
}
