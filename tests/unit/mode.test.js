import { chooseMode } from '../../src/mode.js';

const desktop = { reducedMotion: false, webgl2: true, coarsePointer: false, width: 1280 };
test.each([
  ['a desktop', {}, 'full'],
  ['less motion requested', { reducedMotion: true }, 'still'],
  ['no 3D graphics', { webgl2: false }, 'still'],
  ['a touch screen', { coarsePointer: true }, 'light'],
  ['a narrow window', { width: 699 }, 'light'],
  ['a phone asking for less motion', { coarsePointer: true, width: 390, reducedMotion: true }, 'still'],
])('%s', (_, change, mode) => expect(chooseMode({ ...desktop, ...change })).toBe(mode));
