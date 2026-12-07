import { describe, expect, it } from 'vitest';
import { cellsFromMask, titleAt, ASSEMBLE_SECONDS } from '../../src/map/anon-title.js';

// A 4x2 mask: only the left half is ink.
const mask = (w, h, inked) => {
  const a = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (inked(x, y)) a[(y * w + x) * 4 + 3] = 255;
  return a;
};

describe('cellsFromMask', () => {
  it('keeps one cell per step where the mask has ink, with x as a 0..1 share of the width', () => {
    const cells = cellsFromMask(mask(8, 4, x => x < 4), 8, 4, 2);
    expect(cells.map(c => [c.x, c.y])).toEqual([[1, 1], [3, 1], [1, 3], [3, 3]]);
    expect(cells.map(c => c.u)).toEqual([0.125, 0.375, 0.125, 0.375]);
  });
  it('gives nothing for an empty mask', () => {
    expect(cellsFromMask(mask(6, 6, () => false), 6, 6, 2)).toEqual([]);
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
});
