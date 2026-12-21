import { expect, test } from 'vitest';
import { boxFrom, overlaps, runs } from '../../src/style-editor.js';

test('a box dragged in any direction comes out the same', () => {
  expect(boxFrom(50, 40, 10, 5)).toEqual({ left: 10, top: 5, right: 50, bottom: 40 });
});

test('boxes overlap only when they share some area', () => {
  const a = { left: 0, top: 0, right: 10, bottom: 10 };
  expect(overlaps(a, { left: 5, top: 5, right: 20, bottom: 20 })).toBe(true);
  expect(overlaps(a, { left: 10, top: 0, right: 20, bottom: 10 })).toBe(false);
});

test('picked letters group into runs, so each run gets one span', () => {
  expect(runs([false, true, true, false, true])).toEqual([[1, 3], [4, 5]]);
  expect(runs([true, true])).toEqual([[0, 2]]);
  expect(runs([false])).toEqual([]);
});

test('colours from the page, the picker or a typed code all come out as #RRGGBB', async () => {
  const { toHex } = await import('../../src/style-editor.js');
  expect(toHex('rgb(255, 79, 0)')).toBe('#FF4F00');
  expect(toHex('rgba(10, 10, 10, 0.5)')).toBe('#0A0A0A');
  expect(toHex('#abc')).toBe('#AABBCC');
  expect(toHex('ff4f00')).toBe('#FF4F00');
  expect(toHex('orange')).toBeNull();
});

describe('moving saved edits to the story’s new page order', async () => {
  const { moveStoryEdits } = await import('../../src/style-editor.js');
  const stage = [1, 4, 0];
  it('moves the dentist’s blue box from the third page to the first', () => {
    const [box] = moveStoryEdits([{ kind: 'part', paths: [[...stage, 5, 1, 1]], paint: '', bg: { c1: '#1A1A7A' } }], stage);
    expect(box.paths).toEqual([[...stage, 3, 1, 1]]);
  });
  it('keeps letters painted in the dentist’s headline, at its new place', () => {
    const [letters] = moveStoryEdits([{ kind: 'text', pieces: [{ path: [...stage, 5, 1, 1], from: 0, to: 1 }], paint: '#000' }], stage);
    expect(letters.pieces[0].path).toEqual([...stage, 3, 1, 1]);
  });
  it('drops letters painted in words that were rewritten', () => {
    const edits = [[4, 1, 1], [6, 1, 1], [5, 1, 0]].map(rest => ({ kind: 'text', pieces: [{ path: [...stage, ...rest], from: 0, to: 1 }], paint: '#000' }));
    expect(moveStoryEdits(edits, stage)).toEqual([]);
  });
  it('leaves everything outside the story alone', () => {
    const edit = { kind: 'part', paths: [[1, 2, 5]], paint: '#fff' };
    expect(moveStoryEdits([edit], stage)).toEqual([edit]);
  });
});
