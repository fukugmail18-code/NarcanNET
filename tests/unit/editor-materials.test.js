import { expect, test } from 'vitest';
import { backgroundCss, DEFAULT_BG, MATERIALS, splitLayer } from '../../src/editor/materials.js';

test('a solid background is just the first colour', () => {
  expect(splitLayer({ ...DEFAULT_BG, c1: '#111111', split: 'solid' })).toBe('linear-gradient(#111111, #111111)');
});

test('a two-tone split meets at the position, softened by the soft edge', () => {
  expect(splitLayer({ ...DEFAULT_BG, c1: '#000000', c2: '#FFFFFF', split: 'two-tone', angle: 45, position: 50, soft: 20 }))
    .toBe('linear-gradient(45deg, #000000 40%, #FFFFFF 60%)');
});

test('a centre band of the second colour sits round the position', () => {
  expect(splitLayer({ ...DEFAULT_BG, c1: '#000000', c2: '#FFFFFF', split: 'center', angle: 90, position: 50, size: 20, soft: 0 }))
    .toBe('linear-gradient(90deg, #000000 40%, #FFFFFF 40%, #FFFFFF 60%, #000000 60%)');
});

test('every material gives as many sizes as images, with the colours last', () => {
  for (const [material] of MATERIALS) {
    const { image, size } = backgroundCss({ material });
    const images = image.split(/,\s*(?=(?:linear|radial|repeating|url)\b)/);
    expect(images.length).toBe(size.split(', ').length);
    expect(images.at(-1)).toMatch(/^linear-gradient/);
  }
});
