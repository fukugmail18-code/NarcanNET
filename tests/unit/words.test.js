import { splitWords, wordsShown } from '../../src/words.js';

test('no words before, all words after', () => {
  expect(wordsShown(0, 4)).toEqual([0, 0, 0, 0]);
  expect(wordsShown(1, 4)).toEqual([1, 1, 1, 1]);
});

test('words arrive in order', () => {
  expect(wordsShown(0.5, 4)).toEqual([1, 1, 0, 0]);
  for (let i = 0; i <= 100; i++) {
    const shown = wordsShown(i / 100, 7);
    for (let w = 1; w < shown.length; w++) expect(shown[w]).toBeLessThanOrEqual(shown[w - 1]);
  }
});

test('splitting keeps the words readable as one line', () => {
  const h2 = document.createElement('h2');
  h2.textContent = 'A b c';
  const words = splitWords(h2);
  expect(words).toHaveLength(3);
  expect(words.every(w => w.classList.contains('word'))).toBe(true);
  expect(h2.textContent).toBe('A b c');
});

test('splitting twice does not wrap words again', () => {
  const h2 = document.createElement('h2');
  h2.textContent = 'One two';
  splitWords(h2);
  expect(splitWords(h2)).toHaveLength(2);
  expect(h2.querySelectorAll('.word .word')).toHaveLength(0);
});
