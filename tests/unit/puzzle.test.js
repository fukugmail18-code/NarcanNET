import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { SCENES } from '../../src/net/scenes.js';
import { NAMES } from '../../src/memorial.js';
import { sidesOf, COLS, ROWS } from '../../src/net/puzzle.js';
import { ART, SCHEMES, artSvg } from '../../src/net/art.js';
import { COMBOS, MATERIALS, FINISHES, EDGES, madeOf } from '../../src/net/materials.js';
import { validate, autoSteps, lookFromWords, textureAt } from '../../src/net/look.js';

describe('jigsaw', () => {
  it('gives every piece a tab where its neighbour has a hole, and straight outer edges', () => {
    for (let r = 0; r < ROWS; r += 1) for (let c = 0; c < COLS; c += 1) {
      const [top, right, bottom, left] = sidesOf(c, r);
      if (c < COLS - 1) expect(right + sidesOf(c + 1, r)[3]).toBe(0); else expect(right).toBe(0);
      if (r < ROWS - 1) expect(bottom + sidesOf(c, r + 1)[0]).toBe(0); else expect(bottom).toBe(0);
      if (!r) expect(top).toBe(0);
      if (!c) expect(left).toBe(0);
    }
  });
  it('tells the story in order, then the memorial board, which names none of the founder’s friends', () => {
    expect(SCENES.map(s => Boolean(s.art))).toEqual([true, true, true, true, false]);
    const board = readFileSync('src/net/scenes.js', 'utf8').match(/const LOST = .*/)[0];
    for (const n of NAMES) expect(board).not.toContain(`'${n.split(' ')[0]}'`);
  });
});

describe('art and materials', () => {
  it('draws every artwork without a broken number', () => {
    for (const id of ART) for (const v of [0, 1, 2, 3]) for (const wide of [1, 16 / 9, 9 / 16]) expect(artSvg(id, SCHEMES[v], { v, wide })).not.toMatch(/NaN|undefined|Infinity/);
  });
  it('mixes only things that exist', () => {
    for (const [m, f, e] of COMBOS) expect([MATERIALS.includes(m), FINISHES.includes(f), EDGES.includes(e)]).toEqual([true, true, true]);
    expect(madeOf(validate({ fabric: 'walnut', finish: 'none', edge: 'gold' }), 5)).toEqual({ fabric: 'walnut', finish: 'none', edge: 'gold' });
  });
  it('never shuffles in the texture with the logos', () => {
    for (let k = 0; k < 500; k += 1) expect(textureAt(k)).not.toBe(20);
  });
});

describe('looks', () => {
  it('turns some steps into puzzles, on shapes that close up', () => {
    const steps = autoSteps(validate({})).filter(s => s.puzzle);
    expect(steps.length).toBeGreaterThan(3);
    for (const s of steps) expect(['hexagon', 'circle', 'square', 'octagon']).toContain(s.shape);
    expect(autoSteps(validate({ puzzle: 'off' })).some(s => s.puzzle)).toBe(false);
  });
  it('understands plain words', () => {
    expect(lookFromWords('make them walnut with gold edges')).toMatchObject({ fabric: 'walnut', edge: 'gold' });
    expect(lookFromWords('solar system in carbon with pinstripes')).toMatchObject({ skin: 'solar', fabric: 'carbon', finish: 'pinstripe' });
    expect(lookFromWords('yin yang puzzle')).toMatchObject({ skin: 'yinyang', puzzle: 'on' });
  });
  it('replaces the old fabrics in saved looks', () => {
    expect(validate({ fabric: 'velvet' }).fabric).toBe('mixed');
  });
});
