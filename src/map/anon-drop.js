// The little drop by the ANON title: the logo's badge, coin-sized. When the map first comes into view it
// squeezes out its drop, the drop falls onto Philadelphia, and the map catches fire where it lands.
// The fire burns, then dies down, and the badge fills up again. It plays once per visit, only in the
// moving version with motion on. In the still version the badge simply sits there with its drop.
import { burstPlan, FIRE } from '../fluid/splash.js';
import { span } from '../timeline.js';

/** Seconds from the start: the squeeze ends, the drop lands, the fire is out. */
export const SQUEEZE = 0.7, LAND = 1.55, END = 7.5;
const BURN = 4.5, FLAME_EVERY = 0.08;

/** Everything about the drop at `seconds` after it starts. Pure, so a frame never depends on the last one. */
export function dropAt(seconds) {
  const squeeze = span(seconds, 0, SQUEEZE);
  const u = span(seconds, SQUEEZE, LAND);
  return {
    squeeze,
    // Gravity: it picks up speed all the way down.
    fall: u * u,
    speed: u,
    falling: seconds > SQUEEZE && seconds < LAND,
    landed: seconds >= LAND,
    fire: seconds < LAND ? 0 : 1 - span(seconds, BURN, END),
    refill: span(seconds, LAND + 0.3, LAND + 1.1),
    done: seconds >= END,
  };
}

/** Where the falling drop is, `fall` 0..1 of the way from `from` to `to`. It drifts sideways early, then drops. */
export function fallPoint([sx, sy], [ex, ey], fall) {
  return [sx + (ex - sx) * (1 - (1 - fall) ** 2), sy + (ey - sy) * fall];
}

/** The fire where the drop lands: the story's burst, made small and slow so it burns on one spot and rises. */
export function mapFirePlan(at, view) {
  return burstPlan(at, view, 8).map(s => ({
    ...s,
    x: at.x + (s.x - at.x) * 0.6, y: at.y + (s.y - at.y) * 0.6,
    dx: s.dx * 0.06, dy: Math.min(-80, s.dy * 0.12),
    radius: s.radius * 0.45,
  }));
}

/** One tongue of flame rising from the spot; `n` picks its colour. */
export function flame({ x, y }, size, n) {
  const colours = [FIRE.white, FIRE.orange, FIRE.orange, FIRE.rust];
  return {
    x: x + (Math.random() - 0.5) * size * 0.5, y,
    dx: (Math.random() - 0.5) * 50, dy: -(150 + 110 * Math.random()),
    radius: size * (0.4 + 0.25 * Math.random()), color: colours[n % colours.length], strength: n % 4 === 0 ? 0.7 : 1.4,
  };
}

/**
 * Run the drop. `landing()` gives the landing spot in the map's own pixels, or null while the map is not ready.
 * `makeFluid(canvas)` makes the fire, and may reject: then the drop still falls, without fire.
 */
export function startAnonDrop({ section, badge, tear, fire, map, landing, makeFluid }) {
  const page = document.documentElement;
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const badgeDrop = badge.querySelector('.badge-drop');
  let played = false, running = false, startedAt = 0, frame = 0, fluid = null, burst = false, flameAt = 0, flames = 0;
  let from = null, to = null, spot = null, last = 0, visible = false;

  const allowed = () => page.classList.contains('live') && page.classList.contains('gel-ready') && !quiet.matches;
  const say = state => { section.dataset.drop = state; };
  say(allowed() ? 'waiting' : 'still');

  function reset() {
    tear.style.removeProperty('transform');
    tear.style.removeProperty('opacity');
    badgeDrop.style.removeProperty('transform');
    fire.style.removeProperty('opacity');
    fluid?.dispose();
    fluid = null;
  }

  function measure() {
    // The tear is an SVG element, which has no offsetParent: its layer is its parent.
    const stage = tear.parentElement?.getBoundingClientRect(), mapBox = map.getBoundingClientRect();
    const wanted = landing();
    if (!stage || !wanted) return false;
    const d = badgeDrop.getBoundingClientRect();
    from = [d.left + d.width / 2 - stage.left, d.bottom - d.height * 0.3 - stage.top];
    // If the spot is cropped out of the map's frame, fall straight down into it instead.
    const inside = wanted[0] > 8 && wanted[0] < mapBox.width - 8 && wanted[1] > 8 && wanted[1] < mapBox.height - 8;
    spot = inside ? wanted : [from[0] - (mapBox.left - stage.left), mapBox.height * 0.4];
    to = [spot[0] + mapBox.left - stage.left, spot[1] + mapBox.top - stage.top];
    return true;
  }

  function show(seconds, step) {
    const d = dropAt(seconds);
    badgeDrop.style.transform = !d.falling && !d.landed
      ? `scale(${1 - 0.12 * d.squeeze}, ${1 + 0.22 * d.squeeze})`
      : `scale(${d.refill})`;
    if (d.falling) {
      const [x, y] = fallPoint(from, to, d.fall), stretch = 1 + 0.6 * d.speed;
      tear.style.opacity = 1;
      tear.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -70%) scale(${(1 / Math.sqrt(stretch)).toFixed(3)}, ${stretch.toFixed(3)})`;
    } else {
      tear.style.opacity = 0;
    }
    if (d.landed && !burst) {
      burst = true;
      say('landed');
      if (fluid) {
        const box = map.getBoundingClientRect();
        fluid.burst(mapFirePlan({ x: spot[0], y: spot[1] }, { width: box.width, height: box.height }));
        flameAt = seconds;
      }
    }
    if (fluid && burst) {
      // Keep feeding the flames for a while, so it burns on the spot instead of just puffing out.
      if (seconds < BURN && seconds - flameAt >= FLAME_EVERY) {
        flameAt = seconds;
        fluid.burst([flame({ x: spot[0], y: spot[1] }, 40, flames++)]);
      }
      fire.style.opacity = d.fire;
      fluid.step(step);
    }
    return d.done;
  }

  const loop = now => {
    if (!running) return;
    const seconds = (now - startedAt) / 1000, step = (now - last) / 1000;
    last = now;
    if (show(seconds, step)) {
      running = false;
      reset();
      say('done');
      return;
    }
    frame = requestAnimationFrame(loop);
  };

  function start() {
    if (played || running || !visible || !allowed() || !measure()) return;
    played = running = true;
    say('falling');
    makeFluid(fire).then(made => {
      if (!running) { made.dispose(); return; }
      const box = map.getBoundingClientRect();
      made.resize({ width: box.width, height: box.height });
      fluid = made;
      fire.dataset.fire = 'on';
    }, error => {
      fire.dataset.fire = 'none';
      console.warn('The fire on the map could not start; the drop falls without it.', error);
    });
    startedAt = last = performance.now();
    frame = requestAnimationFrame(loop);
  }

  // Leaving the moving version, or turning motion off, puts everything back.
  function follow() {
    if (!allowed()) {
      if (running) { running = false; cancelAnimationFrame(frame); reset(); }
      say(played ? 'done' : 'still');
      return;
    }
    if (!played) say('waiting');
    start();
  }
  const watch = new MutationObserver(follow);
  watch.observe(page, { attributes: true, attributeFilter: ['class'] });
  quiet.addEventListener('change', follow);
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); }, { threshold: 0.3 });
  seen.observe(map);

  return {
    /** The map is ready to be landed on. */
    ready: start,
    stop() {
      running = false;
      cancelAnimationFrame(frame);
      watch.disconnect(); seen.disconnect();
      quiet.removeEventListener('change', follow);
      reset();
    },
  };
}
