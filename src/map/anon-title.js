// The ANON title: the big word built out of small letters ("ANONYMOUS A NETWORK OF NURSES" over and over).
// It assembles as ANONYMOUS out of flickering symbols when it comes into view, holds, then YMOUS breaks up and
// goes, leaving ANON, and "= A Network Of Nurse's" comes up beside it in the same letters. Every few seconds a band of
// symbols sweeps across the line like a scanner, and "Nurse's" turns into "User's" and back. The pause button stops it all.
// Pure in time, so a frame is always the same at the same moment.
import { span } from '../timeline.js';
import { EQUALS_GAP, GAP, GLYPHS, ROWS, glyphCells } from './anon-letters.js';
import { EQUALS, cleanAnonLook, inkAt } from './anon-look.js';
import saved from './anon-look.json';
import { partAt, phraseCells, setPhrase, swapAt } from './anon-phrase.js';
import { smallLetterWord } from './scramble.js';

export const WORD = 'ANON';
/** Spelled out in full first; the cells past WORD (YMOUS) are the tail, which goes. */
export const FULL = 'ANONYMOUS';
export const FILL = 'ANONYMOUSANETWORKOFNURSES';
export const ASSEMBLE_SECONDS = 1.8;
/** When YMOUS starts to go, and how long it takes. */
export const TAIL_FROM = ASSEMBLE_SECONDS + 1.6, TAIL_SECONDS = 0.9;
/** How long the equals sign and the phrase take to come up after YMOUS has gone, and when they are up. */
export const LATE_SECONDS = 0.7, PHRASE_FROM = TAIL_FROM + TAIL_SECONDS + LATE_SECONDS;
const wide = letters => letters * ROWS + (letters - 1) * GAP;
/** In cells: ANON, ANONYMOUS, and ANON with its equals sign. */
const WORD_WIDTH = wide(WORD.length), FULL_WIDTH = wide(FULL.length), LEAD = WORD_WIDTH + EQUALS_GAP + GLYPHS['='][0].length;
/** The phrase's capitals as a share of ANON's height, the space before it, and how small one line may get, in pixels. */
const PHRASE = 0.9, SPACE = 0.46, SMALLEST = 30, TALLEST = 96, PAD = 6;
const SWEEP_EVERY = 5, SWEEP_SECONDS = 2.2, BAND = 0.035;
const SYMBOLS = '@$*%#&<>[]{};:/\\+=~^0123456789';

const hash = (i, salt) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/**
 * Cells for the small letters, in grid units: ANONYMOUS, then the equals sign and the phrase (from setPhrase) that
 * follow ANON once YMOUS has gone. Each is { x, y } at the middle of its cell, u (its place along the whole line, 0..1),
 * the big letter it belongs to and its number n in that letter. `tail` marks YMOUS, `late` what comes up after it.
 * The phrase's cells count from their own big letter, `part`.
 */
export function titleCells(phrase = setPhrase()) {
  const from = LEAD + SPACE * ROWS, whole = from + PHRASE * phrase.widths.reduce((a, b) => a + b);
  const letter = (char, left, index, mark) => glyphCells(char).map(([x, y], n) => ({ x: left + x + 0.5, y: y + 0.5, u: (left + x + 0.5) / whole, letter: index, n, ...mark }));
  return [
    ...[...FULL].flatMap((char, i) => letter(char, i * (ROWS + GAP), i, i < WORD.length ? {} : { tail: true })),
    ...letter('=', WORD_WIDTH + EQUALS_GAP, EQUALS, { late: true }),
    ...phraseCells(phrase).map(c => ({ ...c, u: (from + PHRASE * ((c.part.line ? phrase.widths[0] : 0) + c.part.x + c.x)) / whole })),
  ];
}

/** How much of the tail (YMOUS) shows, 1..0, at `seconds`. */
export const tailAt = seconds => 1 - span(seconds, TAIL_FROM, TAIL_FROM + TAIL_SECONDS);

/**
 * Each cell's { x, y, char, shown 0..1 } at `seconds` after the title came into view.
 * Cells marked `tail` (the YMOUS of ANONYMOUS) break into symbols and fade once the word has been read.
 */
