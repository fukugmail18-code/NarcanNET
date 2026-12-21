import aftermath from './art/aftermath.svg?url';
import athlete from './art/athlete.svg?url';
import dentist from './art/dentist.svg?url';
import drop from './art/drop.svg?url';
import refills from './art/refills.svg?url';
import { burstPlan, CURSORS, cursorAt, IMPACT, splashAt } from './fluid/splash.js';
import { createFluid } from './fluid/sim.js';
import { createGel } from './gel/renderer.js';
import { figureBox, gelAt } from './gel/geometry.js';
import { createRipple } from './gel/ripple.js';
import { startScroll } from './scroll.js';
import { startSections } from './sections.js';
import { createStory } from './story.js';
import { startTour } from './tour.js';
import { announce, cameFromRespond, createTimer } from './banner.js';
import { sceneAt } from './timeline.js';

const page = document.documentElement;
const CHAPTER_MIDDLE = { 1: 0.33, 2: 0.50, 3: 0.66, 4: 0.82, 5: 0.98 };
const DRAIN_SECONDS = 0.5;

/**
 * The fire burst: scroll position decides when it is seen, bursts and drains; the swirling runs on the clock.
 * Without a fluid (the device could not run it) it only reports 'idle'.
 */
function createSplash(stage, fluid, quality) {
  const canvas = stage.querySelector('#fluid');
  let state = 'idle', bursts = 0, drain = 0, at = 0, clock = 0, view = { width: 1, height: 1 };
  const show = () => { stage.dataset.splash = state; stage.dataset.bursts = bursts; };
  show();
  if (!fluid) return { resize() {}, update() {}, stir() {} };
  return {
    resize(next) { view = next; fluid.resize(next); },
    update(p, seconds) {
      at = p;
      const s = splashAt(p);
      if (s.opacity > 0 && state !== 'burst') {
        // Arriving in the burst from above, or straight into it after a reload: the drop has just landed.
        const drop = gelAt(IMPACT, view, 0).drop;
        fluid.clear();
        // Centred on the screen, so the new world fills it evenly even when the logo sits to one side.
        fluid.burst(burstPlan({ x: view.width / 2, y: drop.y + drop.ry }, view, quality === "light" ? 8 : 14));
        state = 'burst';
        bursts++;
        drain = 0;
        show();
      } else if (p < IMPACT && state === 'burst') {
        state = 'drained';
        drain = DRAIN_SECONDS;
        show();
      }
      if (drain > 0) {
        drain = Math.max(0, drain - seconds);
        if (drain === 0) fluid.clear();
      }
      canvas.style.opacity = Math.max(s.opacity, drain / DRAIN_SECONDS);
      canvas.style.backgroundColor = `rgb(30 30 30 / ${s.veil})`;
      fluid.smoke(s.soot);
      // Invisible cursors keep spinning the fire and smoke round every room, so it fills the whole room
      // without the reader moving the mouse. They start once the burst has spread.
      if (p > 0.2 && state === 'burst') {
        clock += Math.min(seconds, 0.1);
        for (let i = 0; i < CURSORS; i++) {
          const c = cursorAt(clock, view, i);
          fluid.stir(c.x, c.y, c.dx, c.dy, { room: true });
        }
      }
      // While the first page's fire builds, it also climbs from along the floor until it fills the screen.
      if (p > IMPACT + 0.02 && p < 0.25 && state === 'burst') {
        clock += Math.min(seconds, 0.1);
        for (let i = 0; i < 3; i++) {
          const sway = Math.sin(clock * (1.7 + i * 0.4) + i * 2) * 0.12;
          fluid.stir(view.width * (0.18 + 0.32 * i + sway), view.height * 0.97, sway * 60, -view.height * 0.022, { room: true });
        }
      }
      // In the rooms the smoke thins over the figure, so the fire fills the room but never buries who is in it.
      if (p > 0.25) {
        const f = figureBox(view);
        canvas.style.maskImage = canvas.style.webkitMaskImage =
          `radial-gradient(circle at ${f.x.toFixed(0)}px ${f.y.toFixed(0)}px, rgb(0 0 0 / 0.28) ${(f.size * 0.3).toFixed(0)}px, #000 ${(f.size * 0.62).toFixed(0)}px)`;
      } else {
        canvas.style.maskImage = canvas.style.webkitMaskImage = '';
      }
      if (s.running || drain > 0) fluid.step(seconds);
    },
    stir(x, y, dx, dy) { if (state === 'burst' && splashAt(at).opacity > 0) fluid.stir(x, y, dx, dy); },
  };
}

const pageLoaded = () => document.readyState === 'complete'
  ? Promise.resolve() : new Promise(done => window.addEventListener('load', () => setTimeout(done), { once: true }));

/** What the reader is looking at, so switching versions does not lose their place. */
function sectionInView() {
  const middle = window.innerHeight / 2;
  return [...document.querySelectorAll('.opening, .chapter, main > section:not(#story), footer')].find(e => {
    const box = e.getBoundingClientRect();
    return box.top <= middle && box.bottom > middle;
  });
}

