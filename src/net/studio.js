/**
 * The studio: everything about how the network looks, behind the dot over the I in "AI" (and a small dot in the
 * topbar on every other page). Auto-run, the patterns (one, some, or all in turn; press a name to see it now, its tick to keep
 * it in the run), the watches, shape, size, movement, skin, texture,
 * materials, finishes and edges, puzzles, colour, the reveal, and two tools that grab anything on the page:
 *   ✛ the cross: drag a square around words, letters or objects;
 *   ◌ the lasso: draw any shape around them.
 * Then change their colour, font, texture, size, glow or shape. Changes go through the look store, so with AUTO on
 * the same parts change on the other pages too.
 */
import { ART, SCHEMES, artUrl } from './art.js';
import { WALLS } from './walls.js';
import { wallSwatch } from './wall.js';
import { MATERIAL_GROUPS, FINISHES, EDGES, swatch } from './materials.js';
import { PATTERNS, STORY, readToken, runOrder, RUN_SHAPES, LENSES, SHAPES, FONTS, TEXTURES, clipFor, SKIN_CSS, offsetIn, scopeFor, validEdit, lookFromWords, wrapLetters } from './look.js';

const PALETTES = [
  { name: 'Orange + baby blue', accent: '#ff8a1f', glow: '#b9e6ff', hot: '#ff4d2e' },
  { name: 'Spray', accent: '#c6ff3d', glow: '#ffb02e', hot: '#ff4d2e' },
  { name: 'Ember', accent: '#ff6b3d', glow: '#ffc06b', hot: '#ff2e4d' },
  { name: 'Ice', accent: '#b9e6ff', glow: '#a58bff', hot: '#ff4d9a' },
  { name: 'Orchid', accent: '#d98bff', glow: '#ff7ac8', hot: '#ff4d2e' },
  { name: 'Brass', accent: '#e8c66b', glow: '#b88a4a', hot: '#ff5a3d' },
  { name: 'Mint', accent: '#5dffb4', glow: '#c6ff3d', hot: '#ff4d6d' },
  { name: 'Bone', accent: '#eee6d6', glow: '#9e9686', hot: '#ff4d2e' },
];
const ART_NAMES = { solar: 'Solar system', sacred: 'Sacred geometry', yinyang: 'Yin yang', moon: 'Moon', lotus: 'Lotus', rings: 'Rings', rays: 'Rays', iris: 'Iris', halftone: 'Halftone', spiral: 'Spiral' };
const FINISH_NAMES = { none: 'Smooth', dots: 'Small dots', pinstripe: 'Pinstripe', twotone: 'Two tone', guilloche: 'Guilloché' };
const EDGE_NAMES = { goldsilver: 'Gold + silver', coin: 'Coin' };
/** Looks put together by hand: a drawing or a picture, what it is made of, how it is cut, and its rim. */
const SETS = [
  { name: 'Gold on walnut', skin: 'sacred', fabric: 'walnut', finish: 'none', edge: 'gold' },
  { name: 'Orrery', skin: 'solar', fabric: 'onyx', finish: 'none', edge: 'goldsilver' },
  { name: 'Carbon + silver', skin: 'photos', fabric: 'carbon', finish: 'none', edge: 'silver' },
  { name: 'Yin yang marble', skin: 'yinyang', fabric: 'marble', finish: 'none', edge: 'gold' },
  { name: 'Steel guilloché', skin: 'moon', fabric: 'steel', finish: 'guilloche', edge: 'gold' },
  { name: 'Leather + dots', skin: 'lotus', fabric: 'leather', finish: 'dots', edge: 'gold' },
  { name: 'Pinstripe ebony', skin: 'rays', fabric: 'ebony', finish: 'pinstripe', edge: 'gold' },
  { name: 'Tortoise photos', skin: 'photos', fabric: 'tortoise', finish: 'none', edge: 'gold' },
  { name: 'Everything', skin: 'mixed', fabric: 'mixed', finish: 'mixed', edge: 'mixed' },
];
const thumbs = {};
const thumb = (id, i) => (thumbs[id] ??= `url('${artUrl(id, SCHEMES[i % SCHEMES.length], { px: 96 })}')`);
const pad2 = n => String(n).padStart(2, '0');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** Mount the studio. `dot` is the element that opens it; `ask(text)` sends words to the AIs (optional). */
export function createStudio({ store, page, dots = [], ask }) {
  const panel = document.createElement('aside');
  panel.className = 'studio';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'Studio: how the site looks');
  document.body.append(panel);

  const open = () => { panel.hidden = false; render(); panel.querySelector('button')?.focus(); };
  const close = () => { panel.hidden = true; };
  dots.forEach(d => d.addEventListener('click', e => { e.stopPropagation(); panel.hidden ? open() : close(); }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden && !document.querySelector('.grab-layer')) close(); });

  // The dot is a live preview: the current skin, shape and colours, always shifting.
  const paintDots = look => dots.forEach(d => {
    const skin = look.skin === 'photos' ? 'url(/portals/p017.webp) center/cover' : look.skin === 'textures'
      ? `url(/textures/t${pad2(look.texture || 7)}.webp) center/cover` : SKIN_CSS[ART.includes(look.skin) ? look.skin : 'iris']([look.palette.accent, look.palette.glow, '#b9e6ff']);
    d.style.setProperty('--dot-skin', skin);
    d.style.setProperty('--dot-clip', look.shape === 'circle' || look.shape === 'mixed' ? 'circle(50%)' : clipFor(look.shape));
  });
  store.subscribe(look => { paintDots(look); if (!panel.hidden) render(); });
  paintDots(store.get());

  const set = patch => store.set(patch);
  const setOrder = order => store.set({ order, autorun: store.get().autorun });
  const move = (list, from, to) => { const out = list.slice(); const [x] = out.splice(from, 1); out.splice(to, 0, x); return out; };
  const L = () => store.get();
  const chip = (on, label, attrs = '') => `<button type="button" class="st-chip${on ? ' is-on' : ''}" ${attrs}>${label}</button>`;

  const tile = (on, attrs, name, image, round) => `<button type="button" class="st-sw${on ? ' is-on' : ''}${round ? ' is-round' : ''}" ${attrs}><i style="background-image:${image}"></i><span>${name}</span></button>`;

  // Press the name: it shows right away. Press the tick: it is in, or out of, what plays.
  const pick = (kind, id, label, on, now) => `<span class="st-pick${on ? ' is-in' : ''}${now ? ' is-now' : ''}"><button type="button" class="st-chip" data-see="${kind}" data-id="${id}">${label}</button><button type="button" class="st-tick" data-keep="${kind}" data-id="${id}" aria-pressed="${on}" aria-label="${id}: play it in the run">${on ? '✓' : '+'}</button></span>`;
  // The running order: one row per step, dragged (or nudged with the arrows) into place.
  const SHAPE_NEXT = { '': 'circle', circle: 'square', square: '' };
  const SHAPE_LABEL = { '': 'Two shapes', circle: '● Circles', square: '■ Squares' };
  const patName = id => PATTERNS.find(p => p.id === id)?.name ?? id;
  const orderRow = (t, i, last) => {
    const r = readToken(t), story = r.story;
    const name = story ? story.name : patName(r.pattern);
    const kind = story ? 'is-story' : r.shape ? 'is-once' : '';
    const shapeBtn = story ? '<span class="st-ord-tag">Story page</span>' : `<button type="button" class="st-ord-shape" data-ord-shape="${i}" title="Press to change: two shapes, circles, squares">${SHAPE_LABEL[r.shape ?? '']}</button>`;
    return `<li class="st-ord ${kind}" draggable="true" data-ord="${i}"><span class="st-grip" aria-hidden="true">⠿</span><i>${i + 1}</i><span class="st-ord-name">${esc(name)}</span>${shapeBtn}`
      + `<button type="button" class="st-ord-btn" data-ord-move="${i}" data-by="-1" aria-label="Move ${esc(name)} earlier" ${i === 0 ? 'disabled' : ''}>↑</button>`
      + `<button type="button" class="st-ord-btn" data-ord-move="${i}" data-by="1" aria-label="Move ${esc(name)} later" ${i === last ? 'disabled' : ''}>↓</button>`
      + `<button type="button" class="st-ord-btn" data-ord-drop="${i}" aria-label="Take ${esc(name)} out of the run">✕</button></li>`;
  };
  const orderSection = l => {
    const run = runOrder(l), have = new Set(run);
    const breakFor = shape => l.patterns.find(p => !have.has(`${p}@${shape}`));
    return `<section><h3>Running order <small>drag a button into place, or use ↑ ↓</small></h3>
        <ol class="st-order">${run.map((t, i) => orderRow(t, i, run.length - 1)).join('')}</ol>
        <div class="st-row">${STORY.filter(s => !have.has(s.id)).map(s => chip(false, `+ ${s.name}`, `data-ord-add="${s.id}"`)).join('')}
          ${breakFor('circle') ? chip(false, '+ Circles break', `data-ord-add="${breakFor('circle')}@circle"`) : ''}${breakFor('square') ? chip(false, '+ Squares break', `data-ord-add="${breakFor('square')}@square"`) : ''}</div>
        <div class="st-row">${chip(false, 'Story 1, 2 · circles · Story 3, 4 · then every pattern', 'data-ord-preset="story"')}${chip(false, 'Patterns only', 'data-ord-preset="plain"')}${chip(false, '▶ Play from the top', 'data-ord-top')}</div>
        <p class="st-note">Two shapes: the pattern plays in two shapes, every round. Circles or squares: it plays once, in that shape, the first time round. Story pages play once.</p>
      </section>`;
  };
  const patternChip = (l, p, i) => pick('patterns', p.id, `<i>${i + 1}</i>${p.name}`, l.patterns.includes(p.id), l.autorun ? l.now?.pattern === p.id : l.patterns.length === 1 && l.patterns[0] === p.id);

  function render() {
    const l = L();
    panel.innerHTML = `
      <header class="st-head"><b>Studio</b><span class="st-auto ${store.auto ? 'is-on' : ''}">${store.auto ? 'AUTO · every page' : 'This page only'}</span><button type="button" class="st-x" data-act="close" aria-label="Close">✕</button></header>

      <section><h3>Background <small>the wall of light behind everything</small></h3>
        <div class="st-swatches">${Object.entries(WALLS).map(([id, w]) => tile(l.wall.color === id, `data-wall="${id}"`, w.name, `url(${wallSwatch(id)})`)).join('')}</div>
        <label class="st-slide">Dimmer <output>${Math.round(l.wall.light * 100)}%</output><input type="range" min="0.15" max="1.6" step="0.05" value="${l.wall.light}" data-dim /></label>
      </section>

      <section><h3>Grab anything</h3>
        <div class="st-row">${chip(false, '✛ Cross · square it', 'data-tool="box"')}${chip(false, '◌ Lasso · free form', 'data-tool="lasso"')}</div>
        <p class="st-note">Drag around words, single letters, or objects. Then change their colour, font, texture, size or shape.</p>
      </section>

      <section><h3>Auto-run <small>every chosen pattern, each in two shapes</small></h3>
        <div class="st-row">${chip(l.autorun, l.autorun ? '▶ Running' : '▶ Start auto-run', 'data-act="autorun"')}
          <label class="st-slide">Each pattern <output>${Math.max(8, l.cycleSec)}s</output><input type="range" min="8" max="60" value="${Math.max(8, l.cycleSec)}" data-num="cycleSec" /></label></div>
        <div class="st-row">${chip(l.sway, l.sway ? '◉ Sway: close up, then the whole shape' : 'Sway: off', 'data-act="sway"')}</div>
        <h4>Sizes</h4>
        <div class="st-row">${chip(l.sizes === 'rounds', 'Round 1 even, round 2 mixed', 'data-sizes="rounds"')}${chip(l.sizes === 'even', 'All even', 'data-sizes="even"')}${chip(l.sizes === 'mixed', 'Small and large', 'data-sizes="mixed"')}</div>
        <p class="st-note">While it runs, click any portal: its map fills the screen, and a NURSE responds.</p>
      </section>

      ${orderSection(l)}

      <section><h3>Patterns <small>press a name to see it now, ✓ to keep it in the run</small></h3>
        <div class="st-grid st-pat">${PATTERNS.map((p, i) => (p.watch ? '' : patternChip(l, p, i))).join('')}</div>
        <h4>Moving and digital watches</h4>
        <div class="st-row">${chip(l.skin === 'watches', 'Watches in every pattern', 'data-act="watches"')}</div>
        <div class="st-grid st-pat">${PATTERNS.map((p, i) => (p.watch ? patternChip(l, p, i) : '')).join('')}</div>
        <div class="st-row">${chip(l.patterns.length === PATTERNS.length, `All ${PATTERNS.length}`, 'data-act="all"')}${chip(l.patterns.length === 1, 'Just one', 'data-act="one"')}</div>
      </section>

      <section><h3>Shape <small>${l.autorun ? 'press one to see it now, ✓ to keep it in the run' : 'one for all, or mixed'}</small></h3>
        <div class="st-grid st-shapes">${(l.autorun ? RUN_SHAPES : SHAPES).map(s => `<span class="st-shapebox"><button type="button" class="st-shape${(l.autorun ? l.shapes.includes(s) : l.shape === s) ? ' is-on' : ''}" data-shape="${s}" title="${s}"><i style="clip-path:${s === 'mixed' ? 'none' : clipFor(s)}${s === 'mixed' ? ';background:conic-gradient(var(--accent),var(--glow),#b9e6ff,var(--accent))' : ''}"></i><span>${s}</span></button>${l.autorun ? `<button type="button" class="st-tick" data-keep="shapes" data-id="${s}" aria-pressed="${l.shapes.includes(s)}" aria-label="${s}: play it in the run">${l.shapes.includes(s) ? '✓' : '+'}</button>` : ''}</span>`).join('')}</div>
        <h4>Liquid glass</h4>
        <div class="st-row">${LENSES.map(k => chip(l.lens === k, { flat: 'Flat', convex: '◠ Convex', concave: '◡ Concave', both: 'Both' }[k], `data-lens="${k}"`)).join('')}</div>
      </section>

      <section><h3>Size & speed</h3>
        <label class="st-slide">Size <output>${l.sizeScale.toFixed(1)}×</output><input type="range" min="0.4" max="2.2" step="0.1" value="${l.sizeScale}" data-num="sizeScale" /></label>
        <label class="st-slide">Speed <output>${l.speed.toFixed(1)}×</output><input type="range" min="0" max="4" step="0.1" value="${l.speed}" data-num="speed" /></label>
      </section>

      <section><h3>Skin</h3>
        <div class="st-row">${['photos', 'textures', 'watches', 'faces', 'mixed'].map(s => chip(l.skin === s, s, `data-skin="${s}"`)).join('')}</div>
        <div class="st-tex" ${l.skin === 'textures' ? '' : 'hidden'}>
          ${chip(l.texture === 0, 'All', 'data-tex="0"')}
          ${Array.from({ length: TEXTURES }, (_, i) => (i === 19 ? '' : `<button type="button" class="st-t${l.texture === i + 1 ? ' is-on' : ''}" data-tex="${i + 1}" style="background-image:url(/textures/t${pad2(i + 1)}.webp)" aria-label="Texture ${i + 1}"></button>`)).join('')}
        </div>
        <h4>Artwork</h4>
        <div class="st-swatches">${ART.map((s, i) => tile(l.skin === s, `data-skin="${s}"`, ART_NAMES[s], thumb(s, i), true)).join('')}</div>
      </section>

      <section><h3>Puzzles <small>the story over moving fire, and the memorial board</small></h3>
        <div class="st-row">${chip(l.puzzle === 'some', 'Now and then', 'data-puzzle="some"')}${chip(l.puzzle === 'on', 'Always', 'data-puzzle="on"')}${chip(l.puzzle === 'off', 'Never', 'data-puzzle="off"')}${chip(false, '▶ Jigsaw now', 'data-see="patterns" data-id="jigsaw"')}</div>
      </section>

      <section><h3>Made of</h3>
        <div class="st-row">${[['none', 'Nothing'], ['glass', 'Glass'], ['mixed', 'Mixed materials']].map(([f, name]) => chip(l.fabric === f, name, `data-fabric="${f}"`)).join('')}</div>
        ${Object.entries(MATERIAL_GROUPS).map(([group, list]) => `<h4>${group}</h4><div class="st-swatches">${list.map(m => tile(l.fabric === m, `data-fabric="${m}"`, m, `url(${swatch(m)})`)).join('')}</div>`).join('')}
        <h4>Surface</h4>
        <div class="st-row">${[...FINISHES, 'mixed'].map(f => chip(l.finish === f, FINISH_NAMES[f] ?? f, `data-finish="${f}"`)).join('')}</div>
        <h4>Edge</h4>
        <div class="st-row">${[...EDGES, 'mixed'].map(f => chip(l.edge === f, EDGE_NAMES[f] ?? f, `data-edge="${f}"`)).join('')}</div>
        <h4>Ready made</h4>
        <div class="st-row">${SETS.map((x, i) => chip(['skin', 'fabric', 'finish', 'edge'].every(k => l[k] === x[k]), x.name, `data-set="${i}"`)).join('')}</div>
      </section>

      <section><h3>Colour</h3>
        <div class="st-row">${PALETTES.map(p => `<button type="button" class="st-pal${l.palette.accent === p.accent ? ' is-on' : ''}" data-pal="${p.name}" title="${p.name}"><i style="background:${p.accent}"></i><i style="background:${p.glow}"></i><i style="background:${p.hot}"></i><span>${p.name}</span></button>`).join('')}</div>
        <div class="st-row st-colors">
          <label>Accent <input type="color" value="${l.palette.accent}" data-color="accent" /></label>
          <label>Glow <input type="color" value="${l.palette.glow}" data-color="glow" /></label>
          <label>Alert <input type="color" value="${l.palette.hot}" data-color="hot" /></label>
        </div>
        <label class="st-slide">Tint the portals <output>${l.tint}°</output><input type="range" min="-180" max="180" value="${l.tint}" data-num="tint" /></label>
      </section>

      <section><h3>Reveal the people</h3>
        <div class="st-row">${chip(l.reveal.on, l.reveal.on ? 'On' : 'Off', 'data-act="reveal"')}
          <label class="st-slide">Every <output>${l.reveal.every}s</output><input type="range" min="2" max="20" value="${l.reveal.every}" data-reveal="every" /></label></div>
        <p class="st-note">The portals turn see-through: each member as a selfie with their city.</p>
      </section>

      <section><h3>Tell the AI</h3>
        <form class="st-ask"><input placeholder="“hex velvet lattice, slower”" aria-label="Describe a look" /><button type="submit">Go</button></form>
      </section>

      <footer class="st-foot">${chip(false, 'Undo last edit', 'data-act="undo"')}${chip(false, 'Reset everything', 'data-act="reset"')}</footer>`;
  }

  panel.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const l = L(), d = b.dataset;
    if (d.act === 'close') close();
    else if (d.act === 'autorun') set({ autorun: !l.autorun });
    else if (d.act === 'sway') set({ sway: !l.sway });
    else if (d.wall) set({ wall: { color: d.wall } });
    else if (d.act === 'watches') set({ skin: l.skin === 'watches' ? 'photos' : 'watches' });
    else if (d.act === 'all') set({ patterns: PATTERNS.map(p => p.id) });
    else if (d.act === 'one') set({ patterns: [l.patterns[0]], autorun: l.autorun });
    else if (d.act === 'reveal') set({ reveal: { on: !l.reveal.on } });
    else if (d.act === 'undo') set({ edits: l.edits.slice(0, -1) });
    else if (d.act === 'reset') { if (confirm('Reset the whole look' + (store.auto ? ' on every page' : '') + '?')) store.reset(); }
    else if (d.ordMove != null) { const run = runOrder(l), i = +d.ordMove, j = i + Number(d.by); if (j >= 0 && j < run.length) setOrder(move(run, i, j)); }
    else if (d.ordShape != null) {
      // The next of two shapes, circles, squares that is not in the run already.
      const run = runOrder(l), r = readToken(run[+d.ordShape]);
      let shape = r.shape ?? '';
      do { shape = SHAPE_NEXT[shape]; } while (shape !== (r.shape ?? '') && run.includes(shape ? `${r.pattern}@${shape}` : r.pattern));
      run[+d.ordShape] = shape ? `${r.pattern}@${shape}` : r.pattern; setOrder(run);
    }
    else if (d.ordDrop != null) {
      const run = runOrder(l), t = run[+d.ordDrop], r = readToken(t), rest = run.filter((_, k) => k !== +d.ordDrop);
      const plain = r.pattern && !r.shape, left = l.patterns.filter(p => p !== r.pattern);
      if (plain && !left.length) return; // the last pattern stays
      set(plain && !rest.some(x => readToken(x).pattern === r.pattern) ? { order: rest, patterns: left, autorun: l.autorun } : { order: rest, autorun: l.autorun });
    }
    else if (d.ordAdd) setOrder([...runOrder(l), d.ordAdd]);
    else if (d.ordPreset === 'plain') setOrder(l.patterns.slice());
    else if (d.ordPreset === 'story') { const first = l.patterns.find(p => p === 'globe') ?? l.patterns[0]; setOrder(['story1', 'story2', `${first}@circle`, 'story3', 'story4', ...l.patterns]); set({ now: { top: true, at: Date.now() }, autorun: true }); }
    else if (d.ordTop != null) set({ now: { top: true, at: Date.now() }, autorun: true });
    else if (d.keep) {
      const next = l[d.keep].includes(d.id) ? l[d.keep].filter(x => x !== d.id) : [...l[d.keep], d.id];
      set({ [d.keep]: next.length ? next : [d.id], autorun: l.autorun });
    }
    else if (d.see) set(l.autorun ? { now: { pattern: d.id, shape: l.now?.shape, at: Date.now() }, autorun: true } : { patterns: [d.id] });
    else if (d.shape && l.autorun) set({ now: { shape: d.shape, at: Date.now() } });
    else if (d.shape) set({ shape: d.shape });
    else if (d.lens) set({ lens: d.lens });
    else if (d.sizes) set({ sizes: d.sizes });
    else if (d.skin) set({ skin: d.skin });
    else if (d.tex != null) set({ skin: 'textures', texture: Number(d.tex) });
    else if (d.fabric) set({ fabric: d.fabric });
    else if (d.finish) set({ finish: d.finish });
    else if (d.edge) set({ edge: d.edge });
    else if (d.puzzle) set({ puzzle: d.puzzle });
    else if (d.set) { const { name, ...look } = SETS[d.set]; set(look); }
    else if (d.pal) { const p = PALETTES.find(x => x.name === d.pal); set({ palette: { accent: p.accent, glow: p.glow, hot: p.hot } }); }
    else if (d.tool) { close(); grab(d.tool, { store, page }); }
  });
  // Drag a row of the running order onto another: it takes that place.
  let dragFrom = -1;
  panel.addEventListener('dragstart', e => { const li = e.target.closest?.('.st-ord'); if (!li) return; dragFrom = +li.dataset.ord; li.classList.add('is-drag'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', li.dataset.ord); });
  panel.addEventListener('dragover', e => { const li = e.target.closest?.('.st-ord'); if (!li || dragFrom < 0) return; e.preventDefault(); panel.querySelectorAll('.st-ord.is-over').forEach(x => x !== li && x.classList.remove('is-over')); li.classList.add('is-over'); });
  panel.addEventListener('dragend', () => { dragFrom = -1; panel.querySelectorAll('.st-ord').forEach(x => x.classList.remove('is-drag', 'is-over')); });
  panel.addEventListener('drop', e => {
    const li = e.target.closest?.('.st-ord'); if (!li || dragFrom < 0) return;
    e.preventDefault(); const to = +li.dataset.ord, from = dragFrom; dragFrom = -1;
    if (to !== from) setOrder(move(runOrder(L()), from, to)); else render();
  });

  panel.addEventListener('input', e => {
    const i = e.target, d = i.dataset;
    const out = i.closest('label')?.querySelector('output');
    if (d.num) { set({ [d.num]: Number(i.value) }); }
    if (d.dim != null) set({ wall: { light: Number(i.value) } });
    if (d.reveal) set({ reveal: { every: Number(i.value) } });
    if (d.color) set({ palette: { [d.color]: i.value } });
    if (out && d.dim != null) out.textContent = `${Math.round(i.value * 100)}%`;
    if (out && (d.num || d.reveal)) out.textContent = d.num === 'tint' ? `${i.value}°` : d.num === 'cycleSec' || d.reveal ? `${i.value}s` : `${Number(i.value).toFixed(1)}×`;
  });
  panel.addEventListener('submit', async e => {
    e.preventDefault();
    const input = e.target.querySelector('input'), text = input.value.trim();
    if (!text) return;
    input.value = '';
    const local = lookFromWords(text);
    if (ask) await ask(text); else if (local) set(local);
  });

  return { open, close, panel };
}

// ── The cross and the lasso ──

const insidePoly = (x, y, pts) => {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i, i += 1) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};

function textNodesIn(root) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: n => (!n.data.trim() || n.parentElement.closest('script,style,svg,canvas,.studio,.grab-layer,.inspector,.portal-field,.pick-card') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  const out = []; while (walk.nextNode()) out.push(walk.currentNode); return out;
}

/**
 * What is inside a region: whole parts (every letter in it), letter runs (part, from, to), and objects.
 * `hit(x, y)` says whether a screen point is inside.
 */
export function selectIn(hit) {
  const letters = new Map(); // part element -> [{from,to}]
  const range = document.createRange();
  for (const node of textNodesIn(document.body)) {
    range.selectNodeContents(node);
    const box = range.getBoundingClientRect();
    if (!box.width) continue;
    const anchor = node.parentElement.closest('[data-part],[data-ai]');
    if (!anchor) continue;
    let run = null;
    for (let i = 0; i <= node.data.length; i += 1) {
      let isIn = false;
      if (i < node.data.length) {
        range.setStart(node, i); range.setEnd(node, i + 1);
        const r = range.getBoundingClientRect();
        isIn = r.width > 0 && hit((r.left + r.right) / 2, (r.top + r.bottom) / 2);
      }
      if (isIn && !run) run = { s: i };
      if (!isIn && run) {
        const from = offsetIn(anchor, node, run.s), to = from + (i - run.s);
        if (node.data.slice(run.s, i).trim()) { if (!letters.has(anchor)) letters.set(anchor, []); letters.get(anchor).push({ from, to }); }
        run = null;
      }
    }
  }
  const parts = [], runs = [];
  for (const [el, list] of letters) {
    const total = el.textContent.length, got = list.reduce((n, r) => n + (r.to - r.from), 0);
    const visible = el.textContent.replace(/\s/g, '').length;
    if (got >= visible || got >= total) parts.push(el); else list.forEach(r => runs.push({ el, ...r }));
  }
  // Objects: named things with no text picked, whose middle is inside.
  const objects = [...document.querySelectorAll('[data-part],[data-ai]')].filter(el => {
    if (el.closest('.studio,.portal-field,.pick-card') || letters.has(el) || parts.some(p => p.contains(el) || el.contains(p))) return false;
    const r = el.getBoundingClientRect();
    return r.width > 8 && r.height > 8 && hit(r.left + r.width / 2, r.top + r.height / 2) && hit(r.left + 4, r.top + 4) && hit(r.right - 4, r.bottom - 4);
  }).filter((el, _, all) => !all.some(o => o !== el && o.contains(el))); // the outermost only
  return { parts, runs, objects };
}

/** Start the cross ('box') or the lasso ('lasso'). One drag, then the inspector. */
export function grab(tool, { store, page }) {
  const layer = document.createElement('div');
  layer.className = `grab-layer is-${tool}`;
  layer.innerHTML = `<svg><path /></svg><div class="grab-box"></div><p class="grab-hint">${tool === 'box' ? '✛ Drag a square around words, letters or objects' : '◌ Draw around what you want to grab'} · Esc to stop</p>`;
  document.body.append(layer);
  const path = layer.querySelector('path'), box = layer.querySelector('.grab-box');
  let pts = null, start = null;
  const quit = () => { layer.remove(); removeEventListener('keydown', onKey); };
  const onKey = e => { if (e.key === 'Escape') quit(); };
  addEventListener('keydown', onKey);

  layer.addEventListener('pointerdown', e => {
    layer.setPointerCapture(e.pointerId);
    start = [e.clientX, e.clientY]; pts = [start];
  });
  layer.addEventListener('pointermove', e => {
    if (!start) return;
    const p = [e.clientX, e.clientY];
    if (tool === 'box') {
      Object.assign(box.style, { left: `${Math.min(p[0], start[0])}px`, top: `${Math.min(p[1], start[1])}px`, width: `${Math.abs(p[0] - start[0])}px`, height: `${Math.abs(p[1] - start[1])}px`, display: 'block' });
    } else {
      pts.push(p);
      path.setAttribute('d', `M${pts.map(q => q.join(' ')).join('L')}Z`);
    }
  });
  layer.addEventListener('pointerup', e => {
    if (!start) return;
    const end = [e.clientX, e.clientY];
    const l = Math.min(start[0], end[0]), r = Math.max(start[0], end[0]), t = Math.min(start[1], end[1]), b = Math.max(start[1], end[1]);
    const hit = tool === 'box' ? (x, y) => x >= l && x <= r && y >= t && y <= b : (x, y) => insidePoly(x, y, pts);
    layer.style.pointerEvents = 'none';
    const found = selectIn(hit);
    start = null;
    if (!found.parts.length && !found.runs.length && !found.objects.length) {
      layer.querySelector('.grab-hint').textContent = 'Nothing there. Try again, wider. · Esc to stop';
      layer.style.pointerEvents = ''; box.style.display = 'none'; path.setAttribute('d', '');
      return;
    }
    inspect(found, { store, page, at: [r, t], done: quit });
  });
}

/** The inspector: what was grabbed, and what to change on it. Previews live; Apply saves it to the look. */
function inspect(found, { store, page, at, done }) {
  // Letters are wrapped for the preview, so only they change; the saved look wraps them again for good.
  found.runs.forEach((r, k) => wrapLetters(r.el, r.from, r.to, `grab${k}`));
  const els = [...found.parts, ...found.objects, ...document.querySelectorAll('.lk-x[data-lk^="grab"]')];
  const orig = els.map(el => el.getAttribute('style'));
  els.forEach(el => el.classList.add('is-grabbed'));
  const box = document.createElement('div');
  box.className = 'inspector';
  const n = found.parts.length + found.objects.length, letters = found.runs.reduce((k, r) => k + r.to - r.from, 0);
  const textual = found.parts.length + found.runs.length > 0;
  box.innerHTML = `
    <header><b>${[n ? `${n} part${n > 1 ? 's' : ''}` : '', letters ? `${letters} letter${letters > 1 ? 's' : ''}` : ''].filter(Boolean).join(' + ')}</b><span>${store.auto ? 'AUTO: named parts change on every page' : 'This page only'}</span></header>
    <label>Colour <input type="color" name="color" value="#ff8a1f" /></label>
    ${textual ? `<label>Font <select name="font"><option value="">—</option>${FONTS.map(f => `<option>${esc(f)}</option>`).join('')}</select></label>` : ''}
    <label>Size <input type="range" name="size" min="0.4" max="3" step="0.05" value="1" /></label>
    <label>Glow <input type="range" name="glow" min="0" max="60" value="0" /></label>
    <div class="ins-tex"><span>Texture</span><button type="button" data-tex="" class="is-on">none</button>
      ${ART.map(s => `<button type="button" data-skin="${s}" style="background:${SKIN_CSS[s](['#ff8a1f', '#ffc06b', '#b9e6ff'])}" title="${s}"></button>`).join('')}
      ${Array.from({ length: TEXTURES }, (_, i) => (i === 19 ? '' : `<button type="button" data-tex="${i + 1}" style="background-image:url(/textures/t${pad2(i + 1)}.webp)" title="Texture ${i + 1}"></button>`)).join('')}</div>
    ${found.objects.length ? `<div class="ins-shape"><span>Shape</span>${SHAPES.filter(s => s !== 'mixed').map(s => `<button type="button" data-shape="${s}" title="${s}"><i style="clip-path:${clipFor(s)}"></i></button>`).join('')}</div>` : ''}
    <footer><button type="button" data-act="cancel">Cancel</button><button type="button" data-act="apply" class="go">Apply</button></footer>`;
  document.body.append(box);
  box.style.left = `${Math.min(innerWidth - 340, Math.max(12, at[0] + 12))}px`;
  box.style.top = `${Math.min(innerHeight - 420, Math.max(12, at[1]))}px`;

  const style = {};
  const touched = new Set();
  const preview = () => {
    const tmp = Object.fromEntries([...touched].map(k => [k, style[k]]));
    els.forEach(el => {
      el.style.color = tmp.color ?? ''; el.style.webkitTextFillColor = tmp.color && !tmp.texture && !tmp.skin ? tmp.color : '';
      el.style.fontFamily = tmp.font ? `'${tmp.font}'` : '';
      el.style.fontSize = tmp.size ? `${tmp.size}em` : '';
      el.style.textShadow = tmp.glow ? `0 0 ${tmp.glow}px currentColor` : '';
      const img = tmp.texture ? `url(/textures/t${pad2(tmp.texture)}.webp) center/cover` : tmp.skin ? SKIN_CSS[tmp.skin](['#ff8a1f', '#ffc06b', '#b9e6ff']) : '';
      el.style.background = img;
      const isText = !found.objects.includes(el);
      el.style.webkitBackgroundClip = img && isText ? 'text' : ''; el.style.backgroundClip = img && isText ? 'text' : '';
      if (img && isText) el.style.webkitTextFillColor = 'transparent';
      el.style.clipPath = tmp.shape ? clipFor(tmp.shape) : '';
    });
  };
  box.addEventListener('input', e => {
    const { name, value } = e.target;
    if (!name) return;
    style[name] = name === 'size' || name === 'glow' ? Number(value) : value;
    if (name === 'font' && !value) touched.delete('font'); else touched.add(name);
    preview();
  });
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.tex != null || b.dataset.skin) {
      box.querySelectorAll('.ins-tex button').forEach(x => x.classList.toggle('is-on', x === b));
      touched.delete('texture'); touched.delete('skin');
      if (b.dataset.tex) { style.texture = Number(b.dataset.tex); touched.add('texture'); }
      if (b.dataset.skin) { style.skin = b.dataset.skin; touched.add('skin'); }
      preview();
    }
    if (b.dataset.shape) { box.querySelectorAll('.ins-shape button').forEach(x => x.classList.toggle('is-on', x === b)); style.shape = b.dataset.shape; touched.add('shape'); preview(); }
    if (b.dataset.act === 'cancel' || b.dataset.act === 'apply') {
      els.forEach((el, k) => { el.classList.remove('is-grabbed'); if (orig[k] == null) el.removeAttribute('style'); else el.setAttribute('style', orig[k]); });
      document.querySelectorAll('.lk-x[data-lk^="grab"]').forEach(sp => { const parent = sp.parentNode; sp.replaceWith(...sp.childNodes); parent.normalize(); });
      if (b.dataset.act === 'apply' && touched.size) {
        const s = Object.fromEntries([...touched].map(k => [k, style[k]]));
        const partOf = el => el.dataset.part ?? el.dataset.ai;
        const edits = [
          ...[...found.parts, ...found.objects].map(el => ({ part: partOf(el), style: s })),
          ...found.runs.map(r => ({ part: partOf(r.el), from: r.from, to: r.to, style: s })),
        ].map(e2 => validEdit({ ...e2, scope: scopeFor(e2.part, page, store.auto) })).filter(Boolean);
        store.set({ edits: [...store.get().edits, ...edits] });
      }
      box.remove(); done();
    }
  });
}