export function titleAt(cells, fill, seconds, { still = false, sweep = true } = {}) {
  const late = span(seconds, TAIL_FROM + TAIL_SECONDS, TAIL_FROM + TAIL_SECONDS + LATE_SECONDS);
  if (still) return cells.map(({ x, y, tail }, i) => ({ x, y, char: fill[i % fill.length], shown: tail ? 0 : 1 }));
  const tail = tailAt(seconds), going = tail < 1, flicker = Math.floor(seconds * 16);
  const built = smallLetterWord(cells.map(c => [c.x, c.y]), fill, span(seconds, 0, ASSEMBLE_SECONDS), 3)
    .map((c, i) => (cells[i].late ? { ...c, shown: late } : !cells[i].tail || !going ? c : {
      ...c,
      // Each letter of the tail lets go at its own moment, flickers, and is gone.
      shown: c.shown * span(tail, hash(i, 5) * 0.6, hash(i, 5) * 0.6 + 0.4),
      char: SYMBOLS[Math.floor(hash(i, flicker + 7) * SYMBOLS.length)],
    }));
  const phase = (seconds - ASSEMBLE_SECONDS) % SWEEP_EVERY;
  if (!sweep || seconds < ASSEMBLE_SECONDS || phase > SWEEP_SECONDS) return built;
  const centre = -0.1 + (phase / SWEEP_SECONDS) * 1.2, tick = Math.floor(seconds * 16);
  return built.map((c, i) => !cells[i].tail && Math.abs(cells[i].u - centre) < BAND
    ? { ...c, char: SYMBOLS[Math.floor(hash(i, tick) * SYMBOLS.length)] }
    : c);
}

const SMALL = '700 100px \'Noto Sans\', monospace', CAP = 0.714;

/** Draws one small letter per cell, each stretched or squeezed to the same height and width. `step` is a cell in pixels. */
function smallLetters(ctx, step, ratio, left = 0, top = 0) {
  const widths = {}, size = step * 1.24;
  ctx.font = SMALL;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  return (char, x, y, color, shown = 1) => {
    widths[char] ??= ctx.measureText(char).width;
    const tall = size / 100, across = Math.min(1.5 * tall, (step * 0.98) / widths[char]);
    ctx.setTransform(across * ratio, 0, 0, tall * ratio, (left + x * step) * ratio, (top + y * step + (CAP * size) / 2) * ratio);
    ctx.globalAlpha = shown;
    ctx.fillStyle = color;
    ctx.fillText(char, 0, 0);
  };
}

/**
 * Draw the title into `canvas`, with the phrase beside ANON, and keep it moving while it is on screen. `button` pauses it.
 * Returns { look, setLook, letterAt, replay, stop }.
 */
