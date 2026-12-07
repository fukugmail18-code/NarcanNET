// Words that assemble out of symbols as you scroll. Pure in progress, so rewinding is exact.
import { span } from '../timeline.js';

const SYMBOLS = '@$*%#&<>[]{};:/\+=~^0123456789';
const STEPS = 48;

// A fixed number in 0..1 for any (i, salt), so every visit shows the same letters.
const hash = (i, salt) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const symbol = (i, progress, seed) => SYMBOLS[Math.floor(hash(i + seed * 31, Math.floor(progress * STEPS)) * SYMBOLS.length)];

/** `text` at progress 0..1: each letter appears as a flickering symbol, then settles into itself. Spaces stay. */
export function scrambleLine(text, progress, seed = 0) {
  return [...text].map((char, i) => {
    if (char === ' ') return ' ';
    const start = 0.02 + 0.48 * hash(i, seed), settle = start + 0.15 + 0.35 * hash(i, seed + 7);
    if (progress < start) return ' ';
    return progress >= settle ? char : symbol(i, progress, seed);
  }).join('');
}

/**
 * A big word made of small letters. `cells` are [x, y] spots inside the big word; each shows a small letter
 * taken in turn from `fill`, flickering as a symbol before it settles. Returns { x, y, char, shown 0..1 } per cell.
 */
export function smallLetterWord(cells, fill, progress, seed = 0) {
  return cells.map(([x, y], i) => {
    const start = 0.6 * hash(i, seed), settle = start + 0.3;
    return {
      x, y, shown: span(progress, start, start + 0.1),
      char: progress >= settle ? fill[i % fill.length] : symbol(i, progress, seed),
    };
  });
}
