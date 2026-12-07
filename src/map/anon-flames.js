// Flames around the ANON map: small fires flare up here and there along the edges of the frame,
// burn for a moment and die out while others catch somewhere else. They never land in the middle,
// so the map and the words stay clear. Only in the moving version with motion on, while it is on screen.
import { FIRE } from '../fluid/splash.js';

const FLAME_EVERY = 0.09;

/** The point `u` (0..1, wrapping) of the way round the frame `size`, `inset` pixels in, from top left clockwise. */
export function edgePoint(u, { width, height }, inset) {
  const w = width - 2 * inset, h = height - 2 * inset, perimeter = 2 * (w + h);
  let d = ((u % 1) + 1) % 1 * perimeter;
  if (d < w) return [inset + d, inset];
  d -= w;
  if (d < h) return [inset + w, inset + d];
  d -= h;
  if (d < w) return [inset + w - d, inset + h];
  d -= w;
  return [inset, inset + h - d];
}

/** How many fires burn at once, and how big their flames are: fewer and smaller on a small screen. */
export function fireScale({ width, height }) {
  return {
    fires: Math.max(2, Math.min(6, Math.round((width * height) / 220000))),
    size: Math.round(Math.max(16, Math.min(34, Math.min(width, height) * 0.045))),
  };
}

/** A random place for a fire: somewhere in the band along the frame's edges. */
export function fireSpot(size, random = Math.random) {
  const short = Math.min(size.width, size.height);
  return edgePoint(random(), size, short * (0.03 + 0.12 * random()));
}

/** One tongue of flame rising from `at`; `n` picks its colour. */
export function flame([x, y], size, n, random = Math.random) {
  const colours = [FIRE.white, FIRE.orange, FIRE.orange, FIRE.rust];
  return {
    x: x + (random() - 0.5) * size * 0.5, y,
    dx: (random() - 0.5) * 50, dy: -(150 + 110 * random()),
    radius: size * (0.4 + 0.25 * random()), color: colours[n % colours.length], strength: n % 4 === 0 ? 0.7 : 1.4,
  };
}

/**
 * Keep fires burning round the edges of `stage`, drawn by the fluid that `makeFluid(fire)` makes.
 * If that fails, there are simply no flames. Returns stop().
 */
export function startAnonFlames({ section, stage, fire, makeFluid }) {
  const page = document.documentElement;
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  let fluid = null, asked = false, visible = false, running = false, frame = 0, last = 0, clock = 0, flames = 0, stopped = false;
  const fires = [];

  const allowed = () => page.classList.contains('live') && page.classList.contains('gel-ready') && !quiet.matches;
  const say = state => { section.dataset.flames = state; fire.style.opacity = state === 'burning' ? 1 : 0; };
  const size = () => { const box = stage.getBoundingClientRect(); return { width: box.width, height: box.height }; };

  function tick(now) {
    if (!running) return;
    const step = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += step;
    const frameSize = size(), scale = fireScale(frameSize);
    fires.length = Math.min(fires.length, scale.fires);
    // Fires that have burnt out catch again somewhere else, a little later.
    for (let i = 0; i < scale.fires; i++) {
      if (!fires[i] || clock > fires[i].until) {
        fires[i] = { at: fireSpot(frameSize), from: clock + Math.random() * 0.8, until: clock + 1.2 + Math.random() * 1.8, fed: 0 };
      }
      const f = fires[i];
      if (clock >= f.from && clock - f.fed >= FLAME_EVERY) {
        f.fed = clock;
        fluid.burst([flame(f.at, scale.size, flames++)]);
      }
    }
    fluid.step(step);
    frame = requestAnimationFrame(tick);
  }

  function follow() {
    if (stopped) return;
    if (!allowed()) {
      running = false;
      cancelAnimationFrame(frame);
      fluid?.dispose();
      fluid = null; asked = false;
      say('still');
      return;
    }
    if (!fluid) {
      if (!asked) {
        asked = true;
        say('starting');
        makeFluid(fire).then(made => {
          if (stopped || !allowed()) { made.dispose(); asked = false; return; }
          fluid = made;
          fluid.resize(size());
          fire.dataset.fire = 'on';
          follow();
        }, error => {
          fire.dataset.fire = 'none';
          say('none');
          console.warn('The flames round the map could not start.', error);
        });
      }
      return;
    }
    if (visible && !running) {
      running = true;
      last = performance.now();
      say('burning');
      frame = requestAnimationFrame(tick);
    } else if (!visible && running) {
      running = false;
      cancelAnimationFrame(frame);
      say('resting');
    }
  }

  const watch = new MutationObserver(follow);
  watch.observe(page, { attributes: true, attributeFilter: ['class'] });
  quiet.addEventListener('change', follow);
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; follow(); });
  seen.observe(stage);
  const resized = new ResizeObserver(() => fluid?.resize(size()));
  resized.observe(stage);
  say(allowed() ? 'starting' : 'still');

  return {
    stop() {
      stopped = true; running = false;
      cancelAnimationFrame(frame);
      watch.disconnect(); seen.disconnect(); resized.disconnect();
      quiet.removeEventListener('change', follow);
      fluid?.dispose();
    },
  };
}