export function startAnonTitle(canvas, { quiet, button }) {
  const head = canvas.closest('.anon-head'), heading = canvas.parentElement;
  let phrase = setPhrase(), cells = titleCells(phrase), place = { left: 0, top: 0, step: 0, down: 0 };
  let look = cleanAnonLook(saved), tall = 0, start = 0, ratio = 1, measured = 0;
  let shownAt = null, pausedAt = null, rested = false, visible = false, frame = 0, stopped = false;

  function measure() {
    const ctx = canvas.getContext('2d'), box = getComputedStyle(head);
    const room = head.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight);
    if (!ctx || room < 1) return;
    measured = head.clientWidth;
    ratio = Math.min(3, Math.max(1, window.devicePixelRatio || 1));
    head.classList.add('built');
    // One line, as tall as the room allows. On a phone that would be too small to read, so the phrase goes underneath, on two lines.
    const lead = LEAD / ROWS, line = setPhrase();
    const one = (room - 2) / (lead + SPACE + (line.widths[0] * PHRASE) / ROWS), beside = one >= SMALLEST;
    phrase = beside ? line : setPhrase(2);
    cells = titleCells(phrase);
    tall = Math.min(TALLEST, beside ? one : room / lead);
    // ANONYMOUS has to fit too. Where it cannot at full height, ANON grows once YMOUS has gone.
    start = Math.min(tall, (room * ROWS) / FULL_WIDTH);
    const step = Math.min((PHRASE * tall) / ROWS, (room - 2) / Math.max(...phrase.widths)), high = step * ROWS;
    // The phrase stands on the same line as ANON, or close under it.
    place = beside ? { left: (lead + SPACE) * tall, top: tall - high, step, down: 0 } : { left: 0, top: tall * 1.2, step, down: high * 1.22 };
    const across = Math.max(lead * tall, (start * FULL_WIDTH) / ROWS, place.left + step * Math.max(...phrase.widths));
    const deep = place.top + high + place.down;
    Object.assign(heading.style, { width: `${Math.min(room, across)}px`, height: `${deep}px` });
    canvas.width = Math.ceil((across + 2 * PAD) * ratio); canvas.height = Math.ceil((deep + 2 * PAD) * ratio);
    Object.assign(canvas.style, { width: `${canvas.width / ratio}px`, height: `${canvas.height / ratio}px`, left: `${-PAD}px`, top: `${-PAD}px` });
    draw();
  }

  const secondsNow = () => (shownAt == null ? 0 : ((pausedAt ?? performance.now()) - shownAt) / 1000);
  function heightAt(seconds) {
    const gone = quiet.matches ? 1 : 1 - tailAt(seconds);
    return start + (tall - start) * gone * gone * (3 - 2 * gone);
  }

  const swapNow = seconds => (quiet.matches ? 0 : swapAt(seconds - PHRASE_FROM));
  /** True while nothing on the line moves: between sweeps and swaps, once everything is up. */
  const resting = seconds => seconds > PHRASE_FROM && (seconds - ASSEMBLE_SECONDS) % SWEEP_EVERY > SWEEP_SECONDS && swapNow(seconds) % 1 === 0;

  function draw() {
    const ctx = canvas.getContext('2d');
    if (!ctx || !tall) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const seconds = secondsNow(), height = heightAt(seconds);
    const put = smallLetters(ctx, height / ROWS, ratio, PAD, PAD + (tall - height) / 2);
    const write = smallLetters(ctx, place.step, ratio, PAD + place.left, PAD + place.top), swap = swapNow(seconds);
    const stands = new Map(phrase.letters.map(part => [part, partAt(part, swap)]));
    titleAt(cells, FILL, seconds, { still: quiet.matches }).forEach((c, i) => {
      const { part, letter, n } = cells[i], at = stands.get(part), shown = c.shown * (at?.shown ?? 1);
      if (shown <= 0) return;
      const ink = inkAt(look.letters[letter], n);
      if (part) write(c.char, at.x + c.x, c.y + (part.line * place.down) / place.step, ink, shown);
      else put(c.char, c.x, c.y, ink, shown);
    });
  }

  const loop = () => {
    if (stopped || !visible || pausedAt != null || quiet.matches) { frame = 0; return; }
    const rest = resting(secondsNow());
    if (!rest || !rested) draw();
    rested = rest;
    frame = requestAnimationFrame(loop);
  };
  const play = () => { rested = false; if (visible && !frame) frame = requestAnimationFrame(loop); };
  function pause(on) {
    if (on === (pausedAt != null)) return;
    if (on) pausedAt = performance.now();
    else { if (shownAt != null) shownAt += performance.now() - pausedAt; pausedAt = null; }
    button.dataset.paused = String(on);
    button.querySelector('span').textContent = on ? 'Play letters' : 'Pause letters';
    draw();
    play();
  }
  const press = () => pause(pausedAt == null);
  button.addEventListener('click', press);
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && shownAt == null) shownAt = pausedAt ?? performance.now();
    draw();
    play();
  });
  seen.observe(canvas);
  // Measuring changes the header's height, so only a new width counts.
  const resized = new ResizeObserver(() => { if (head.clientWidth !== measured) measure(); });
  resized.observe(head);
  // The small letters' font arrives after the first paint; draw again once it has.
  document.fonts?.ready.then(() => !stopped && draw());
  const changed = () => {
    draw();
    play();
  };
  quiet.addEventListener('change', changed);

  return {
    look: () => look,
    setLook(next) { look = cleanAnonLook(next); draw(); },
    /** The big letter (its number in LETTERS) at a point of the window, or -1. */
    letterAt(clientX, clientY) {
      const box = canvas.getBoundingClientRect(), seconds = secondsNow(), step = heightAt(seconds) / ROWS;
      const left = clientX - box.left - PAD, top = clientY - box.top - PAD, x = left / step;
      const spelling = !quiet.matches && tailAt(seconds) > 0, index = Math.floor(x / (ROWS + GAP));
      if (left >= 0 && top >= -PAD && top <= tall + PAD) {
        if (index < (spelling ? FULL.length : WORD.length)) return index;
        if (!spelling && x < LEAD) return EQUALS;
      }
      if (spelling) return -1;
      const swap = swapNow(seconds), across = (left - place.left) / place.step;
      return phrase.letters.find(part => {
        const at = partAt(part, swap), down = (top - place.top - part.line * place.down) / place.step;
        return at.shown > 0.5 && down >= 0 && down <= ROWS && across >= at.x && across <= at.x + GLYPHS[part.char][0].length;
      })?.letter ?? -1;
    },
    /** Spell ANONYMOUS again from the start. */
    replay() { if (!quiet.matches) { pause(false); shownAt = performance.now(); draw(); play(); } },
    stop() {
      stopped = true;
      cancelAnimationFrame(frame);
      seen.disconnect(); resized.disconnect();
      quiet.removeEventListener('change', changed);
      button.removeEventListener('click', press);
    },
  };
}
