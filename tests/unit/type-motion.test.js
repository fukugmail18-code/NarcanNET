import { burstDelays, splitLetters, startTypeMotion, waitFor, writeDelays } from '../../src/type-motion.js';

test('machine-gun: letters fire left to right, fast, in short bursts', () => {
  const d = burstDelays(12, 'gun', 1);
  expect(d).toHaveLength(12);
  d.slice(1).forEach((ms, i) => expect(ms).toBeGreaterThan(d[i]));
  expect(d.at(-1)).toBeLessThan(900);
  // Bursts: some gaps are a pause between bursts, longer than the shots within a burst.
  const gaps = d.slice(1).map((ms, i) => ms - d[i]);
  expect(Math.max(...gaps)).toBeGreaterThan(2 * Math.min(...gaps));
});

test('scatter: every letter arrives once, in a mixed-up order, the same every time', () => {
  const d = burstDelays(10, 'scatter', 4);
  expect(new Set(d).size).toBe(10);
  expect(d).not.toEqual([...d].sort((a, b) => a - b));
  expect(burstDelays(10, 'scatter', 4)).toEqual(d);
});

test('letters are split for motion, but the words still read as one name', () => {
  document.body.innerHTML = '<h2 data-type-motion="gun">Why I started</h2>';
  const h = document.querySelector('h2');
  const letters = splitLetters(h);
  expect(letters.map(l => l.textContent).join('')).toBe('WhyIstarted');
  // Screen readers get the plain words; the letter-by-letter copy is hidden from them.
  expect(h.querySelector('.hidden-text').textContent).toBe('Why I started');
  expect(h.querySelector('[aria-hidden="true"]').contains(letters[0])).toBe(true);
  expect(splitLetters(h)).toHaveLength(letters.length);
});

test('with motion off nothing is hidden', () => {
  document.body.innerHTML = '<h2 data-type-motion="gun">Hello</h2>';
  window.matchMedia = () => ({ matches: true, addEventListener() {} });
  const stop = startTypeMotion(document);
  expect(document.documentElement.classList.contains('type-armed')).toBe(false);
  stop();
});

test('handwriting: letters follow on in reading order, a breath between words, a pause after punctuation', () => {
  const d = writeDelays(['Hi,', 'you', 'there']);
  expect(d).toHaveLength(11);
  d.slice(1).forEach((ms, i) => expect(ms).toBeGreaterThan(d[i]));
  const inWord = d[1] - d[0], newWord = d[6] - d[5], afterComma = d[3] - d[2];
  expect(newWord).toBeGreaterThan(inWord);
  expect(afterComma).toBeGreaterThan(newWord);
});

test('a note written after another waits only for what is left of that one', () => {
  expect(waitFor(null, 1000)).toBe(0);
  expect(waitFor({ firedAt: 1000, length: 3000 }, 1500)).toBe(2500);
  expect(waitFor({ firedAt: 1000, length: 3000 }, 9000)).toBe(0);
});