/** Switch the page to the moving version. Each step adds its own reversal to `undo`. */
function enter(root, gel, fluid, quality, undo, returning) {
  const stage = root.querySelector('.stage');
  const reading = window.scrollY > 0 ? sectionInView() : null;
  const offset = reading?.getBoundingClientRect().top;
  const size = () => ({ width: stage.clientWidth, height: stage.clientHeight });
  let p = 0, visible = true, running = true, before = performance.now();

  // Runs last: put the reader back where they were, now in the still version.
  let place = () => {};
  undo.push(() => place());

  page.classList.add('live');
  undo.push(() => page.classList.remove('live', 'gel-ready'));
  const story = createStory(root);
  undo.push(() => story.release());

  const scroll = startScroll({
    element: root, returning, at: CHAPTER_MIDDLE[reading?.dataset.chapterCopy], onProgress: next => { p = next; },
  });
  undo.push(() => scroll.stop());
  // The story plays itself once the reader reaches it; their own scrolling always wins.
  // Visitors sent here by the nurse-first edition are told when the story takes over the scrolling and when it hands it back.
  const told = cameFromRespond();
  const tour = startTour(root, {
    progress: () => p, yAt: scroll.yAt,
    onStart: () => { if (told) announce('Autoscroll activated, stop scrolling'); },
    onEnd: () => { if (told) announce('Start scrolling'); },
  });
  // For them too, a button fills up as each page's reading time runs out; holding it pauses the story.
  const timer = told ? createTimer(on => tour.hold(on)) : null;
  if (timer) undo.push(() => timer.remove());
  undo.push(() => tour.stop());
  const sections = startSections(document);
  undo.push(() => sections.stop());
  if (!scroll.restored && reading && !root.contains(reading)) window.scrollBy(0, reading.getBoundingClientRect().top - offset);

  let view = size();
  gel.resize(view);
  const splash = createSplash(stage, fluid, quality);
  splash.resize(view);
  undo.push(() => { delete stage.dataset.splash; delete stage.dataset.bursts; });
  const ripple = createRipple();
  const draw = now => {
    const seconds = Math.max(0, now - before) / 1000;
    ripple.step(seconds);
    before = now;
    story.update(sceneAt(p), p, view, now / 1000);
    gel.render(p, now / 1000, ripple.dents());
    splash.update(p, seconds);
  };
  const frame = now => {
    if (!running) return;
    if (visible) draw(now);
    const reading = tour.step(now);
    timer?.show(reading);
    requestAnimationFrame(frame);
  };
  undo.push(() => { running = false; });

  const resized = new ResizeObserver(() => { view = size(); gel.resize(view); splash.resize(view); });
  resized.observe(stage);
  undo.push(() => resized.disconnect());
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
  seen.observe(root);
  undo.push(() => seen.disconnect());

  const listeners = new AbortController(), options = { passive: true, signal: listeners.signal };
  undo.push(() => listeners.abort());
  const poke = (e, strength) => { if (visible) ripple.poke(e.clientX, e.clientY - stage.getBoundingClientRect().top, strength); };
  window.addEventListener('pointermove', e => {
    const speed = Math.hypot(e.movementX, e.movementY);
    if (speed > 2) poke(e, Math.min(1, speed / 40));
    if (speed > 0 && visible) splash.stir(e.clientX, e.clientY - stage.getBoundingClientRect().top, e.movementX, e.movementY);
  }, options);
  window.addEventListener('pointerdown', e => poke(e, 1), options);
  // Keyboard users reach the closing link before they have scrolled to it.
  root.querySelector('.ending').addEventListener('focusin', () => { if (p < 0.97) scroll.goTo(CHAPTER_MIDDLE[5]); }, options);

  undo.push(() => {
    const inStory = root.getBoundingClientRect().bottom > window.innerHeight / 2;
    const at = inStory ? root.querySelector(`[data-chapter-copy="${sceneAt(p).chapter}"]`) : sectionInView();
    const top = inStory ? 0 : at?.getBoundingClientRect().top;
    place = () => { if (at) window.scrollBy(0, at.getBoundingClientRect().top - top); else window.scrollTo(0, 0); };
  });

  draw(performance.now());
  page.classList.add('gel-ready');
  requestAnimationFrame(frame);
}

/**
 * Turn the still page into the scroll-driven story once the gel can draw. Returns stop(), which turns it back.
 * If anything fails, at the start or later, the page goes back to the still version by itself.
 */
export function startLive(quality, { returning = false } = {}) {
  const root = document.querySelector('#story'), canvas = root.querySelector('#gel').cloneNode(), undo = [];
  root.querySelector('#gel').replaceWith(canvas);
  // A fresh canvas each time, so a context from an earlier start is never reused.
  const fluidCanvas = root.querySelector('#fluid').cloneNode();
  root.querySelector('#fluid').replaceWith(fluidCanvas);
  const noFluid = new URLSearchParams(location.search).get('fluid') === 'off';
  let stopped = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    while (undo.length) undo.pop()();
  };
  (async () => {
    // Some devices allow only one more 3D context. Then the jelly splatter stays instead of the fire.
    const fluid = noFluid ? null : await createFluid(fluidCanvas, { quality }).catch(error => {
      console.warn('The fire burst could not start, so the jelly splatter is shown.', error);
      return null;
    });
    if (fluid) undo.push(() => fluid.dispose());
    const gel = await createGel(canvas, { quality, shapes: { drop, aftermath, refills, dentist, athlete }, onLost: stop, splatter: !fluid });
    undo.push(() => gel.dispose());
    // The browser puts a reloaded page back in place by the time it has loaded; only then take over.
    await pageLoaded();
    if (stopped) { gel.dispose(); fluid?.dispose(); }
    else enter(root, gel, fluid, quality, undo, returning);
  })().catch(error => {
    console.warn('The moving version could not start, so the still one is shown.', error);
    stop();
  });
  return stop;
}
