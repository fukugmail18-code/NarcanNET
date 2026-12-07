import { expect, test } from 'vitest';
import { DEATHS, SOURCES, totalDeaths } from '../../src/data/overdose.js';

test('covers 1999 to 2025 in order', () => {
  expect(DEATHS.map(d => d.year)).toEqual(Array.from({ length: 27 }, (_, i) => 1999 + i));
});

test('matches the CDC figures checked for the design', () => {
  const by = Object.fromEntries(DEATHS.map(d => [d.year, d]));
  expect(by[2021].deaths).toBe(106699);
  expect(by[2025]).toEqual({ year: 2025, deaths: 69973, provisional: true });
  expect(by[1999].deaths).toBeGreaterThan(16000);
  expect(by[1999].deaths).toBeLessThan(17500);
});

test('more than one million since 1999', () => {
  expect(totalDeaths()).toBeGreaterThan(1_000_000);
});

test('every source is a cdc.gov https link', () => {
  expect(SOURCES.length).toBeGreaterThan(0);
  for (const s of SOURCES) expect(s.url).toMatch(/^https:\/\/www\.cdc\.gov\//);
});
