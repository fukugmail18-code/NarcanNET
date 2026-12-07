// The Network: two maps of the Americas. The left one shimmers; the right one shows how NarcanNet
// could grow from Philadelphia, scrubbed by the scroll in the moving version and drawn whole in the still one.
// The right map zooms with Ctrl or ⌘ + wheel, a pinch, its buttons, or in explore mode; a plain wheel
// or one finger always scrolls the page.
import americasUrl from './data/americas.json?url';
import placesUrl from './data/places-us.json?url';
import { startSection } from '../sections.js';
import { baseLines, basePoints, coastalDots, drawDots, drawLabels, drawLines, drawPoints, drawShimmer, drawSpread, sizeCanvas } from './draw.js';
import { mergePlaces, visibleLabels } from './labels.js';
import { fitMap } from './project.js';
import { SITES, spreadAt } from './spread.js';
import { centreOn, clampView, panBy, zoomBy } from './zoom.js';

const US = [-96, 38];
const PAN = 80, STEP = 2, TOWNS_FROM = 24, SHIMMER_FPS = 30;
const LIT = 0.5;

const wheelPixels = e => e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);

/** Links for the left map: the 60 biggest cities, each to its 3 nearest. */
function bigNetwork(cities) {
  const big = cities.slice(0, 60), seen = new Set(), links = [];
  for (const a of big) {
    const near = big.filter(b => b !== a)
      .sort((p, q) => Math.hypot(p.lon - a.lon, p.lat - a.lat) - Math.hypot(q.lon - a.lon, q.lat - a.lat)).slice(0, 3);
    for (const b of near) {
      const key = [a.name, b.name].sort().join('|');
      if (!seen.has(key)) { seen.add(key); links.push([a, b]); }
    }
  }
  return { big, links };
}

