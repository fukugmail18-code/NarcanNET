import { expect, test } from '@playwright/test';
import { goTo, openLive, story } from './helpers.js';

const look = page => page.evaluate(() => ({
  chapter: document.querySelector('#story').dataset.chapter,
  copy: [...document.querySelectorAll('[data-chapter-copy]')].map(e => (+getComputedStyle(e).opacity).toFixed(2)),
}));

test('scrolling back shows exactly what scrolling forward showed', async ({ page }) => {
  await openLive(page);
  const stops = [0, 0.08, 0.14, 0.22, 0.3, 0.41, 0.5, 0.66, 0.82, 0.98], down = [];
  for (const p of stops) { await goTo(page, p); down.push(await look(page)); }
  for (let i = stops.length - 1; i >= 0; i--) { await goTo(page, stops[i]); expect(await look(page)).toEqual(down[i]); }
});

test('resizing mid-story keeps the same chapter', async ({ page }) => {
  await openLive(page);
  await goTo(page, 0.5);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(700);
  await expect(story(page)).toHaveAttribute('data-chapter', '2');
  expect(Math.abs(+(await story(page).getAttribute('data-progress')) - 0.5)).toBeLessThan(0.01);
});

test('reloading mid-story returns to the same place', async ({ page }) => {
  await openLive(page);
  await goTo(page, 0.66);
  await page.reload();
  await page.waitForSelector('html.gel-ready');
  await expect(story(page)).toHaveAttribute('data-chapter', '3');
});

test('a link to #help opens on the campaign', async ({ page }) => {
  await openLive(page, '/#help');
  await expect(page.locator('#help')).toBeInViewport();
});

test('the help link is always there and skips the story', async ({ page }) => {
  await openLive(page);
  for (const p of [0, 0.5, 0.95]) { await goTo(page, p); await expect(page.locator('.help-link')).toBeInViewport(); }
  expect((await page.locator('.help-link').boundingBox()).height).toBeGreaterThanOrEqual(44);
  await page.locator('.help-link').click();
  await expect(page.locator('#help')).toBeInViewport();
});

test('a finger on the gel still scrolls the page', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await openLive(page, `${test.info().project.use.baseURL}/`);
  const cdp = await context.newCDPSession(page);
  const touch = (type, ...touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
  await touch('touchStart', { x: 195, y: 600 });
  for (let y = 580; y >= 200; y -= 20) { await touch('touchMove', { x: 195, y }); await page.waitForTimeout(16); }
  await touch('touchEnd');
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(200);
  await context.close();
});
