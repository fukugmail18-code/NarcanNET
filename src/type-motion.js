// Display type that arrives with attitude when it comes into view, and again each time it comes back:
//   gun     letters fire in from the left in short bursts, like a machine gun
//   scatter letters pop in at random, here and there
//   sway    letters scatter in, then each word rocks gently, like a boat on the water
// Mark an element with data-type-motion="gun|scatter|sway". With motion off, nothing moves and nothing hides.

// A fixed number in 0..1 for (i, seed), so a line always fires the same way.
const hash = (i, seed) => {
  const v = Math.sin(i * 91.7 + seed * 47.3 + 1.3) * 43758.5453;
  return v - Math.floor(v);
};

const SHOT = 26, BURST_GAP = 120, SCATTER_STEP = 42;

/** Start time in ms for each of `count` letters. */
export function burstDelays(count, kind, seed = 0) {
  if (kind === 'gun') {
    const out = [];
    let at = 0, left = 0, burst = 0;
    for (let i = 0; i < count; i++) {
      if (left === 0) { left = 3 + Math.floor(hash(burst, seed) * 3); if (i > 0) at += BURST_GAP; burst++; }
      else at += SHOT;
      out.push(at);
      left--;
    }
    return out;
  }
  // scatter and sway: a fixed shuffle, each slot a little apart, with a little jitter.
  const order = Array.from({ length: count }, (_, i) => i).sort((a, b) => hash(a, seed) - hash(b, seed));
  const out = new Array(count);
  order.forEach((letter, slot) => { out[letter] = Math.round(slot * SCATTER_STEP + hash(letter, seed + 9) * 18); });
  return out;
}

/**
 * Wrap each word of `element` in .tw and each letter in .ch, inside a copy hidden from screen readers;
 * the plain text stays for them in .hidden-text. Safe to call again. Returns the letters.
 */
export function splitLetters(element) {
  const done = element.querySelectorAll('.ch');
  if (done.length) return [...done];
  const text = element.textContent.replace(/\s+/g, ' ').trim(), doc = element.ownerDocument;
  const plain = doc.createElement('span');
  plain.className = 'hidden-text';
  plain.textContent = text;
  const shown = doc.createElement('span');
  shown.setAttribute('aria-hidden', 'true');
  shown.className = 'tm';
  text.split(' ').forEach((word, w) => {
    if (w) shown.append(' ');
    const tw = doc.createElement('span');
    tw.className = 'tw';
    tw.style.setProperty('--phase', `${(-w * 0.7).toFixed(2)}s`);
    for (const char of word) {
      const ch = doc.createElement('span');
      ch.className = 'ch';
      ch.textContent = char;
      tw.append(ch);
    }
    shown.append(tw);
  });
  element.replaceChildren(plain, shown);
  return [...element.querySelectorAll('.ch')];
}

/** Arm every marked element under `root`. Returns stop(), which leaves all the text showing. */
export function startTypeMotion(root = document) {
  const page = root.documentElement ?? root.ownerDocument.documentElement;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return () => {};
  const elements = [...root.querySelectorAll('[data-type-motion]')];
  elements.forEach((element, n) => {
    const kind = element.dataset.typeMotion;
    burstDelays(splitLetters(element).length, kind, n + 1).forEach((ms, i, all) => {
      const ch = element.querySelectorAll('.ch')[i];
      ch.style.setProperty('--d', `${ms}ms`);
      ch.style.setProperty('--tilt', `${((hash(i, n) - 0.5) * 50).toFixed(1)}deg`);
      if (i === all.length - 1) element.style.setProperty('--settle', `${ms + 400}ms`);
    });
  });
  page.classList.add('type-armed');
  // Fire when a line is well in view; reload it once it has left the screen, so it fires again next time.
  const watch = new IntersectionObserver(entries => {
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      if (isIntersecting && intersectionRatio >= 0.4) target.classList.add('fired');
      else if (!isIntersecting) target.classList.remove('fired');
    }
  }, { threshold: [0, 0.4] });
  elements.forEach(e => watch.observe(e));
  return () => {
    watch.disconnect();
    page.classList.remove('type-armed');
  };
}
