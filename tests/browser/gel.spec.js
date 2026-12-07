import { expect, test } from '@playwright/test';

test('the same scroll position draws the same pixels, whatever came before', async ({ page }) => {
  const problems = [];
  page.on('console', m => ['error', 'warning'].includes(m.type()) && !/GPU stall|swiftshader/i.test(m.text()) && problems.push(m.text()));
  page.on('pageerror', e => problems.push(String(e)));
  await page.setViewportSize({ width: 800, height: 500 });
  await page.goto('/gel-lab.html?bare');
  await page.waitForFunction(() => window.draw);
  const [first, away, again] = await page.evaluate(() => {
    const a = draw(0.18), b = draw(0.9); draw(0.02);
    return [a, b, draw(0.18)];
  });
  expect(first === again).toBe(true);
  expect(first === away).toBe(false);
  expect(problems).toEqual([]);
});
