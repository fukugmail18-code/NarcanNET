import aftermath from './art/aftermath.svg?url';
import athlete from './art/athlete.svg?url';
import dentist from './art/dentist.svg?url';
import drop from './art/drop.svg?url';
import refills from './art/refills.svg?url';
import { createGel } from './gel/renderer.js';
import { createRipple } from './gel/ripple.js';
import { startScroll } from './scroll.js';
import { createStory } from './story.js';
import { sceneAt } from './timeline.js';

const page = document.documentElement;
const CHAPTER_MIDDLE = { 1: 0.33, 2: 0.50, 3: 0.66, 4: 0.82, 5: 0.98 };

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
function enter(root, gel, undo, returning) {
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
  if (!scroll.restored && reading && !root.contains(reading)) window.scrollBy(0, reading.getBoundingClientRect().top - offset);

  let view = size();
  gel.resize(view);
  const ripple = createRipple();
  const draw = now => {
    ripple.step(Math.max(0, now - before) / 1000);
    before = now;
    story.update(sceneAt(p), p, view, now / 1000);
    gel.render(p, now / 1000, ripple.dents());
  };
  const frame = now => {
    if (!running) return;
    if (visible) draw(now);
    requestAnimationFrame(frame);
  };
  undo.push(() => { running = false; });

  const resized = new ResizeObserver(() => { view = size(); gel.resize(view); });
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
  let stopped = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    while (undo.length) undo.pop()();
  };
  (async () => {
    const gel = await createGel(canvas, { quality, shapes: { drop, aftermath, refills, dentist, athlete }, onLost: stop });
    undo.push(() => gel.dispose());
    // The browser puts a reloaded page back in place by the time it has loaded; only then take over.
    await pageLoaded();
    if (stopped) gel.dispose();
    else enter(root, gel, undo, returning);
  })().catch(error => {
    console.warn('The moving version could not start, so the still one is shown.', error);
    stop();
  });
  return stop;
}
