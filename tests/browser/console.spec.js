import { expect, test } from '@playwright/test';

const toBlock = page => page.evaluate(() => document.querySelector('#console .block').scrollIntoView({ block: 'center', behavior: 'instant' }));
const built = page => page.evaluate(() => Number(document.querySelector('.philly').dataset.built));

test('the city goes up from the ground once AI Sentry Mode finds the overdose', async ({ page }) => {
  test.setTimeout(90000);
  await page.goto('/');
  await toBlock(page);
  await expect.poll(() => built(page), { timeout: 30000, intervals: [50] }).toBeGreaterThan(0);
  expect(await built(page)).toBeLessThan(1);
  await expect.poll(() => built(page), { timeout: 50000 }).toBe(1);
  await expect(page.locator('.tag-you')).toHaveClass(/up/);
});

test('Alt+J sinks the houses and Alt+O raises them again', async ({ page }) => {
  test.setTimeout(90000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await toBlock(page);
  await expect.poll(() => built(page), { timeout: 20000 }).toBe(1);
  await page.keyboard.press('Alt+j');
  await expect.poll(() => built(page)).toBe(0.1);
  await expect(page.locator('.tag-you')).not.toHaveClass(/up/);
  await page.keyboard.press('Alt+o');
  await expect.poll(() => built(page)).toBe(1);
});

test('the private console editor is not on the built site', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.ce-open')).toHaveCount(0);
});

test('with motion off the city is already built', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await toBlock(page);
  await expect.poll(() => built(page), { timeout: 20000 }).toBe(1);
});

test('without WebGL a picture of the city stands in', async ({ page }) => {
  await page.addInitScript(() => {
    const real = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...rest) { return kind.startsWith('webgl') ? null : real.call(this, kind, ...rest); };
  });
  await page.goto('/');
  await toBlock(page);
  await expect(page.locator('#console .block')).toHaveClass(/no-city/, { timeout: 20000 });
});

test('alert, thumb held for a second, then the route', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('.ready-alert').click();
  await expect(page.locator('.ready-status')).toContainText('Overdose reported');
  await page.locator('.thumb').focus();
  await page.keyboard.down('Space');
  await expect(page.locator('.console')).toHaveAttribute('data-ready', 'verified', { timeout: 5000 });
  await page.keyboard.up('Space');
  await expect(page.locator('.route-lock')).toBeHidden();
  await expect(page.locator('.route-eta-value')).toContainText('min');
});
