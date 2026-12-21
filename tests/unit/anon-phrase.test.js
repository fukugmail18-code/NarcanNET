import { expect, test } from 'vitest';
import { LETTERS } from '../../src/map/anon-look.js';
import { layout, NURSES, partAt, setPhrase, swapAt, USERS } from '../../src/map/anon-phrase.js';

test("the same letters spell Nurse's and, without the N, User's", () => {
  expect(NURSES.slice(1).sort()).toEqual([...USERS].sort());
});

test('each letter sits after the ones before it in the word', () => {
  const widths = { N: 10, u: 6, r: 4, s1: 5, e: 6, ap: 2, s2: 5 };
  expect(layout(NURSES, widths)).toEqual({ x: { N: 0, u: 10, r: 16, s1: 20, e: 25, ap: 31, s2: 33 }, width: 38 });
  expect(layout(USERS, { ...widths, u: 8 }).x).toEqual({ u: 0, s1: 8, e: 13, r: 19, ap: 23, s2: 25 });
});

const spelled = swap => setPhrase().letters.map(p => ({ char: p.char, ...partAt(p, swap) })).filter(p => p.shown).sort((a, b) => a.x - b.x).map(p => p.char).join('');
test('the phrase reads in order, with either last word', () => {
  expect(spelled(0)).toBe('ANetworkOfNurse\u2019s');
  expect(spelled(1)).toBe('ANetworkOfUser\u2019s');
});

test('every letter of the phrase can be coloured on its own', () => {
  const letters = setPhrase().letters.filter(p => p.nurse);
  expect(letters.every(p => LETTERS[p.letter] === p.char)).toBe(true);
  expect(new Set(letters.map(p => p.letter)).size).toBe(LETTERS.length - 10);
});

test('two lines break before the last word and are narrower than one', () => {
  const two = setPhrase(2);
  expect(two.letters.filter(p => p.line && p.nurse).map(p => p.char).join('')).toBe('Nurse\u2019s');
  expect(Math.max(...two.widths)).toBeLessThan(setPhrase().widths[0]);
});

test("it holds Nurse's, turns to User's, and turns back", () => {
  expect([0, 2.5, 3.5, 5.1, 6].map(swapAt)).toEqual([0, 0, 1, 1, 0]);
  expect(swapAt(2.9)).toBeCloseTo(0.5);
});
