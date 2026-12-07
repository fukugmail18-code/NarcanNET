import { burstDelays, splitLetters, startTypeMotion } from '../../src/type-motion.js';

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
