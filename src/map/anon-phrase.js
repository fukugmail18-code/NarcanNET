// "A Network Of Nurse's", set out in the title's cells. Its last word turns into "User's" and back: the N goes, the u
// becomes a capital, and the other letters slide round to spell it. Pure in time.
import { span } from '../timeline.js';
import { GAP, GLYPHS, ROWS, glyphCells } from './anon-letters.js';
import { INITIALS, REST } from './anon-look.js';

/** The letters in the order they spell each word. N has no place in "User's"; u is written as U there. */
export const NURSES = ['N', 'u', 'r', 's1', 'e', 'ap', 's2'];
export const USERS = ['u', 's1', 'e', 'r', 'ap', 's2'];
const CHARS = { N: 'N', u: 'u', r: 'r', s1: 's', e: 'e', ap: '’', s2: 's' };
const WORD_SPACE = 6, HOLD_SECONDS = 2.6, SWAP_SECONDS = 0.6;

/** x offset of each letter (by key) when `order` is spelled with the given widths, and the word's width. */
export function layout(order, widths) {
  const x = {};
  let at = 0;
  for (const key of order) { x[key] = at; at += widths[key]; }
  return { x, width: at };
}

/**
 * Every big letter of the phrase as { char, letter (its number in LETTERS), line, x, to, nurse, user }, and each line's width.
 * `x` is its place in "Nurse's" and `to` its place in "User's"; `nurse` and `user` are whether it shows in each.
 * Two lines break before the last word.
 */
export function setPhrase(lines = 1) {
  const advance = char => GLYPHS[char][0].length + GAP, letters = [];
  let x = 0, rest = REST;
  ['A', 'Network', 'Of'].forEach((word, w) => {
    [...word].forEach((char, i) => {
      letters.push({ char, letter: i ? rest++ : INITIALS + w, line: 0, x, to: x, nurse: 1, user: 1 });
      x += advance(char);
    });
    x += WORD_SPACE - GAP;
  });
  const left = lines > 1 ? 0 : x, line = lines - 1;
  const widths = Object.fromEntries(NURSES.map(key => [key, advance(CHARS[key])]));
  const nurses = layout(NURSES, widths), users = layout(USERS, { ...widths, u: advance('U') });
  NURSES.forEach((key, i) => letters.push({
    char: CHARS[key], letter: i ? rest + i - 1 : INITIALS + 3, line,
    x: left + nurses.x[key], to: left + (users.x[key] ?? 0), nurse: 1, user: key === 'N' || key === 'u' ? 0 : 1,
  }));
  // User's has its U where Nurse's has its N, so it takes that letter's colours.
  letters.push({ char: 'U', letter: INITIALS + 3, line, x: left + nurses.x.u, to: left, nurse: 0, user: 1 });
  const last = left + Math.max(nurses.width, users.width) - GAP;
  return { letters, widths: lines > 1 ? [x - WORD_SPACE, last] : [last] };
}

/** The phrase's small letters: { x, y } in its own cells, with the big letter (`part`) each belongs to. */
export const phraseCells = ({ letters }) => letters.flatMap(part => glyphCells(part.char).map(([x, y], n) => ({ x: x + 0.5, y: y + 0.5, n, letter: part.letter, part, late: true })));

/** How far "Nurse's" has turned into "User's", 0..1, at `seconds` after the phrase came up. */
export function swapAt(seconds) {
  const turn = Math.floor(seconds / HOLD_SECONDS);
  if (turn < 1) return 0;
  const p = span(seconds - turn * HOLD_SECONDS, 0, SWAP_SECONDS), eased = p * p * (3 - 2 * p);
  return turn % 2 ? eased : 1 - eased;
}

/** Where a big letter stands and how much of it shows, at `swap` 0..1. */
export const partAt = ({ x, to, nurse, user }, swap) => ({ x: x + (to - x) * swap, shown: nurse + (user - nurse) * swap });
