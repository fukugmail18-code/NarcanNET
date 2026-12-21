import { describe, expect, it } from 'vitest';
import { GLYPHS, ROWS, glyphCells } from '../../src/map/anon-letters.js';
import { INK, LETTERS, cleanAnonLook, inkAt } from '../../src/map/anon-look.js';
import { titleAt, titleCells, ASSEMBLE_SECONDS, LATE_SECONDS, TAIL_FROM, TAIL_SECONDS } from '../../src/map/anon-title.js';

describe('the big letters', () => {
  const letters = Object.entries(GLYPHS).filter(([char]) => /[A-Z]/.test(char));
  it.each(letters)('%s is as wide as it is high and touches all four sides', (_, rows) => {
    expect(rows).toHaveLength(ROWS);
    expect(rows.every(r => r.length === ROWS)).toBe(true);
    expect([rows[0], rows.at(-1)].every(r => r.includes('#'))).toBe(true);
    expect([0, ROWS - 1].every(x => rows.some(r => r[x] === '#'))).toBe(true);
  });
  it.each(Object.entries(GLYPHS))('%s is never thinner than 3 cells across', (_, rows) => {
    for (const row of rows) for (const run of row.match(/#+/g) ?? []) expect(run.length).toBeGreaterThanOrEqual(3);
  });
  it.each(Object.entries(GLYPHS))('%s has 13 rows of one width', (_, rows) => {
    expect(rows).toHaveLength(ROWS);
    expect(new Set(rows.map(r => r.length)).size).toBe(1);
  });
  it('title cells start at the left edge, so the A is whole', () => {
    const cells = titleCells();
    expect(Math.min(...cells.map(c => c.x))).toBe(0.5);
    expect(cells.filter(c => c.letter === 0)).toHaveLength(glyphCells('A').length);
    expect(new Set(cells.filter(c => c.tail).map(c => LETTERS[c.letter])).size).toBe(5);
  });
});

describe('letter colours', () => {
  it('an empty look is teal and white, half and half', () => {
    const { letters } = cleanAnonLook({});
    expect(letters).toHaveLength(LETTERS.length);
    expect(letters.every(l => l.one === INK.one && l.two === INK.two && l.share === 50)).toBe(true);
  });
  it('drops bad colours and keeps the share in range', () => {
    const { letters } = cleanAnonLook({ letters: [{ one: 'red;}', two: '#00ff00', share: 400 }, { share: 'x' }] });
    expect(letters[0]).toEqual({ one: INK.one, two: '#00FF00', share: 100 });
    expect(letters[1]).toEqual(INK);
  });
  it('a look saved before the phrase had letters gives them the colours of their first letter', () => {
    const ink = { one: '#112233', two: '#445566', share: 30 };
    const { letters } = cleanAnonLook({ letters: LETTERS.slice(0, 14).map((_, i) => (i === 11 ? ink : INK)) });
    expect(letters.slice(14, 20)).toEqual(Array(6).fill(ink));
    expect(letters.slice(20)).toEqual(Array(7).fill(INK));
  });
  it.each([0, 14, 50, 80, 100])('%i%% of the small letters take colour 1', share => {
    const ones = glyphCells('O').filter((_, n) => inkAt({ one: 'a', two: 'b', share }, n) === 'a').length;
    expect(Math.abs(ones / glyphCells('O').length - share / 100)).toBeLessThan(0.03);
  });
});

describe('titleAt', () => {
  const cells = Array.from({ length: 40 }, (_, i) => ({ x: i, y: 0, u: i / 40 }));
  it('starts empty and is fully the fill text once assembled', () => {
    expect(titleAt(cells, 'ANON', 0).every(c => c.shown === 0)).toBe(true);
    const done = titleAt(cells, 'ANON', ASSEMBLE_SECONDS, { sweep: false });
    expect(done.every(c => c.shown === 1)).toBe(true);
    expect(done.map(c => c.char).join('')).toBe('ANON'.repeat(10));
  });
  it('is the same at the same moment, so it never jitters between frames', () => {
    expect(titleAt(cells, 'ANON', 0.7)).toEqual(titleAt(cells, 'ANON', 0.7));
  });
  it('after assembling, a band of symbols sweeps across and leaves the rest as letters', () => {
    const later = titleAt(cells, 'ANON', ASSEMBLE_SECONDS + 1);
    const scrambled = later.filter((c, i) => c.char !== 'ANON'[i % 4]);
    expect(scrambled.length).toBeGreaterThan(0);
    expect(scrambled.length).toBeLessThan(cells.length / 3);
  });
  it('holds still when motion is off', () => {
    const still = titleAt(cells, 'ANON', 0, { still: true });
    expect(still.every(c => c.shown === 1)).toBe(true);
    expect(still.map(c => c.char).join('')).toBe('ANON'.repeat(10));
  });
  it('spells ANONYMOUS first, then the tail (YMOUS) goes and the equals sign and phrase come up after ANON', () => {
    const word = titleCells(), shown = (at, options) => new Set(titleAt(word, 'ANON', at, options).flatMap((c, i) => (c.shown > 0 ? [word[i].letter] : [])));
    const after = expect.arrayContaining([0, 1, 2, 3, ...LETTERS.keys()].filter(i => i < 4 || i > 8));
    expect([...shown(TAIL_FROM)]).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    expect([...shown(TAIL_FROM + TAIL_SECONDS)]).toEqual([0, 1, 2, 3]);
    expect([...shown(TAIL_FROM + TAIL_SECONDS + LATE_SECONDS)]).toEqual(after);
    expect([...shown(0, { still: true })]).toEqual(after);
  });
});
