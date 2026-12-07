// ANON: one big map. First the world as black liquid, with words that assemble out of symbols as you scroll.
// "Show the ANON network", a zoom (Ctrl or ⌘ + wheel, a pinch, +) or explore mode turns it into the planned
// network: orange lines that draw themselves out from Philadelphia, zoomable to town level.
// A plain wheel or one finger always scrolls the page.
import americasUrl from './data/americas.json?url';
import placesUrl from './data/places-us.json?url';
import worldUrl from './data/world.json?url';
import { startSection } from '../sections.js';
import { span } from '../timeline.js';
import { baseLines, basePoints, coastalDots, drawDots, drawLabels, drawLines, drawSpread, sizeCanvas } from './draw.js';
import { mergePlaces, visibleLabels } from './labels.js';
import { createLiquid } from './liquid.js';
import { fitMap } from './project.js';
import { scrambleLine, smallLetterWord } from './scramble.js';
import { SITES, spreadAt } from './spread.js';
import { centreOn, clampView, panBy, zoomBy } from './zoom.js';

const US = [-96, 38];
const PAN = 80, STEP = 2, TOWNS_FROM = 24, FPS = 30, DRAW_SECONDS = 3, LIT = 0.5;
const WORD = 'ANON', WORD_FILL = 'ANONYMOUSANETWORKOFNURSES';
// Where the big small-letter word sits: the South Pacific, which is open sea on the world map.
const WORD_AREA = [[-176, -6], [-86, -54]];

const wheelPixels = e => e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
const ease = x => 1 - (1 - x) ** 3;

/** One stack of repeated lines: forms over [from, from + 0.14], dissolves over [to, to + 0.08]. */
export function stackAt(progress, { from, to }, still) {
  if (still) return 1;
  const form = span(progress, from, from + 0.14);
  return to == null ? form : Math.min(form, 1 - span(progress, to, to + 0.08));
}

