// The story plays itself. Once the reader reaches the logo, the drop falls on its own, the fire fills the
// screen, and each page of the story is held long enough to read before rolling on to the next.
// Any scrolling of the reader's own takes over at once; after a quiet moment the tour picks up where they are.

const MIDDLES = [0.33, 0.50, 0.66, 0.82, 0.98];
const smooth = t => t * t * (3 - 2 * t);
const SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);

/** Seconds to hold a page: a little time to look, then enough to read its words. */
function holdFor(element) {
  const words = (element?.textContent ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.min(24, 3 + words / 4);
}

/**
 * `progress()` reads the story's progress, `yAt(p)` turns a progress into a page position.
 * Returns { step(now), hold(on), stop() }: call step on every animation frame. step returns the page timer,
 * { left, total } in seconds while a page is being held for reading, or null. hold(true) pauses the show.
 */
export function startTour(root, { progress, yAt, onStart = () => {}, onEnd = () => {} }) {
  const pages = MIDDLES.map((_, i) => root.querySelector(`[data-chapter-copy="${i + 1}"]`));
  // The whole show, from the logo to the closing words.
  const SHOW = [
    { to: 0.15, s: 2.6 },   // the drop sinks, squeezes and falls
    { to: 0.2, s: 1.4 },    // it hits the flame and bursts
    { build: 1.5 },         // the fire builds up over the whole first page
    { to: 0.27, s: 1.6 },   // then it opens onto the first picture
    { to: MIDDLES[0], s: 1.2 },
  ];
  for (let i = 1; i < MIDDLES.length; i++) SHOW.push({ wait: holdFor(pages[i - 1]) }, { to: MIDDLES[i], s: 2.6 });

  let queue = [], leg = null, started = false, finished = false, quietUntil = 0, expected = null, held = false, last = 0;
  const listeners = new AbortController(), opts = { passive: true, signal: listeners.signal };
  const takeOver = e => {
    // Pressing the page timer is not scrolling.
    if (e?.target?.closest?.('.tour-timer')) return;
    leg = null;
    queue = [];
    expected = null;
    // Before the show begins, the scroll that brings them in only needs to settle.
    quietUntil = performance.now() + (started ? 5000 : 700);
  };
  window.addEventListener('wheel', takeOver, opts);
  window.addEventListener('touchstart', takeOver, opts);
  window.addEventListener('keydown', e => { if (SCROLL_KEYS.has(e.key)) takeOver(); }, opts);
  // A drag on the scrollbar shows up only as a scroll we did not make.
  window.addEventListener('scroll', () => { if (expected !== null && Math.abs(window.scrollY - expected) > 40) takeOver(); }, opts);

  /** The rest of the show from progress p: the next move ahead, after a short pause to settle. */
  const restFrom = p => {
    const next = SHOW.findIndex(s => s.to !== undefined && s.to > p + 0.01);
    if (next < 0) return [];
    if (next === 0) return SHOW.slice();
    // Stopped on a page: give it its reading time again before moving on.
    const page = MIDDLES.findIndex(m => Math.abs(m - p) < 0.03);
    return [{ wait: page >= 0 ? holdFor(pages[page]) * 0.8 : 2.5 }, ...SHOW.slice(next)];
  };

  return {
    step(now) {
      const frame = last ? now - last : 0;
      last = now;
      // Held: the clock stops, whatever is happening waits for them.
      if (held && leg) { if (leg.until !== undefined) leg.until += frame; else leg.start += frame; }
      return this.advance(now);
    },
    advance(now) {
      const p = progress();
      if (p <= 0) { started = finished = false; leg = null; queue = []; expected = null; return; }
      // Past the end of the story: only the last move, onto the closing words, may still be running. If the reader
      // left mid-show (a link or the scrollbar down the page), the show ends here instead of pulling them back up.
      if (p >= 0.975) {
        if (leg && leg.to !== undefined && leg.to >= 0.975) { /* the last move: let it finish */ } else {
          if (started) finished = true;
          leg = null; queue = []; expected = null;
          return null;
        }
      }
      if (now < quietUntil) return;
      if (!leg && !queue.length) {
        if (finished) return;
        // The show starts when the reader reaches the logo, before the drop has fallen.
        if (!started) { if (p > 0.12) return; started = true; onStart(); }
        queue = restFrom(p);
        if (!queue.length) { finished = true; return; }
      }
      if (!leg) {
        const next = queue.shift();
        if (next.build !== undefined) leg = { until: now + next.build * 1000, building: true };
        else leg = next.wait !== undefined ? { until: now + next.wait * 1000, total: next.wait } : { from: p, to: next.to, start: now, ms: next.s * 1000 };
      }
      if (leg.until !== undefined) {
        if (now >= leg.until) { leg = null; return null; }
        if (leg.building) return null; // no page timer: there is nothing to read yet
        return { left: (leg.until - now) / 1000, total: leg.total };
      }
      if (held) return null;
      const k = Math.min(1, (now - leg.start) / leg.ms), at = leg.from + (leg.to - leg.from) * smooth(k);
      expected = Math.round(yAt(at));
      window.scrollTo({ top: expected, behavior: 'instant' });
      if (k >= 1) { leg = null; if (!queue.length) { finished = true; expected = null; onEnd(); } }
    },
    hold(on) { held = on; },
    stop() { listeners.abort(); },
  };
}
