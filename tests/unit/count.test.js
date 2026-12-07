import { DEATHS, totalDeaths } from '../../src/data/overdose.js';
import { chartMarkup, countAt, tableMarkup } from '../../src/count.js';

test('starts at nothing and reaches the full total by 0.8', () => {
  expect(countAt(0, DEATHS).running).toBe(0);
  expect(countAt(0.8, DEATHS).running).toBe(totalDeaths());
  expect(countAt(1, DEATHS).years).toBe(27);
  expect(countAt(1, DEATHS).growth.every(g => g === 1)).toBe(true);
});

test('the running total never goes down', () => {
  let last = -1;
  for (let i = 0; i <= 100; i++) {
    const { running } = countAt(i / 100, DEATHS);
    expect(running).toBeGreaterThanOrEqual(last);
    last = running;
  }
});

test('the same position always gives the same count', () => {
  expect(countAt(0.4, DEATHS)).toEqual(countAt(0.4, DEATHS));
});

test('the running total is a whole number', () => {
  expect(Number.isInteger(countAt(0.37, DEATHS).running)).toBe(true);
});

test('the table lists every year with its exact figure', () => {
  const doc = new DOMParser().parseFromString(`<table>${tableMarkup(DEATHS)}</table>`, 'text/html');
  const rows = [...doc.querySelectorAll('tbody tr')];
  expect(rows).toHaveLength(27);
  expect(rows[0].textContent).toContain('1999');
  expect(rows[0].textContent).toContain('16,849');
  expect(rows[26].textContent).toContain('provisional');
});

test('the chart has one bar per year, provisional years marked', () => {
  const doc = new DOMParser().parseFromString(chartMarkup(DEATHS), 'image/svg+xml');
  expect(doc.querySelectorAll('rect.bar')).toHaveLength(27);
  expect(doc.querySelectorAll('rect.bar.provisional')).toHaveLength(2);
});
