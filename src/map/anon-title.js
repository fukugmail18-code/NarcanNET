// The ANON title: the big word built out of small letters ("ANONYMOUS A NETWORK OF NURSES" over and over).
// It assembles out of flickering symbols when it comes into view, then every few seconds a band of symbols
// sweeps across it like a scanner. Pure in time, so a frame is always the same at the same moment.
import { span } from '../timeline.js';
import { smallLetterWord } from './scramble.js';

export const WORD = 'ANON';
export const FILL = 'ANONYMOUSANETWORKOFNURSES';
export const ASSEMBLE_SECONDS = 1.8;
const SWEEP_EVERY = 5, SWEEP_SECONDS = 1.5, BAND = 0.07;
const SYMBOLS = '@$*%#&<>[]{};:/\\+=~^0123456789';

const hash = (i, salt) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/**
 * Cells for the small letters: one per `step` pixels where `alpha` (RGBA image data, `width` x `height`) has ink.
 * Each is { x, y } in pixels at the middle of its step, and u, its x as a share 0..1 of the width.
 */
export function cellsFromMask(alpha, width, height, step) {
  const cells = [];
  for (let y = step / 2; y < height; y += step) for (let x = step / 2; x < width; x += step) {
    if (alpha[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] > 128) cells.push({ x, y, u: x / width });
  }
  return cells;
}

/** Each cell's { x, y, char, shown 0..1 } at `seconds` after the title came into view. */
export function titleAt(cells, fill, seconds, { still = false, sweep = true } = {}) {
  if (still) return cells.map(({ x, y }, i) => ({ x, y, char: fill[i % fill.length], shown: 1 }));
  const built = smallLetterWord(cells.map(c => [c.x, c.y]), fill, span(seconds, 0, ASSEMBLE_SECONDS), 3);
  const phase = (seconds - ASSEMBLE_SECONDS) % SWEEP_EVERY;
  if (!sweep || seconds < ASSEMBLE_SECONDS || phase > SWEEP_SECONDS) return built;
  const centre = -0.1 + (phase / SWEEP_SECONDS) * 1.2, tick = Math.floor(seconds * 16);
  return built.map((c, i) => Math.abs(cells[i].u - centre) < BAND
    ? { ...c, char: SYMBOLS[Math.floor(hash(i, tick) * SYMBOLS.length)] }
    : c);
}

/** Draw the title into `canvas` and keep it moving while it is on screen. Returns stop(). */
export function startAnonTitle(canvas, { quiet }) {
  let cells = [], size = 0, shownAt = null, visible = false, frame = 0, stopped = false;

  function measure() {
    const box = canvas.getBoundingClientRect(), ratio = Math.min(2, window.devicePixelRatio || 1);
    const width = Math.max(1, Math.round(box.width)), height = Math.max(1, Math.round(box.height));
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    const scratch = document.createElement('canvas');
    scratch.width = width; scratch.height = height;
    const ctx = scratch.getContext('2d');
    if (!ctx) return;
    let big = height * 1.12;
    ctx.font = `800 ${big}px 'Bricolage Grotesque Variable', sans-serif`;
    big *= Math.min(1, width / ctx.measureText(WORD).width);
    ctx.font = `800 ${big}px 'Bricolage Grotesque Variable', sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.fillText(WORD, 0, height / 2);
    // Small enough to read as a word from across the room, big enough to read the letters up close.
    const step = Math.max(5, Math.round(big / 15));
    cells = cellsFromMask(ctx.getImageData(0, 0, width, height).data, width, height, step);
    size = step * 1.2;
    draw();
  }

  function draw() {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const ratio = canvas.width / Math.max(1, canvas.getBoundingClientRect().width);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = `700 ${size}px 'Noto Sans', monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const seconds = shownAt == null ? 0 : (performance.now() - shownAt) / 1000;
    titleAt(cells, FILL, seconds, { still: quiet.matches }).forEach((c, i) => {
      if (c.shown <= 0) return;
      ctx.fillStyle = i % 7 === 0 ? `rgb(255 79 0 / ${c.shown})` : `rgb(255 244 224 / ${0.92 * c.shown})`;
      ctx.fillText(c.char, c.x, c.y);
    });
  }

  const loop = () => {
    if (stopped || !visible) { frame = 0; return; }
    draw();
    frame = requestAnimationFrame(loop);
  };
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && shownAt == null) shownAt = performance.now();
    if (visible && !frame && !quiet.matches) frame = requestAnimationFrame(loop);
    if (!visible) draw();
  });
  seen.observe(canvas);
  const resized = new ResizeObserver(measure);
  resized.observe(canvas);
  // The word's font arrives after the first paint; measure again once it has.
  document.fonts?.ready.then(() => !stopped && measure());
  const changed = () => {
    draw();
    if (visible && !frame && !quiet.matches) frame = requestAnimationFrame(loop);
  };
  quiet.addEventListener('change', changed);

  return {
    stop() {
      stopped = true;
      cancelAnimationFrame(frame);
      seen.disconnect(); resized.disconnect();
      quiet.removeEventListener('change', changed);
    },
  };
}
