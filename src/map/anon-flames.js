// A line of fire round the ANON map. An invisible cursor travels round a rectangle framing the map as you
// scroll, and drags flame behind it the way a mouse drags colour through the story's fire. Nothing shows
// until you start scrolling; scroll back and it runs back. It flows rather than swirls.
// Only in the moving version with motion on, while the map is on screen.
import { FIRE } from '../fluid/splash.js';

/** Times round the rectangle over the map's whole scroll. */
const LOOPS = 1;
// SPEED and LIFT are in the fluid's own units: kept low so the flame drifts with the cursor and rises a
// touch, instead of punching vortex rings into the fluid.
const STEP = 9, MOST = 60, SPEED = 10, LIFT = 6, SIZE = 11, PAD = 8, MARGIN = 6, REST_MS = 4000;

/**
 * The rectangle the flame runs round: `pad` pixels outside the map's box, but never closer than `margin`
 * to the stage's edges, so on a phone, where the map is wider than the screen, the whole frame still shows.
 * Both boxes are { left, top, width, height } on the page; the result is in the stage's own pixels.
 */
export function frameAround(map, stage, pad = PAD, margin = MARGIN) {
  const left = Math.max(map.left - stage.left - pad, margin);
  const top = Math.max(map.top - stage.top - pad, margin);
  const right = Math.min(map.left + map.width - stage.left + pad, stage.width - margin);
  const bottom = Math.min(map.top + map.height - stage.top + pad, stage.height - margin);
  return { x: left, y: top, width: right - left, height: bottom - top };
}

/** The point `u` (wrapping) of the way round `rect` { x, y, width, height }, clockwise from its top left corner. */
export function rectPoint(u, { x, y, width, height }) {
  let d = (u - Math.floor(u)) * 2 * (width + height);
  if (d <= width) return [x + d, y];
  d -= width;
  if (d <= height) return [x + width, y + d];
  d -= height;
  if (d <= width) return [x + width - d, y + height];
  d -= width;
  return [x, y + height - d];
}

/**
 * The flame the cursor leaves going from `from` to `to` (positions round `rect`, as for rectPoint):
 * a splat every `step` pixels, pushed the way it is going and a little upward. At most MOST splats.
 */
export function trail(from, to, rect, step = STEP) {
  const perimeter = 2 * (rect.width + rect.height), distance = Math.abs(to - from) * perimeter;
  const count = Math.min(MOST, Math.floor(distance / step + 1e-9));
  const way = Math.sign(to - from), nudge = (way * 0.5) / perimeter;
  const colours = [FIRE.white, FIRE.orange, FIRE.orange, FIRE.rust];
  return Array.from({ length: count }, (_, i) => {
    const u = from + ((to - from) * (i + 1)) / count;
    // Which way the cursor came from: half a pixel back along its path.
    const [x, y] = rectPoint(u, rect), [px, py] = rectPoint(u - nudge, rect);
    const length = Math.hypot(x - px, y - py) || 1;
    return {
      x, y, dx: ((x - px) / length) * SPEED, dy: ((y - py) / length) * SPEED - LIFT,
      radius: SIZE, color: colours[i % colours.length], strength: i % 4 === 0 ? 0.6 : 1.2,
    };
  });
}

/** Run the line of fire round `map`, drawn by the fluid `makeFluid(fire)` makes over `stage`. Returns stop(). */
export function startAnonFlames({ section, stage, map, fire, makeFluid }) {
  const page = document.documentElement;
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  let fluid = null, asked = false, visible = false, running = false, stopped = false;
  let frame = 0, last = 0, moved = 0, at = null;

  const allowed = () => page.classList.contains('live') && page.classList.contains('gel-ready') && !quiet.matches;
  const say = state => { section.dataset.flames = state; };
  const size = () => { const box = stage.getBoundingClientRect(); return { width: box.width, height: box.height }; };
  const frameRect = () => frameAround(map.getBoundingClientRect(), stage.getBoundingClientRect());
  const cursor = () => +(section.dataset.progress || 0) * LOOPS;

  function tick(now) {
    if (!running) return;
    const seconds = Math.min(0.05, (now - last) / 1000);
    last = now;
    const u = cursor();
    if (at == null) at = u;
    if (u !== at) {
      fluid.burst(trail(at, u, frameRect()));
      at = u;
      moved = now;
      fire.style.opacity = 1;
      say('burning');
    }
    fluid.step(seconds);
    // Once the scroll has been still a while and the flame has burnt away, rest until the next scroll.
    if (now - moved > REST_MS) {
      running = false;
      if (section.dataset.flames === 'burning') say('resting');
      return;
    }
    frame = requestAnimationFrame(tick);
  }

  function wake() {
    if (stopped || running || !fluid || !visible || !allowed()) return;
    running = true;
    last = moved = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function follow() {
    if (stopped) return;
    if (!allowed()) {
      running = false;
      cancelAnimationFrame(frame);
      fluid?.dispose();
      fluid = null; asked = false; at = null;
      fire.style.opacity = 0;
      say('still');
      return;
    }
    if (!fluid && !asked) {
      asked = true;
      say('waiting');
      makeFluid(fire).then(made => {
        if (stopped || !allowed()) { made.dispose(); asked = false; return; }
        fluid = made;
        fluid.resize(size());
        fire.dataset.fire = 'on';
        wake();
      }, error => {
        fire.dataset.fire = 'none';
        say('none');
        console.warn('The fire round the map could not start.', error);
      });
    }
    if (visible) { wake(); return; }
    running = false;
    cancelAnimationFrame(frame);
    if (section.dataset.flames === 'burning') say('resting');
  }

  const watch = new MutationObserver(follow);
  watch.observe(page, { attributes: true, attributeFilter: ['class'] });
  quiet.addEventListener('change', follow);
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; follow(); });
  seen.observe(stage);
  const resized = new ResizeObserver(() => fluid?.resize(size()));
  resized.observe(stage);
  const listeners = new AbortController();
  window.addEventListener('scroll', wake, { passive: true, signal: listeners.signal });
  say(allowed() ? 'waiting' : 'still');

  return {
    stop() {
      stopped = true; running = false;
      cancelAnimationFrame(frame);
      watch.disconnect(); seen.disconnect(); resized.disconnect(); listeners.abort();
      quiet.removeEventListener('change', follow);
      fluid?.dispose();
    },
  };
}
