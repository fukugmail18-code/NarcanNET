// The founder's editor for the responder console, on the dev server only: move and resize the boxes, change their
// material, and recolour the city. Opened by "Edit console" at the top of the section, or by the chimneys left on one
// roof of the city. The windows on the right-hand side of the "You" block each hide a colour for the rooftop lights.
// Changes are kept in this browser at once; "Save to site" writes them to src/console/look.json for every visitor.
import './console-editor.css';
import { BOX, BOXES, MAX_LEVEL, ROOFS, WALLS, cleanLook, dragBox, windowColor } from '../console/look.js';
import { MATERIALS } from './materials.js';

const KEY = 'narcannet-console-look', WIDE = '(min-width: 1181px)';
const LEVELS = [1, 1.6, 2.4, 0.5];
const EDGES = [['n', 'top edge'], ['e', 'right edge'], ['s', 'bottom edge'], ['w', 'left edge'], ['nw', 'top left corner'], ['ne', 'top right corner'], ['sw', 'bottom left corner'], ['se', 'bottom right corner']];

export function startConsoleEditor(section, responder) {
  const consoleBox = section?.querySelector('.console');
  if (!consoleBox || !responder.setLook) return;
  const canvas = consoleBox.querySelector('.philly'), wide = matchMedia(WIDE), undo = [];
  const copy = value => structuredClone(value);
  const site = copy(responder.look());
  let state = (() => { try { return cleanLook(JSON.parse(localStorage.getItem(KEY)) ?? site); } catch { return copy(site); } })();
  let which = 'all', arranging = false, waiting = 0;

  const options = list => list.map(([value, label]) => `<option value="${value}">${label}</option>`).join('');
  const colour = (path, label) => `<input type="color" data-path="${path}" aria-label="${label}">`;
  const range = (path, label, min, max, step = 1) => `<label class="ce-range"><span>${label}</span><input type="range" data-path="${path}" min="${min}" max="${max}" step="${step}"><output></output></label>`;
  const panel = document.createElement('div');
  panel.className = 'se-panel ce-panel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Console editor');
  panel.innerHTML = `
    <p class="se-title">Console editor</p>
    <p class="se-picked" aria-live="polite">Changes show at once and stay in this browser.</p>
    <fieldset data-group="layout"><legend>Boxes</legend>
      <div class="se-row"><button type="button" class="ce-button ce-arrange" aria-pressed="false">Move and resize</button><button type="button" class="ce-button ce-unplace">Original places</button></div>
      <div class="se-row"><label>Box <select class="ce-which"><option value="all">All boxes</option>${options(BOXES.filter(([n]) => n !== 'block'))}</select></label></div>
      <div class="se-row">${colour('box.color', 'Box colour')}<label>Material <select data-path="box.material">${options(MATERIALS)}</select></label></div>
      ${range('box.dot', 'Dot size', 4, 66)}${range('box.scale', 'Spacing', 4, 80)}${range('box.strength', 'Strength', 0, 100)}
    </fieldset>
    <fieldset data-group="lamps"><legend>Rooftop lights</legend><div class="ce-pair">${colour('city.lamps.color', 'Rooftop light colour')}${range('city.lamps.level', 'Brightness', 0, MAX_LEVEL, 0.05)}</div></fieldset>
    <fieldset data-group="streets"><legend>Street lights</legend><div class="ce-pair">${colour('city.streets.color', 'Street light colour')}${range('city.streets.level', 'Brightness', 0, MAX_LEVEL, 0.05)}</div></fieldset>
    <fieldset data-group="walls"><legend>House walls</legend><div class="se-row">${colour('city.walls.color', 'Wall colour')}<label>Texture <select data-path="city.walls.texture">${options(WALLS)}</select></label></div></fieldset>
    <fieldset data-group="roofs"><legend>Roofs</legend><div class="se-row">${colour('city.roofs.color', 'Roof colour')}<label>Texture <select data-path="city.roofs.texture">${options(ROOFS)}</select></label></div></fieldset>
    <div class="se-row"><button type="button" class="ce-button" data-lift="raise">Raise houses (Alt+O)</button><button type="button" class="ce-button" data-lift="sink">Sink houses (Alt+J)</button></div>
    <div class="se-row se-actions"><button type="button" class="se-done ce-save">Save to site</button><button type="button" class="ce-undo">Undo</button><button type="button" class="ce-reset">Reset all</button><button type="button" class="ce-side">Move panel</button><button type="button" class="ce-close">Close</button></div>`;
  document.body.append(panel);
  const opener = document.createElement('button');
  opener.type = 'button';
  opener.className = 'ce ce-button ce-open';
  opener.textContent = 'Edit console';
  opener.setAttribute('aria-expanded', 'false');
  section.querySelector('.wrap').append(opener);
  const frames = document.createElement('div');
  frames.className = 'ce ce-frames';
  frames.hidden = true;
  consoleBox.append(frames);

  const $ = s => panel.querySelector(s);
  const say = text => { $('.se-picked').textContent = text; };
  const boxNow = () => ({ ...BOX, ...state.boxes.all, ...(which === 'all' ? {} : state.boxes[which]) });
  const read = path => { const [a, b, c] = path.split('.'); return a === 'box' ? boxNow()[b] : state.city[b][c]; };

  // ---- showing and keeping
  function fill() {
    panel.querySelectorAll('[data-path]').forEach(input => {
      const value = read(input.dataset.path);
      input.value = input.type === 'color' ? value.toLowerCase() : value;
      const out = input.parentElement.querySelector('output');
      if (out) out.textContent = input.dataset.path.endsWith('level') ? `${Math.round(value * 100)}%` : value;
    });
    $('.ce-undo').disabled = !undo.length;
    drawFrames();
  }
  function show() {
    // Repainting the walls takes a moment, so a dragged slider paints at most once a frame.
    waiting ||= requestAnimationFrame(() => { waiting = 0; responder.setLook(state); fill(); });
  }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { say('This browser will not keep changes. Use Save to site.'); } };
  let before = null;
  const begin = () => { before ??= JSON.stringify(state); };
  function commit() {
    state = cleanLook(state);
    if (before && before !== JSON.stringify(state)) { undo.push(before); if (undo.length > 60) undo.shift(); }
    before = null;
    keep(); show();
  }
  function write(path, value) {
    const [a, b, c] = path.split('.');
    if (a === 'city') { state.city[b][c] = value; return; }
    // A change to all the boxes goes on every one, also those with a look of their own.
    if (which === 'all') { const own = { ...boxNow(), [b]: value }; state.boxes = { all: own }; } else state.boxes[which] = { ...boxNow(), [b]: value };
  }
  panel.querySelectorAll('[data-path]').forEach(input => {
    const value = () => (input.type === 'range' ? +input.value : input.value);
    input.addEventListener('input', () => { begin(); write(input.dataset.path, value()); show(); });
    input.addEventListener('change', () => { begin(); write(input.dataset.path, value()); commit(); });
  });
  $('.ce-which').addEventListener('change', e => { which = e.target.value; fill(); });

  // ---- moving and resizing
  const placed = () => Object.keys(state.layout).length > 0;
  /** Every box's place now, in pixels from the console's corner. */
  function measure() {
    const c = consoleBox.getBoundingClientRect();
    return Object.fromEntries(BOXES.map(([name]) => {
      const r = consoleBox.querySelector(`.panel.${name}`).getBoundingClientRect();
      return [name, { x: r.left - c.left, y: r.top - c.top, w: r.width, h: r.height }];
    }));
  }
  function place(boxes) {
    const width = consoleBox.clientWidth;
    state.layout = Object.fromEntries(Object.entries(boxes).map(([name, r]) => [name, { x: r.x / width, y: r.y, w: r.w / width, h: r.h }]));
  }
  frames.innerHTML = BOXES.map(([name, label]) => `<div class="ce-frame" data-box="${name}" tabindex="0" role="group" aria-label="${label}: arrow keys move it, Shift and arrow keys resize it"><span>${label}</span>${EDGES.map(([e, where]) => `<i data-edge="${e}" title="Drag the ${where}"></i>`).join('')}</div>`).join('');
  function drawFrames() {
    frames.hidden = !arranging || !wide.matches;
    if (frames.hidden) return;
    const boxes = measure();
    frames.querySelectorAll('.ce-frame').forEach(f => {
      const r = boxes[f.dataset.box];
      Object.assign(f.style, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.w}px`, height: `${r.h}px` });
    });
  }
  const nudge = (name, edges, dx, dy, from, snapTo = true) => {
    const others = snapTo ? Object.entries(from).filter(([n]) => n !== name).map(([, r]) => r) : [];
    place({ ...from, [name]: dragBox(from[name], edges, dx, dy, consoleBox.clientWidth, others) });
  };
  frames.addEventListener('pointerdown', e => {
    const frame = e.target.closest('.ce-frame');
    if (!frame || e.button !== 0) return;
    e.preventDefault();
    frame.focus({ preventScroll: true });
    frame.setPointerCapture(e.pointerId);
    begin();
    // Measured from the page, not the window, so scrolling while dragging does no harm.
    const from = measure(), edges = e.target.dataset.edge ?? 'move', x = e.pageX, y = e.pageY;
    const drag = ev => { nudge(frame.dataset.box, edges, ev.pageX - x, ev.pageY - y, from, !ev.altKey); show(); };
    const stop = () => { frame.removeEventListener('pointermove', drag); frame.removeEventListener('lostpointercapture', stop); commit(); };
    frame.addEventListener('pointermove', drag);
    frame.addEventListener('lostpointercapture', stop);
  });
  frames.addEventListener('keydown', e => {
    const by = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key], frame = e.target.closest('.ce-frame');
    if (!by || !frame || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    begin();
    nudge(frame.dataset.box, e.shiftKey ? 'se' : 'move', ...by, measure(), false);
    commit();
  });
  function arrange(on) {
    if (on && !wide.matches) { say('Make the window wider than 1180 pixels to move boxes. Smaller screens keep their own order.'); return; }
    arranging = on;
    $('.ce-arrange').setAttribute('aria-pressed', String(on));
    if (on) say('Drag a box to move it, or its edges to resize it. Edges line up by themselves; hold Alt to stop that.');
    drawFrames();
  }
  $('.ce-arrange').addEventListener('click', () => arrange(!arranging));
  $('.ce-unplace').addEventListener('click', () => { if (!placed()) { say('The boxes are in their original places.'); return; } begin(); state.layout = {}; commit(); say('The boxes are back in their original places.'); });
  new ResizeObserver(drawFrames).observe(consoleBox);

  // ---- the panel
  function open(on, group) {
    panel.hidden = !on;
    opener.setAttribute('aria-expanded', String(on));
    if (!on) { arrange(false); return; }
    fill();
    panel.querySelectorAll('fieldset').forEach(f => f.classList.toggle('ce-here', f.dataset.group === group));
    const spot = group && panel.querySelector(`[data-group="${group}"]`);
    spot?.scrollIntoView({ block: 'nearest' });
    (spot?.querySelector('input') ?? $('.ce-arrange')).focus({ preventScroll: true });
  }
  opener.addEventListener('click', () => open(panel.hidden));
  $('.ce-close').addEventListener('click', () => { open(false); opener.focus({ preventScroll: true }); });
  $('.ce-side').addEventListener('click', () => panel.classList.toggle('se-right'));
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') { open(false); opener.focus({ preventScroll: true }); } });
  panel.querySelectorAll('[data-lift]').forEach(b => b.addEventListener('click', () => responder.lift(b.dataset.lift)));
  $('.ce-undo').addEventListener('click', () => { if (!undo.length) return; state = JSON.parse(undo.pop()); keep(); show(); say('Undone.'); });
  $('.ce-reset').addEventListener('click', () => { begin(); state = cleanLook({}); commit(); say('Back to the original look. Undo brings yours back.'); });
  $('.ce-save').addEventListener('click', async () => {
    try {
      const answer = await fetch('/__console-look', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(state) });
      if (!answer.ok) throw new Error(await answer.text());
      say('Saved to src/console/look.json. Visitors get this look when the site is next published.');
    } catch (error) { say(`Not saved: ${error.message}. Check that the dev server is running, then try again.`); }
  });

  // ---- what is hidden in the city
  const tip = hit => {
    if (!hit) return '';
    if (hit.kind === 'window') return `Rooftop lights: ${windowColor(hit.col, hit.row).name.toLowerCase()}`;
    return hit.kind === 'walls' ? 'House wall colour and texture' : 'Street light colour and brightness';
  };
  canvas.addEventListener('pointermove', e => {
    const hit = responder.hiddenAt(e.clientX, e.clientY);
    canvas.style.cursor = hit ? 'pointer' : '';
    canvas.title = tip(hit);
  });
  canvas.addEventListener('click', e => {
    const hit = responder.hiddenAt(e.clientX, e.clientY);
    if (!hit) return;
    if (hit.kind !== 'window') { open(true, hit.kind); return; }
    // The same window again steps the brightness.
    const { color, name } = windowColor(hit.col, hit.row), lamps = state.city.lamps;
    begin();
    if (lamps.color === color) lamps.level = LEVELS[(LEVELS.indexOf(lamps.level) + 1) % LEVELS.length];
    else lamps.color = color;
    commit();
    say(`Rooftop lights: ${name.toLowerCase()}, ${Math.round(lamps.level * 100)}% bright.`);
  });

  responder.setLook(state);
  fill();
}
