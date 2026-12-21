/**
 * The crystal light: a baby-blue spark that runs once round the edge of a box, at an even pace, to say "got it".
 * Every form on the site lights up when Enter (or its button) sends it, and so does the fingerprint scanner.
 */
import './beam.css';

const NS = 'http://www.w3.org/2000/svg';
const node = (tag, set, into) => { const n = document.createElementNS(NS, tag); for (const k in set) n.setAttribute(k, set[k]); into?.append(n); return n; };
// The light, tail to head: [length as a share of the way round, width, opacity, colour]
const TAIL = [[30, 1.5, 0.2, '#6f8fff'], [22, 2, 0.3, '#89cff0'], [14, 2.5, 0.5, '#89cff0'], [7, 3, 0.8, '#b9e6ff'], [2, 3.5, 1, '#ffffff']];

/** Run the light round `box`. The drawing lives in `host` (the box itself, unless the box is an input). */
export function beam(host, box = host, { laps = 1, ms = 1150 } = {}) {
  if (!host?.isConnected) return;
  host.querySelectorAll(':scope > .beam').forEach(n => n.remove());
  const w = box.offsetWidth, h = box.offsetHeight; if (w < 8 || h < 8) return;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  const css = getComputedStyle(box), r = Math.min(parseFloat(css.borderTopLeftRadius) || 0, w / 2, h / 2), inset = 1.5;
  // An absolutely placed child starts inside its parent's border.
  const at = box === host ? [-host.clientLeft, -host.clientTop] : [box.offsetLeft, box.offsetTop];
  const svg = node('svg', { class: 'beam', viewBox: `0 0 ${w} ${h}`, width: w, height: h, 'aria-hidden': 'true' });
  Object.assign(svg.style, { left: `${at[0]}px`, top: `${at[1]}px` });
  const line = set => node('rect', { x: inset, y: inset, width: w - inset * 2, height: h - inset * 2, rx: Math.max(0, r - inset), pathLength: 100, fill: 'none', ...set }, svg);
  const edge = line({ stroke: '#89cff0', 'stroke-width': 1.5, class: 'beam-edge' });
  host.append(svg);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, total = ms * laps;
  edge.animate([{ opacity: 0 }, { opacity: 0.75, offset: 0.6 }, { opacity: 0 }], { duration: total + 500 });
  if (!calm) for (const [len, width, opacity, stroke] of TAIL) {
    const n = line({ stroke, 'stroke-width': width, 'stroke-opacity': opacity, 'stroke-dasharray': `${len} ${100 - len}`, 'stroke-linecap': 'round' });
    n.animate([{ strokeDashoffset: len, opacity: 0 }, { opacity: 1, offset: 0.06 }, { opacity: 1, offset: 0.88 }, { strokeDashoffset: len - 100 * laps, opacity: 0 }], { duration: total, easing: laps > 1 ? 'linear' : 'cubic-bezier(.45,.1,.35,1)', fill: 'both' });
  }
  setTimeout(() => svg.remove(), total + 520);
}

/** The box a person sees round what they typed: the form when it is drawn as one, otherwise the input itself. */
function boxOf(input, form) {
  if (!form) return [input.parentElement, input];
  const css = getComputedStyle(form);
  return parseFloat(css.borderTopWidth) && parseFloat(css.borderTopLeftRadius) ? [form, form] : [input.parentElement, input];
}

let ready = false;
/** Light every box on the page when it is sent. Safe to call more than once. */
export function bootBeams() {
  if (ready) return; ready = true;
  addEventListener('submit', e => {
    const input = e.target.contains(document.activeElement) && document.activeElement.matches('input, textarea') ? document.activeElement : e.target.querySelector('input:not([type=hidden], [type=checkbox], [type=radio]), textarea');
    if (input) beam(...boxOf(input, e.target));
  }, true);
  // the thumb pad on the classic page is held, not sent
  const held = e => { const pad = e.target.closest?.('.thumb:not(:disabled)'); if (pad && !e.repeat && (e.type === 'pointerdown' || e.key === 'Enter' || e.key === ' ')) beam(pad); };
  addEventListener('pointerdown', held, true); addEventListener('keydown', held, true);
  addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.target.matches?.('input:not([type=checkbox], [type=range], [type=color])') && !e.target.form) beam(...boxOf(e.target)); }, true);
}