/** Start the map. Runs for the page's whole life and follows the page in and out of the moving version. */
export function startNetwork(section) {
  const page = document.documentElement;
  const box = section.querySelector('.anon-map');
  const [liquidCanvas, linesCanvas, net] = ['.anon-liquid', '.anon-lines', '.anon-net'].map(s => box.querySelector(s));
  const explore = section.querySelector('[data-action="explore"]');
  const stacks = [...section.querySelectorAll('.stack')].map((element, i) => ({
    element, text: element.dataset.text, from: +element.dataset.from, to: element.dataset.to ? +element.dataset.to : null,
    lines: Array.from({ length: +(element.dataset.lines || 4) }, () => element.appendChild(document.createElement('span'))), seed: i * 13 + 5,
  }));
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController(), on = { signal: listeners.signal };
  let usa = null, places = null, townsAsked = false, stopped = false, seen = false;
  let liquid = null, wordCells = [], progress = 1, scrub = null;
  let state = 'world', revealedAt = 0, spread = 0, exploring = false;
  let t = { k: 1, x: 0, y: 0 }, view = null, map = null, layers = null, dirty = true;

  // ---- The words follow the scroll in the moving version, and are simply all there in the still one.
  const live = () => page.classList.contains('live');
  function showWords() {
    const still = !live();
    for (const s of stacks) {
      const p = stackAt(progress, s, still);
      // Each line runs a little behind the one above it, so the stack decodes like falling type.
      s.lines.forEach((line, j) => { line.textContent = scrambleLine(s.text, Math.max(0, Math.min(1, p * 1.35 - j * 0.12)), s.seed + j); });
      s.element.style.opacity = p > 0 ? 1 : 0;
    }
    // With motion on, the liquid's own loop redraws the word; with it off, redraw it here.
    if (quiet.matches && liquid) { liquid.redrawLines(0); drawWord(); }
  }
  const follow = () => {
    if (live() && !scrub) scrub = startSection(section, p => { progress = p; showWords(); });
    if (!live() && scrub) { scrub.stop(); scrub = null; }
    if (!live()) progress = 1;
    showWords();
  };
  const watch = new MutationObserver(follow);
  watch.observe(page, { attributes: true, attributeFilter: ['class'] });

  // ---- The big word made of small letters, drawn over the liquid.
  function placeWord() {
    if (!liquid?.fit) return;
    const [[w, n], [e, s]] = WORD_AREA, frame = box.getBoundingClientRect(), [, mapTop] = liquid.fit.rect;
    // On a phone the sea is cropped away, so the word sits in the band above the map instead.
    const tall = frame.height > frame.width * 0.6;
    const [x0, y0] = tall ? [frame.width * 0.04, 4] : liquid.fit.project(w, n);
    const [x1, y1] = tall ? [frame.width * 0.58, Math.max(24, mapTop - 2)] : liquid.fit.project(e, s);
    const width = x1 - x0, height = y1 - y0, scratch = document.createElement('canvas');
    scratch.width = Math.max(1, Math.round(width)); scratch.height = Math.max(1, Math.round(height));
    const ctx = scratch.getContext('2d');
    let size = height * 0.9;
    ctx.font = `800 ${size}px 'Bricolage Grotesque Variable', sans-serif`;
    size *= Math.min(1, width / ctx.measureText(WORD).width);
    ctx.font = `800 ${size}px 'Bricolage Grotesque Variable', sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.fillText(WORD, 0, height / 2);
    const step = Math.max(5, Math.round(size / 16)), pixels = ctx.getImageData(0, 0, scratch.width, scratch.height).data;
    wordCells = [];
    for (let y = step / 2; y < scratch.height; y += step) for (let x = step / 2; x < scratch.width; x += step) {
      if (pixels[(Math.floor(y) * scratch.width + Math.floor(x)) * 4 + 3] > 128) wordCells.push([x0 + x, y0 + y]);
    }
    wordCells.step = step;
  }
  function drawWord() {
    if (!wordCells.length || state !== 'world') return;
    const ctx = linesCanvas.getContext('2d'), size = Math.max(6, wordCells.step * 1.15);
    ctx.font = `600 ${size}px 'Noto Sans', monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    smallLetterWord(wordCells, WORD_FILL, span(progress, 0, 0.5), 3).forEach((c, i) => {
      if (c.shown <= 0) return;
      ctx.fillStyle = i % 7 === 0 ? `rgb(255 79 0 / ${c.shown})` : `rgb(255 244 224 / ${0.9 * c.shown})`;
      ctx.fillText(c.char, c.x, c.y);
    });
  }

  // ---- The network view.
  const report = () => {
    if (!view) return;
    net.dataset.zoom = String(+t.k.toFixed(3));
    net.dataset.view = JSON.stringify({ k: t.k, x: t.x, y: t.y, rect: view.rect, width: view.width, height: view.height });
  };
  const showLit = () => {
    section.dataset.lit = state === 'network' ? spreadAt(spread).nodes.filter(n => n.on > LIT).length : 0;
  };
  function fitNetwork() {
    if (!usa) return;
    const size = net.getBoundingClientRect();
    if (size.width < 2 || size.height < 2) return;
    // Keep the place in the middle of the frame, and the zoom, across a resize.
    const middle = map && view ? map.invert([(view.width / 2 - t.x) / t.k, (view.height / 2 - t.y) / t.k]) : null;
    const frame = { width: Math.round(size.width), height: Math.round(size.height) };
    map = fitMap(usa.projection.bounds, frame, { fit: 'cover', focus: US });
    view = { ...frame, rect: map.rect };
    layers = {
      dots: basePoints(usa.dots, map.project), coast: baseLines(usa.coast, map.project),
      states: baseLines(usa.states, map.project), at: Object.fromEntries(Object.entries(SITES).map(([n, s]) => [n, map.project(s.at)])),
    };
    t = middle ? centreOn(map.project(middle), t.k, view) : clampView({ k: 1, x: 0, y: 0 }, view);
    report();
    dirty = true;
  }
  function drawNetwork() {
    const { ctx, width, height } = sizeCanvas(net);
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, width, height);
    const cell = map.scale * 0.6 * Math.PI / 180 * t.k;
    drawDots(ctx, layers.dots, usa.coastal, t, view, {
      radius: Math.min(2.4, Math.max(0.6, cell * 0.24)), inland: 'rgb(120 140 175 / 0.32)', coast: 'rgb(150 170 205 / 0.6)',
    });
    drawLines(ctx, layers.coast, t, { colour: `rgb(150 170 205 / ${Math.min(0.6, 0.12 + t.k * 0.04).toFixed(3)})`, width: 0.8 });
    if (t.k >= 2) drawLines(ctx, layers.states, t, { colour: `rgb(150 170 205 / ${Math.min(0.4, 0.06 + t.k * 0.02).toFixed(3)})`, width: 0.6 });
    drawSpread(ctx, spreadAt(spread), layers.at, t);
    if (t.k >= TOWNS_FROM && !townsAsked) loadTowns();
    drawLabels(ctx, visibleLabels(places ?? usa.cities, t, view, map.project));
  }
  async function loadTowns() {
    townsAsked = true;
    try {
      places = mergePlaces(usa.cities, await (await fetch(placesUrl)).json());
      dirty = true;
    } catch (error) {
      console.warn('Town names could not load; the map shows cities only.', error);
    }
  }

  // ---- Switching between the world and the network.
  function setState(next) {
    if (state === next) return;
    state = next;
    section.dataset.state = next;
    if (next === 'network') {
      revealedAt = performance.now();
      spread = quiet.matches ? 1 : 0;
      fitNetwork();
      // A tall frame would show both continents small; open on the country instead.
      if (view && view.height > view.width * 0.9) { t = centreOn(map.project([-92, 37]), 2.4, view); report(); }
    } else {
      setExploring(false);
      t = view ? clampView({ k: 1, x: 0, y: 0 }, view) : t;
      report();
      liquid?.resize();
      placeWord();
      if (quiet.matches) liquid?.settle();
      showWords();
    }
    showLit();
    dirty = true;
  }
  const reveal = () => setState('network');

  // ---- One loop: the liquid at 30 fps while the world shows; the network when something changed.
  let last = 0, before = performance.now();
  const loop = now => {
    if (stopped) return;
    if (seen && state === 'world' && liquid && !quiet.matches && now - last >= 1000 / FPS) {
      liquid.frame((now - before) / 1000, now / 1000);
      before = last = now;
      drawWord();
    }
    if (state === 'network' && spread < 1) {
      spread = ease(Math.min(1, (now - revealedAt) / 1000 / DRAW_SECONDS));
      showLit();
      dirty = true;
    }
    if (seen && state === 'network' && usa && view && dirty) { dirty = false; drawNetwork(); }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  const near = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen) { dirty = true; before = performance.now(); } }, { rootMargin: '200px' });
  near.observe(section);
  const resized = new ResizeObserver(() => {
    if (liquid) {
      liquid.resize();
      placeWord();
      if (quiet.matches) liquid.settle();
      showWords();
    }
    fitNetwork();
  });
  resized.observe(box);

  // ---- Zoom and pan. In the world view any zoom gesture opens the network instead.
  const set = next => { t = next; report(); dirty = true; };
  const middle = () => [view.width / 2, view.height / 2];
  const zoomAt = (factor, point = middle()) => {
    if (state === 'world') { reveal(); return; }
    if (view) set(zoomBy(t, factor, point, view));
  };
  const local = e => { const r = net.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

  box.addEventListener('wheel', e => {
    if (!(e.ctrlKey || e.metaKey || exploring)) return;
    e.preventDefault();
    zoomAt(Math.exp(-wheelPixels(e) * 0.0025), local(e));
  }, { passive: false, signal: listeners.signal });

  // Two fingers pinch; while exploring, one finger or the mouse drags. One finger otherwise scrolls the page.
  const pointers = new Map();
  let gesture = null;
  const pinchOf = () => {
    const [a, b] = [...pointers.values()];
    return { distance: Math.hypot(a[0] - b[0], a[1] - b[1]), middle: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] };
  };
  box.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    pointers.set(e.pointerId, local(e));
    if (pointers.size === 2) {
      reveal();
      for (const id of pointers.keys()) try { box.setPointerCapture(id); } catch { /* already gone */ }
      gesture = { type: 'pinch', ...pinchOf() };
    } else if (pointers.size === 1 && exploring) {
      box.setPointerCapture(e.pointerId);
      gesture = { type: 'drag', at: local(e) };
    }
  }, on);
  box.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId) || !view || state !== 'network') return;
    pointers.set(e.pointerId, local(e));
    if (gesture?.type === 'pinch' && pointers.size === 2) {
      const now = pinchOf();
      let next = zoomBy(t, now.distance / gesture.distance, now.middle, view);
      next = panBy(next, now.middle[0] - gesture.middle[0], now.middle[1] - gesture.middle[1], view);
      gesture = { type: 'pinch', ...now };
      set(next);
    } else if (gesture?.type === 'drag') {
      const at = local(e);
      set(panBy(t, at[0] - gesture.at[0], at[1] - gesture.at[1], view));
      gesture.at = at;
    }
  }, on);
  const lift = e => { pointers.delete(e.pointerId); if (pointers.size < 2 && gesture?.type === 'pinch') gesture = null; if (!pointers.size) gesture = null; };
  box.addEventListener('pointerup', lift, on);
  box.addEventListener('pointercancel', lift, on);

  function setExploring(yes) {
    exploring = yes;
    explore.setAttribute('aria-pressed', String(yes));
    box.classList.toggle('exploring', yes);
    net.tabIndex = yes ? 0 : -1;
  }
  const act = (name, run) => section.querySelector(`[data-action="${name}"]`).addEventListener('click', run, on);
  act('show', reveal);
  act('in', () => zoomAt(STEP));
  act('out', () => zoomAt(1 / STEP));
  act('reset', () => view && set(clampView({ k: 1, x: 0, y: 0 }, view)));
  act('world', () => { setState('world'); section.querySelector('[data-action="show"]').focus(); });
  act('explore', () => { reveal(); setExploring(!exploring); });
  box.addEventListener('keydown', e => {
    if (!exploring || !view) return;
    const moves = { ArrowLeft: [PAN, 0], ArrowRight: [-PAN, 0], ArrowUp: [0, PAN], ArrowDown: [0, -PAN] };
    if (moves[e.key]) { e.preventDefault(); set(panBy(t, ...moves[e.key], view)); }
    else if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomAt(STEP); }
    else if (e.key === '-') { e.preventDefault(); zoomAt(1 / STEP); }
    else if (e.key === 'Escape') { e.preventDefault(); setExploring(false); explore.focus(); }
  }, on);

  // ---- Data, from this site only.
  section.dataset.state = state;
  showLit();
  follow();
  Promise.all([worldUrl, americasUrl].map(url => fetch(url).then(r => r.json()))).then(([world, americas]) => {
    if (stopped) return;
    liquid = createLiquid(liquidCanvas, linesCanvas, world, { count: matchMedia('(max-width: 700px)').matches ? 4000 : 9000 });
    liquid.resize();
    placeWord();
    if (quiet.matches) liquid.settle();
    showWords();
    usa = { ...americas, coastal: coastalDots(americas.dots) };
    fitNetwork();
    section.dataset.ready = 'true';
  }).catch(error => console.warn('The map data could not load.', error));

  return {
    stop() {
      stopped = true;
      watch.disconnect(); near.disconnect(); resized.disconnect(); listeners.abort();
      scrub?.stop();
    },
  };
}
