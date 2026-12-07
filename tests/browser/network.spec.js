import { expect, test } from '@playwright/test';
import { openLive } from './helpers.js';

const MAP = '#network .map-right canvas';

/** Scroll to a point in The Network's scrubbed part and wait until the section shows it. */
async function goToNetwork(page, p) {
  await page.evaluate(p => {
    const scrub = document.querySelector('#network .scrub');
    const top = scrub.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + p * (scrub.offsetHeight - window.innerHeight));
  }, p);
  await page.waitForFunction(p => Math.abs(+document.querySelector('#network').dataset.progress - p) < 0.003, p);
  await page.waitForTimeout(300);
}
const zoom = page => page.locator(MAP).evaluate(c => +c.dataset.zoom);
const view = page => page.locator(MAP).evaluate(c => JSON.parse(c.dataset.view));
async function overMap(page) {
  const box = await page.locator(MAP).boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
}
/** The map's edges are all outside the frame (or the map is centred where it is smaller). */
function covers(v) {
  const [x0, y0, x1, y1] = v.rect.map((n, i) => n * v.k + (i % 2 ? v.y : v.x));
  return x0 <= 0.5 && y0 <= 0.5 && x1 >= v.width - 0.5 && y1 >= v.height - 0.5;
}

test('plain wheel over the map scrolls the page', async ({ page }) => {
  await openLive(page);
  await goToNetwork(page, 0.5);
  await overMap(page);
  const before = await page.evaluate(() => scrollY);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(400);
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(before);
  expect(await zoom(page)).toBe(1);
});

test('ctrl+wheel and the + button zoom', async ({ page }) => {
  await openLive(page);
  await goToNetwork(page, 0.9);
  await overMap(page);
  await page.keyboard.down('Control');
  await page.mouse.wheel(0, -300);
  await page.keyboard.up('Control');
  await expect.poll(() => zoom(page)).toBeGreaterThan(1);
  await page.getByRole('button', { name: 'Reset map' }).click();
  await expect.poll(() => zoom(page)).toBe(1);
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await expect.poll(() => zoom(page)).toBeGreaterThan(1);
});

test('explore mode pans with arrow keys and leaves on Escape', async ({ page }) => {
  await openLive(page);
  await goToNetwork(page, 0.9);
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await page.getByRole('button', { name: 'Zoom in' }).click();
  const explore = page.getByRole('button', { name: 'Explore the map' });
  await explore.click();
  await expect(explore).toHaveAttribute('aria-pressed', 'true');
  const before = await view(page);
  await page.keyboard.press('ArrowRight');
  await expect.poll(async () => (await view(page)).x).not.toBe(before.x);
  await page.keyboard.press('Escape');
  await expect(explore).toHaveAttribute('aria-pressed', 'false');
});

test('zoomed map stays in frame after resize', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openLive(page);
  await goToNetwork(page, 0.9);
  for (let i = 0; i < 3; i++) await page.getByRole('button', { name: 'Zoom in' }).click();
  await expect.poll(() => zoom(page)).toBe(8);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(800);
  const v = await view(page);
  expect(v.k).toBeGreaterThanOrEqual(1);
  expect(covers(v)).toBe(true);
});

test('spread rewinds', async ({ page }) => {
  await openLive(page);
  const lit = () => page.locator('#network').evaluate(s => +s.dataset.lit);
  await goToNetwork(page, 0.5);
  const half = await lit();
  expect(half).toBeGreaterThan(1);
  await goToNetwork(page, 1);
  expect(await lit()).toBe(44);
  await goToNetwork(page, 0.5);
  expect(await lit()).toBe(half);
});

test('no outside requests while using the maps', async ({ page }) => {
  const origin = new URL(test.info().project.use.baseURL).origin, outside = [];
  page.on('request', r => { if (!/^(data|blob):/.test(r.url()) && new URL(r.url()).origin !== origin) outside.push(r.url()); });
  await openLive(page);
  await goToNetwork(page, 1);
  for (let i = 0; i < 5; i++) await page.getByRole('button', { name: 'Zoom in' }).click();
  await page.waitForTimeout(500);
  expect(outside).toEqual([]);
});

test('with motion off the right map shows the whole planned network', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect.poll(() => page.locator('#network').evaluate(s => +s.dataset.lit)).toBe(44);
  await expect(page.locator('#network')).toContainText('Planned: how the network could grow. NarcanNet is not live yet.');
});
