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

const shownNames = page => page.locator('#why .names li').evaluateAll(items =>
  items.filter(li => +getComputedStyle(li).opacity > 0.5).map(li => li.textContent.trim()));

test('the names arrive one at a time and rewind exactly', async ({ page }) => {
  await openLive(page);
  await goToSection(page, 'why', 0.5);
  const half = await shownNames(page);
  expect(half[0]).toBe('John C. Pooh Bear');
  expect(half.length).toBeGreaterThan(0);
  expect(half.length).toBeLessThan(10);
  await goToSection(page, 'why', 1);
  expect(await shownNames(page)).toHaveLength(10);
  await goToSection(page, 'why', 0.5);
  expect(await shownNames(page)).toEqual(half);
});

test('with motion off every name and the family story show', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await shownNames(page)).toHaveLength(10);
  await expect(page.locator('#why .family')).toContainText('One overdose took my whole family down with it.');
});

test("the founder's letter closes Why I started, signed with love", async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#why .losses')).not.toContainText('little cousin');
  const letter = page.locator('#why .letter');
  await expect(letter).toContainText('I lost my brother John along with 3 of 4 of my best friends, brothers from another mother');
  await expect(letter).toContainText('because we’re from Philly and that’s just how we do over here');
  await expect(letter).toContainText('Stand on Business!');
  await expect(letter.locator('.sign-off')).toContainText('With Love, J Cannon');
  // It comes after the family's story, below the moving stage.
  const after = await page.evaluate(() => Boolean(document.querySelector('#why .family')
    .compareDocumentPosition(document.querySelector('#why .letter')) & Node.DOCUMENT_POSITION_FOLLOWING));
  expect(after).toBe(true);
  await expect(page.locator('#why .more')).toContainText('And the list goes on and on');
});
