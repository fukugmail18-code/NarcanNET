import { expect, test } from '@playwright/test';
import { openLive } from './helpers.js';

const TOTAL = (1403297).toLocaleString('en-US');

/** Scroll to a point in a section's scrubbed part and wait until the section shows it. */
async function goToSection(page, id, p) {
  await page.evaluate(([id, p]) => {
    const scrub = document.querySelector(`#${id} .scrub`);
    const top = scrub.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + p * (scrub.offsetHeight - window.innerHeight));
  }, [id, p]);
  await page.waitForFunction(([id, p]) => Math.abs(+document.querySelector(`#${id}`).dataset.progress - p) < 0.003, [id, p]);
  await page.waitForTimeout(400);
}

test('The Count reaches the full total and the founder quote', async ({ page }) => {
  await openLive(page);
  await goToSection(page, 'count', 0.9);
  await expect(page.locator('#count .tally-number')).toHaveText(TOTAL);
  await expect(page.locator('#count blockquote')).toBeVisible();
  await expect(page.locator('#count blockquote')).toHaveCSS('opacity', '1');
});

test('The Count rewinds exactly', async ({ page }) => {
  await openLive(page);
  await goToSection(page, 'count', 0.5);
  const first = await page.locator('#count .tally-number').textContent();
  await goToSection(page, 'count', 0.9);
  await goToSection(page, 'count', 0.2);
  await goToSection(page, 'count', 0.5);
  await expect(page.locator('#count .tally-number')).toHaveText(first);
  expect(first).not.toBe(TOTAL);
});

test('every year is in the table', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#count table tbody tr')).toHaveCount(27);
  await expect(page.locator('#count table')).toContainText('69,973 (provisional)');
});
