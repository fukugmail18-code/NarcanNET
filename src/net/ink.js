/**
 * The AIs' handwriting. They can write in any box on the page: the logo, a link in the bar, the empty space at either
 * side, or a portal. What was in the box goes blank while they write, then comes back by itself.
 *
 * Nothing in the page is replaced: the words lie on top in their own layer, so buttons keep working and keep the names
 * a screen reader reads (what the AIs say is also in the log).
 */
import './ink.css';

/** Every place the AIs can write in, move, clear or restyle, by the name they use for it. */
export const SPOTS = {
  logo: '.wordmark', ticker: '.ticker', network: '.nav a:nth-child(1)', lookout: '.nav a:nth-child(2)', search: '.nav a:nth-child(3)', fund: '.nav a:nth-child(4)',
  auto: '.auto-btn', dot: '.dot-mini', music: '.song-btn', left: '.slate.is-left', right: '.slate.is-right', ring: '.ring',
  headline: '[data-ai="hero"]', tagline: '[data-ai="tagline"]', zoom: '.fit-bar', pause: '#pause', fullscreen: '#full', voice: '#voice', shuffle: '#shuffle', bar: '.dock', simulate: '#simulate',
};
export const findSpot = name => {
  const n = String(name ?? '');
  return (SPOTS[n] && document.querySelector(SPOTS[n])) || document.querySelector(`[data-ai="${CSS.escape(n)}"], [data-part="${CSS.escape(n)}"]`);
};

const writing = new Map(); // element -> { layer, timer }

/** The largest letters that fit the box; if even small ones do not, fewer words. Returns the text used. */
function fit(layer, text, w, h) {
  const fits = px => { layer.style.fontSize = `${px}px`; return layer.scrollWidth <= w + 1 && layer.scrollHeight <= h + 1; };
  let words = text;
  layer.textContent = words;
  while (!fits(13) && words.includes(' ')) { words = words.replace(/\s+\S+…?$/, '…'); layer.textContent = words; }
  let lo = 13, hi = Math.min(96, h);
  while (hi - lo > 0.5) { const mid = (lo + hi) / 2; if (fits(mid)) lo = mid; else hi = mid; }
  layer.style.fontSize = `${lo}px`;
  return words;
}

/** Clear a box and write in it. It returns to what it was after `seconds`. False when the box is not on screen. */
export function writeOn(target, text, { seconds = 11, color = '' } = {}) {
  const box = typeof target === 'string' ? findSpot(target) : target;
  if (!box || !text) return false;
  const w = box.clientWidth, h = box.clientHeight; if (w < 24 || h < 16) return false;
  clearSpot(box);
  if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
  const layer = document.createElement('span');
  layer.className = 'ai-say'; layer.setAttribute('aria-hidden', 'true');
  if (color) layer.style.setProperty('--say', color);
  box.append(layer); box.classList.add('is-inked');
  const pad = parseFloat(getComputedStyle(layer).paddingLeft) || 0;
  const words = fit(layer, String(text), layer.clientWidth || w - pad * 2, layer.clientHeight || h);
  // Letters appear one after another in places already settled, so nothing jumps while it writes.
  const shown = document.createElement('span'), rest = document.createElement('i'); layer.replaceChildren(shown, rest);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = calm ? words.length : 0;
  const entry = { layer, timer: setTimeout(() => clearSpot(box), seconds * 1000), pen: 0 };
  const pen = () => { i = Math.min(words.length, i + 1); shown.textContent = words.slice(0, i); rest.textContent = words.slice(i); if (i < words.length) entry.pen = setTimeout(pen, 24); };
  pen(); writing.set(box, entry);
  return true;
}

/** Wipe what the AIs wrote and bring back what was there. */
export function clearSpot(target) {
  const box = typeof target === 'string' ? findSpot(target) : target, entry = box && writing.get(box);
  if (!entry) return;
  clearTimeout(entry.timer); clearTimeout(entry.pen);
  entry.layer.remove(); box.classList.remove('is-inked'); writing.delete(box);
}

/** Blank a box for a while, without writing in it. */
export function blankSpot(target, seconds = 8) { const box = findSpot(target); if (box) { clearSpot(box); writeOn(box, ' ', { seconds }); } }

const homes = new Map();
/** Slide a box by x, y pixels, never off the screen; it slides home after `seconds`. */
export function moveSpot(target, x, y, seconds = 14) {
  const box = typeof target === 'string' ? findSpot(target) : target; if (!box) return false;
  if (!homes.has(box)) homes.set(box, { was: box.style.translate, timer: 0, base: getComputedStyle(box).translate });
  const home = homes.get(box); clearTimeout(home.timer);
  box.style.translate = home.was;
  const r = box.getBoundingClientRect(), keep = (v, lo, hi) => Math.max(Math.min(lo, hi), Math.min(Math.max(lo, hi), v));
  const dx = keep(x, 8 - r.left, innerWidth - 8 - r.right), dy = keep(y, 8 - r.top, innerHeight - 8 - r.bottom);
  const [bx = '0px', by = '0px'] = home.base === 'none' ? [] : home.base.split(' ');
  box.classList.add('is-moved');
  box.style.translate = `calc(${bx} + ${Math.round(dx)}px) calc(${by} + ${Math.round(dy)}px)`;
  home.timer = setTimeout(() => { box.style.translate = home.was; homes.delete(box); setTimeout(() => { if (!homes.has(box)) box.classList.remove('is-moved'); }, 900); }, seconds * 1000);
  return true;
}
/** Two boxes change places, then change back. */
export function swapSpots(a, b) {
  const p = findSpot(a), q = findSpot(b); if (!p || !q || p === q || p.contains(q) || q.contains(p)) return;
  const r = p.getBoundingClientRect(), s = q.getBoundingClientRect(), dx = s.left + s.width / 2 - r.left - r.width / 2, dy = s.top + s.height / 2 - r.top - r.height / 2;
  moveSpot(p, dx, dy); moveSpot(q, -dx, -dy);
}
