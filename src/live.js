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

/** What the reader is looking at, so switching versions does not lose their place. */
function sectionInView() {
  const middle = window.innerHeight / 2;
  return [...document.querySelectorAll('.opening, .chapter, main > section:not(#story), footer')].find(e => {
    const box = e.getBoundingClientRect();
    return box.top <= middle && box.bottom > middle;
  });
}

/**
 * Turn the still page into the scroll-driven story. Returns stop(), which turns it back.
 * If the gel cannot start or is lost later, the page goes back by itself.
 */
export function startLive(quality) {
  const root = document.querySelector('#story'), stage = root.querySelector('.stage');
  const fresh = root.querySelector('#gel').cloneNode();
  root.querySelector('#gel').replaceWith(fresh);

  const reading = window.scrollY > 0 ? sectionInView() : null;
  const offset = reading?.getBoundingClientRect().top;
  page.classList.add('live');

  const story = createStory(root), ripple = createRipple(), listeners = new AbortController();
  const size = () => ({ width: stage.clientWidth, height: stage.clientHeight });
  let view = size(), p = 0, gel = null, visible = true, stopped = false, before = performance.now();

  const chapter = reading?.dataset.chapterCopy;
  const scroll = startScroll({ element: root, at: chapter && CHAPTER_MIDDLE[chapter], onProgress: next => { p = next; } });
  if (reading && !root.contains(reading)) window.scrollBy(0, reading.getBoundingClientRect().top - offset);

  const draw = now => {
    ripple.step(Math.max(0, now - before) / 1000);
    before = now;
    story.update(sceneAt(p), p, view, now / 1000);
    gel?.render(p, now / 1000, ripple.dents());
  };
  const frame = now => {
    if (stopped) return;
    if (visible) draw(now);
    requestAnimationFrame(frame);
  };

  const resized = new ResizeObserver(() => { view = size(); gel?.resize(view); });
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
  resized.observe(stage);
  seen.observe(root);

  const poke = (e, strength) => { if (visible) ripple.poke(e.clientX, e.clientY - stage.getBoundingClientRect().top, strength); };
  const options = { passive: true, signal: listeners.signal };
  window.addEventListener('pointermove', e => {
    const speed = Math.hypot(e.movementX, e.movementY);
    if (speed > 2) poke(e, Math.min(1, speed / 40));
  }, options);
  window.addEventListener('pointerdown', e => poke(e, 1), options);

  function stop() {
    if (stopped) return;
    const inStory = root.getBoundingClientRect().bottom > window.innerHeight / 2;
    const at = inStory ? root.querySelector(`[data-chapter-copy="${sceneAt(p).chapter}"]`) : sectionInView();
    const top = inStory ? 0 : at?.getBoundingClientRect().top;
    stopped = true;
    listeners.abort();
    resized.disconnect();
    seen.disconnect();
    scroll.stop();
    gel?.dispose();
    page.classList.remove('live', 'gel-ready');
    story.release();
    if (at) window.scrollBy(0, at.getBoundingClientRect().top - top);
    else window.scrollTo(0, 0);
  }

  requestAnimationFrame(frame);
  createGel(fresh, { quality, shapes: { drop, aftermath, refills, dentist, athlete }, onLost: stop }).then(made => {
    if (stopped) return made.dispose();
    gel = made;
    gel.resize(view);
    draw(performance.now());
    page.classList.add('gel-ready');
  }).catch(error => {
    console.warn('The moving version could not start, so the still one is shown.', error);
    stop();
  });

  return stop;
}