/** Start both maps. Runs for the page's whole life; it follows the page in and out of the moving version. */
export function startNetwork(section) {
  const page = document.documentElement;
  const left = section.querySelector('.map-left canvas'), right = section.querySelector('.map-right canvas');
  const frame = section.querySelector('.map-right .map-frame');
  const explore = section.querySelector('[data-action="explore"]');
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController(), on = { signal: listeners.signal };
  let data = null, places = null, townsAsked = false, stopped = false;
  let progress = 1, scrub = null, exploring = false;
  let t = { k: 1, x: 0, y: 0 }, view = null, map = null, layers = null, dirty = true, shimmerOn = false, seen = false;
  let leftMap = null, leftLayer = null;

  // ---- The spread follows the scroll only in the moving version.
  const showSpread = () => {
    const lit = spreadAt(progress).nodes.filter(n => n.on > LIT).length;
    section.dataset.lit = lit;
    dirty = true;
  };
  const follow = () => {
    const live = page.classList.contains('live');
    if (live && !scrub) scrub = startSection(section, p => { progress = p; showSpread(); });
    if (!live && scrub) { scrub.stop(); scrub = null; }
    if (!live) progress = 1;
    showSpread();
  };
  const watch = new MutationObserver(follow);
  watch.observe(page, { attributes: true, attributeFilter: ['class'] });
  follow();

  // ---- Fitting the maps to their frames.
  const report = () => {
    right.dataset.zoom = String(+t.k.toFixed(3));
    right.dataset.view = JSON.stringify({ k: t.k, x: t.x, y: t.y, rect: view.rect, width: view.width, height: view.height });
  };
  function fit() {
    if (!data) return;
    const size = right.getBoundingClientRect();
    if (size.width < 2 || size.height < 2) return;
    // Keep the place in the middle of the frame, and the zoom, across a resize.
    const middle = map && view ? map.invert([(view.width / 2 - t.x) / t.k, (view.height / 2 - t.y) / t.k]) : null;
    const box = { width: Math.round(size.width), height: Math.round(size.height) };
    map = fitMap(data.projection.bounds, box, { fit: 'cover', focus: US });
    view = { ...box, rect: map.rect };
    layers = {
      dots: basePoints(data.dots, map.project), coast: baseLines(data.coast, map.project),
      states: baseLines(data.states, map.project), at: Object.fromEntries(Object.entries(SITES).map(([n, s]) => [n, map.project(s.at)])),
    };
    t = middle ? centreOn(map.project(middle), t.k, view) : clampView({ k: 1, x: 0, y: 0 }, view);
    report();
    fitLeft();
    dirty = true;
  }
  function fitLeft() {
    const size = left.getBoundingClientRect();
    if (size.width < 2 || size.height < 2) return;
    const box = { width: Math.round(size.width), height: Math.round(size.height) };
    const m = fitMap(data.projection.bounds, box, { fit: 'contain' });
    const { big, links } = bigNetwork(data.cities);
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    // The land does not move, so it is drawn once per size.
    leftLayer = document.createElement('canvas');
    leftLayer.width = Math.round(box.width * ratio);
    leftLayer.height = Math.round(box.height * ratio);
    const ctx = leftLayer.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const cell = m.scale * 0.6 * Math.PI / 180;
    drawDots(ctx, basePoints(data.dots, m.project), data.coastal, { k: 1, x: 0, y: 0 }, box, {
      radius: Math.max(0.6, cell * 0.26), inland: 'rgb(200 220 255 / 0.42)', coast: 'rgb(200 220 255 / 0.95)',
    });
    leftMap = {
      links: links.map(([a, b]) => [m.project(a.lon, a.lat), m.project(b.lon, b.lat)]),
      points: big.map(c => m.project(c.lon, c.lat)),
    };
    drawLeft(performance.now() / 1000);
  }

  // ---- Drawing.
  function drawLeft(seconds) {
    if (!leftLayer) return;
    const { ctx, width, height } = sizeCanvas(left);
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(leftLayer, 0, 0, width, height);
    drawShimmer(ctx, leftMap.links, { k: 1, x: 0, y: 0 }, quiet.matches ? 0 : seconds);
    drawPoints(ctx, leftMap.points, { k: 1, x: 0, y: 0 }, 1.6, 'rgb(245 248 255 / 0.95)');
  }
  function drawRight() {
    const { ctx, width, height } = sizeCanvas(right);
    ctx.clearRect(0, 0, width, height);
    const cell = map.scale * 0.6 * Math.PI / 180 * t.k;
    drawDots(ctx, layers.dots, data.coastal, t, view, {
      radius: Math.min(2.4, Math.max(0.6, cell * 0.24)), inland: 'rgb(120 140 175 / 0.32)', coast: 'rgb(150 170 205 / 0.6)',
    });
    drawLines(ctx, layers.coast, t, { colour: `rgb(150 170 205 / ${Math.min(0.6, 0.12 + t.k * 0.04).toFixed(3)})`, width: 0.8 });
    if (t.k >= 2) drawLines(ctx, layers.states, t, { colour: `rgb(150 170 205 / ${Math.min(0.4, 0.06 + t.k * 0.02).toFixed(3)})`, width: 0.6 });
    drawSpread(ctx, spreadAt(progress), layers.at, t);
    if (t.k >= TOWNS_FROM && !townsAsked) loadTowns();
    drawLabels(ctx, visibleLabels(places ?? data.cities, t, view, map.project));
  }
  async function loadTowns() {
    townsAsked = true;
    try {
      const towns = await (await fetch(placesUrl)).json();
      places = mergePlaces(data.cities, towns);
      dirty = true;
    } catch (error) {
      console.warn('Town names could not load; the map shows cities only.', error);
    }
  }

  let last = 0;
  const frameLoop = now => {
    if (stopped) return;
    if (data && view && dirty && seen) { dirty = false; drawRight(); }
    if (shimmerOn && seen && !quiet.matches && now - last >= 1000 / SHIMMER_FPS) { last = now; drawLeft(now / 1000); }
    requestAnimationFrame(frameLoop);
  };
  requestAnimationFrame(frameLoop);
  // Draw only while the section is near the screen.
  const near = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; shimmerOn = seen; if (seen) dirty = true; }, { rootMargin: '200px' });
  near.observe(section);
  const resized = new ResizeObserver(() => fit());
  resized.observe(frame);
  resized.observe(left);

  // ---- Zoom and pan on the right map.
  const set = next => { t = next; report(); dirty = true; };
  const middle = () => [view.width / 2, view.height / 2];
  const zoomAt = (factor, point = middle()) => view && set(zoomBy(t, factor, point, view));
  const local = e => { const box = right.getBoundingClientRect(); return [e.clientX - box.left, e.clientY - box.top]; };

  right.addEventListener('wheel', e => {
    if (!view || !(e.ctrlKey || e.metaKey || exploring)) return;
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
  right.addEventListener('pointerdown', e => {
    pointers.set(e.pointerId, local(e));
    if (pointers.size === 2) {
      for (const id of pointers.keys()) try { right.setPointerCapture(id); } catch { /* already gone */ }
      gesture = { type: 'pinch', ...pinchOf() };
    } else if (pointers.size === 1 && exploring) {
      right.setPointerCapture(e.pointerId);
      gesture = { type: 'drag', at: local(e) };
    }
  }, on);
  right.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId) || !view) return;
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
  right.addEventListener('pointerup', lift, on);
  right.addEventListener('pointercancel', lift, on);

  const setExploring = yes => {
    exploring = yes;
    explore.setAttribute('aria-pressed', String(yes));
    frame.classList.toggle('exploring', yes);
    right.tabIndex = yes ? 0 : -1;
  };
  section.querySelector('[data-action="in"]').addEventListener('click', () => zoomAt(STEP), on);
  section.querySelector('[data-action="out"]').addEventListener('click', () => zoomAt(1 / STEP), on);
  section.querySelector('[data-action="reset"]').addEventListener('click', () => view && set(clampView({ k: 1, x: 0, y: 0 }, view)), on);
  explore.addEventListener('click', () => setExploring(!exploring), on);
  frame.addEventListener('keydown', e => {
    if (!exploring || !view) return;
    const moves = { ArrowLeft: [PAN, 0], ArrowRight: [-PAN, 0], ArrowUp: [0, PAN], ArrowDown: [0, -PAN] };
    if (moves[e.key]) { e.preventDefault(); set(panBy(t, ...moves[e.key], view)); }
    else if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomAt(STEP); }
    else if (e.key === '-') { e.preventDefault(); zoomAt(1 / STEP); }
    else if (e.key === 'Escape') { e.preventDefault(); setExploring(false); explore.focus(); }
  }, on);

  // ---- Data, from this site only.
  fetch(americasUrl).then(r => r.json()).then(json => {
    if (stopped) return;
    data = { ...json, coastal: coastalDots(json.dots) };
    fit();
  }).catch(error => console.warn('The map data could not load.', error));

  return {
    stop() {
      stopped = true;
      watch.disconnect(); near.disconnect(); resized.disconnect(); listeners.abort();
      scrub?.stop();
    },
  };
}
