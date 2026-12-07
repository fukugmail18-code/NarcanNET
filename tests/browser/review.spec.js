import { expect, test } from '@playwright/test';
import { goTo, openLive, story } from './helpers.js';

const progress = async page => +(await story(page).getAttribute('data-progress'));

test('changing only the window height keeps the same place', async ({ page }) => {
  await openLive(page);
  for (const [p, height] of [[0.52, 700], [0.40, 800], [0.60, 760]]) {
    await goTo(page, p);
    await page.setViewportSize({ width: 1280, height });
    await page.waitForTimeout(500);
    expect(Math.abs(await progress(page) - p)).toBeLessThan(0.005);
  }
});

test('blocked site storage does not break the story', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'sessionStorage', { get() { throw new DOMException('blocked', 'SecurityError'); } }));
  await openLive(page);
  await page.reload();
  await page.waitForSelector('html.gel-ready');
  await goTo(page, 0.5);
  await expect(page.locator('[data-chapter-copy="2"]')).toHaveCSS('opacity', '1');
});

test('any start-up error leaves the still version', async ({ page }) => {
  await page.addInitScript(() => { window.IntersectionObserver = class { constructor() { throw new Error('broken'); } }; });
  await page.goto('/');
  await page.waitForTimeout(3000);
  await expect(page.locator('html')).not.toHaveClass(/live/);
  await expect(page.locator('#logo')).toHaveAttribute('viewBox', '0 0 1500 560');
  await expect(page.locator('[data-chapter-copy="3"]')).toHaveCSS('opacity', '1');
});

test('the still version stays until the gel can draw', async ({ page }) => {
  let release;
  const held = new Promise(r => { release = r; });
  await page.route('**/*.svg*', async r => { if (r.request().resourceType() === 'fetch') await held; await r.continue(); });
  await page.goto('/');
  await page.waitForTimeout(1500);
  await expect(page.locator('html')).not.toHaveClass(/live/);
  release();
  await page.waitForSelector('html.live.gel-ready');
});

test('a shader that will not compile leaves the still version', async ({ page }) => {
  await page.addInitScript(() => {
    const real = WebGL2RenderingContext.prototype.shaderSource;
    WebGL2RenderingContext.prototype.shaderSource = function (s, text) { real.call(this, s, text.replace('void main()', 'broken main()')); };
  });
  await page.goto('/');
  await page.waitForTimeout(3000);
  await expect(page.locator('html')).not.toHaveClass(/live/);
});

test('a screen reader gets the whole story in the moving version', async ({ page }) => {
  await openLive(page);
  const tree = await page.locator('#story').ariaSnapshot();
  for (const words of ['The call comes at 2 a.m. You already know.', 'One bottle became two.', 'Sixty Vicodin, no questions asked.', 'least of all him.', 'I was one of them.', 'one prescription.',
    'A person slumped', 'A person hunched', 'A patient lying back', 'A young athlete'])
    expect(tree).toContain(words);
});

test('tabbing to the closing link brings the ending into view', async ({ page }) => {
  await openLive(page);
  // The maps come before the story now, so start tabbing from the top of the story.
  await goTo(page, 0);
  await story(page).evaluate(el => { el.tabIndex = -1; el.focus(); });
  await page.keyboard.press('Tab');
  await expect(page.locator('.ending .button')).toBeFocused();
  await expect(page.locator('.ending')).toHaveCSS('opacity', '1');
});

test('the closing link cannot be clicked while it is invisible', async ({ page }) => {
  await openLive(page);
  await goTo(page, 0.5);
  const box = await page.locator('.ending .button').boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  expect(Math.abs(await progress(page) - 0.5)).toBeLessThan(0.005);
});

test('switching motion off and on at the top stays at the top, and Back still works', async ({ page }) => {
  await openLive(page);
  await goTo(page, 0.66);
  await page.reload();
  await page.waitForSelector('html.gel-ready');
  await expect(story(page)).toHaveAttribute('data-chapter', '3');
  await goTo(page, 0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('html')).not.toHaveClass(/live/);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.waitForSelector('html.gel-ready');
  await expect(story(page)).toHaveAttribute('data-chapter', '0');
  await goTo(page, 0.5);
  await page.locator('.help-link').click();
  await expect(page.locator('#help')).toBeInViewport();
  await page.goBack();
  await expect(story(page)).toHaveAttribute('data-chapter', '2');
});

test('the help link steps aside once you are there', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openLive(page);
  await page.locator('.help-link').click();
  await expect(page.locator('.help-link')).toBeHidden();
  await page.evaluate(() => scrollTo(0, 0));
  await expect(page.locator('.help-link')).toBeVisible();
});

for (const [width, height] of [[597, 709], [320, 568], [390, 844], [768, 1024], [844, 390], [650, 420]]) {
  test(`the scroll hint stays clear of the logo at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await openLive(page);
    await goTo(page, 0);
    const { cue, tag } = await page.evaluate(() => {
      const box = s => document.querySelector(s).getBoundingClientRect();
      return { cue: box('.cue').height ? box('.cue').top : Infinity, tag: box('#logo .tag').bottom };
    });
    expect(tag).toBeLessThanOrEqual(Math.min(cue, height));
  });
}
