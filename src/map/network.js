// ANON: one big map. The world in dots, lit like the planets, with words that assemble out of symbols as you scroll,
// and the triangle of bouncing globes over the Pacific (triangle.js). The second page (the network and ANON-NET) is
// gone, so nothing here opens it any more; its code stays below, unused, in case it comes back.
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
import { createFluid } from '../fluid/sim.js';
import { startAnonFlames } from './anon-flames.js';
import { startAnonTitle } from './anon-title.js';
import { startTriangle } from './triangle.js';
import { startMapMotion } from './map-motion.js';
import { scrambleLine } from './scramble.js';
import { SITES, spreadAt } from './spread.js';
import { centreOn, clampView, panBy, zoomBy } from './zoom.js';

const US = [-96, 38];
const PAN = 80, STEP = 2, TOWNS_FROM = 24, FPS = 30, DRAW_SECONDS = 3, LIT = 0.5;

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
  let liquid = null, progress = 1, scrub = null, explode = null, triangle = null;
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
    if (quiet.matches && liquid) liquid.redrawLines(0);
  }
  const follow = () => {
    if (live() && !scrub) scrub = startSection(section, p => { progress = p; showWords(); });
    if (!live() && scrub) { scrub.stop(); scrub = null; }
    if (!live()) progress = 1;
    showWords();
  };
  const watch = new MutationObserver(follow);
  watch.observe(page, { attributes: true, attributeFilter: ['class'] });

  // ---- The moving background behind the map. Only a still of it with motion off.
  const motion = startMapMotion(box, { quiet });

  // ---- The title: the big word made of small letters.
  const title = startAnonTitle(section.querySelector('.anon-title'), { quiet, button: section.querySelector('.anon-pause') });

  // ---- A line of fire round the map, drawn by an invisible cursor as you scroll. No swirl, so it flows
  // along the frame instead of spinning, and it fades fast enough that no smoke settles over the map.
  const flames = startAnonFlames({
    section, stage: section.querySelector('.network-stage'), map: box, fire: section.querySelector('.anon-fire'),
    makeFluid: canvas => createFluid(canvas, { quality: 'light', fade: 1, swirl: 0 }),
  });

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
  let caged = []; // the place names shown over the cage
  function drawNetwork() {
    const { ctx, width, height } = sizeCanvas(net);
    ctx.clearRect(0, 0, width, height); // the moving background (map-motion.js) shows through
    const cell = map.scale * 0.6 * Math.PI / 180 * t.k;
    drawDots(ctx, layers.dots, usa.coastal, t, view, {
      radius: Math.min(2.4, Math.max(0.6, cell * 0.24)), inland: 'rgb(120 140 175 / 0.32)', coast: 'rgb(150 170 205 / 0.6)',
    });
    drawLines(ctx, layers.coast, t, { colour: `rgb(150 170 205 / ${Math.min(0.6, 0.12 + t.k * 0.04).toFixed(3)})`, width: 0.8 });
    if (t.k >= 2) drawLines(ctx, layers.states, t, { colour: `rgb(150 170 205 / ${Math.min(0.4, 0.06 + t.k * 0.02).toFixed(3)})`, width: 0.6 });
    // The orange lines are the plain network's only: ANON-NET has the cage.
    if (state !== 'explode') drawSpread(ctx, spreadAt(spread), layers.at, t);
    if (t.k >= TOWNS_FROM && !townsAsked) loadTowns();
    const labels = visibleLabels(places ?? usa.cities, t, view, map.project);
    if (state === 'explode') {
      // ANON-NET is North America alone: South America's corner of the frame is left empty.
      const [sx, sy] = map.project([-77.4, 12.8]), x = sx * t.k + t.x, y = sy * t.k + t.y;
      ctx.clearRect(x, y, width, height);
      // The names go over the cage, so its canvas draws them.
      caged = labels.filter(l => l.ty < y - 6 || l.tx < x - 60);
      return;
    }
    drawLabels(ctx, labels);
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
  function showNetwork() {
    revealedAt = performance.now();
    spread = quiet.matches ? 1 : 0;
    fitNetwork();
    if (!view) return;
    // A tall frame would show both continents small; open on the country instead.
    t = view.height > view.width * 0.9 ? centreOn(map.project([-92, 37]), 2.4, view) : clampView({ k: 1, x: 0, y: 0 }, view);
    report();
    dirty = true;
  }
  function setState(next) {
    if (state === next) return;
    const was = state;
    state = next;
    section.dataset.state = next;
    // ANON-NET: this same network map, with the cage and the globes over it (anon-explode.js).
    if (next === 'explode') { setExploring(false); showNetwork(); explode?.open(); showLit(); return; }
    if (was === 'explode') explode?.close();
    if (next === 'network') {
      showNetwork();
    } else {
      setExploring(false);
      t = view ? clampView({ k: 1, x: 0, y: 0 }, view) : t;
      report();
      liquid?.resize();
      if (quiet.matches) liquid?.settle();
      showWords();
    }
    showLit();
    dirty = true;
  }
  const reveal = () => {}; // the network page is gone

  // ---- One loop: the liquid at 30 fps while the world shows; the network when something changed.
  let last = 0, before = performance.now();
  const loop = now => {
    if (stopped) return;
    if (seen && state === 'world' && liquid && !quiet.matches && now - last >= 1000 / FPS) {
      liquid.frame((now - before) / 1000, now / 1000);
      before = last = now;
    }
    const mapped = state === 'network' || state === 'explode';
    if (mapped && spread < 1) {
      spread = ease(Math.min(1, (now - revealedAt) / 1000 / DRAW_SECONDS));
      showLit();
      dirty = true;
    }
    if (seen && mapped && usa && view && dirty) { dirty = false; drawNetwork(); }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  const near = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen) { dirty = true; before = performance.now(); } }, { rootMargin: '200px' });
  near.observe(section);
  const resized = new ResizeObserver(() => {
    if (liquid) {
      liquid.resize();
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
    if (state === 'world' || !(e.ctrlKey || e.metaKey || exploring)) return;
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
  act('show', () => setState('explode'));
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
    liquid = createLiquid(liquidCanvas, linesCanvas, world);
    liquid.resize();
    if (quiet.matches) liquid.settle();
    showWords();
    triangle = startTriangle(box, world, { quiet, fit: () => liquid?.fit ?? null, paint: () => liquid?.paint ?? null });
    usa = { ...americas, coastal: coastalDots(americas.dots) };
    fitNetwork();
    section.dataset.ready = 'true';
  }).catch(error => console.warn('The map data could not load.', error));

  return {
    title,
    stop() {
      stopped = true;
      watch.disconnect(); near.disconnect(); resized.disconnect(); listeners.abort();
      scrub?.stop();
      title.stop();
      flames.stop();
      motion.stop();
      explode?.stop();
      triangle?.stop();
    },
  };
}
