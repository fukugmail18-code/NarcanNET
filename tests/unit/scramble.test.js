import { scrambleLine, smallLetterWord } from '../../src/map/scramble.js';

test('a line is blank before it starts and exact once decoded', () => {
  expect(scrambleLine('Privacy is paramount', 0, 7).trim()).toBe('');
  expect(scrambleLine('Privacy is paramount', 1, 7)).toBe('Privacy is paramount');
});

test('halfway, some letters are real, some are symbols, spaces stay spaces', () => {
  const text = 'Anonymous by design', half = scrambleLine(text, 0.6, 3);
  expect(half).toHaveLength(text.length);
  const real = [...half].filter((c, i) => c === text[i] && c !== ' ').length;
  expect(real).toBeGreaterThan(0);
  expect(real).toBeLessThan(text.replace(/ /g, '').length);
  [...text].forEach((c, i) => { if (c === ' ') expect(half[i]).toBe(' '); });
});

test('the same scroll gives the same letters', () => {
  expect(scrambleLine('A Network Of N.U.R.S.E.s', 0.42, 11)).toBe(scrambleLine('A Network Of N.U.R.S.E.s', 0.42, 11));
});

test('more scroll never hides a letter already decoded', () => {
  const text = 'Bank-grade encryption, planned';
  let before = 0;
  for (let p = 0; p <= 1.0001; p += 0.05) {
    const now = [...scrambleLine(text, p, 5)].filter((c, i) => c === text[i] && c !== ' ').length;
    expect(now).toBeGreaterThanOrEqual(before);
    before = now;
  }
});

test('a big word is drawn with small letters, which settle into the fill text', () => {
  const cells = [[0, 0], [1, 0], [2, 0], [0, 1]];
  const settled = smallLetterWord(cells, 'ANONYMOUS', 1, 9);
  expect(settled.map(c => c.char).join('')).toBe('ANON');
  expect(settled.every(c => c.shown === 1)).toBe(true);
  expect(smallLetterWord(cells, 'ANONYMOUS', 0, 9).every(c => c.shown === 0)).toBe(true);
});
