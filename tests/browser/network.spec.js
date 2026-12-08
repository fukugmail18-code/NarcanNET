import { expect, test } from '@playwright/test';
import { openLive } from './helpers.js';

const NET = '#network .anon-net';

/** Scroll to a point in the ANON section's scrubbed part and wait until the section shows it. */
async function goToNetwork(page, p) {
  await page.evaluate(p => {
    const scrub = document.querySelector('#network .scrub');
    const top = scrub.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + p * (scrub.offsetHeight - window.innerHeight));
  }, p);
  await page.waitForFunction(p => Math.abs(+document.querySelector('#network').dataset.progress - p) < 0.003, p);
  await page.waitForFunction(() => document.querySelector('#network').dataset.ready === 'true');
  await page.waitForTimeout(300);
}
const state = page => page.locator('#network').evaluate(s => s.dataset.state);
const lit = page => page.locator('#network').evaluate(s => +s.dataset.lit);
const zoom = page => page.locator(NET).evaluate(c => +c.dataset.zoom);
const view = page => page.locator(NET).evaluate(c => JSON.parse(c.dataset.view));
const words = page => page.locator('#network .stack').evaluateAll(stacks => stacks.map(s => s.textContent));
async function overMap(page) {
  const box = await page.locator('#network .anon-map').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
}
async function ctrlWheel(page, dy) {
  await page.keyboard.down('Control');
  await page.mouse.wheel(0, dy);
  await page.keyboard.up('Control');
}
/** The map's edges are all outside the frame. */
function covers(v) {
  const [x0, y0, x1, y1] = v.rect.map((n, i) => n * v.k + (i % 2 ? v.y : v.x));
  return x0 <= 0.5 && y0 <= 0.5 && x1 >= v.width - 0.5 && y1 >= v.height - 0.5;
}

test('the world comes first, and a plain wheel over it scrolls the page', async ({ page }) => {
  await openLive(page);
  await goToNetwork(page, 0.5);
  expect(await state(page)).toBe('world');
  await overMap(page);
  const before = await page.evaluate(() => scrollY);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(400);
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(before);
  expect(await state(page)).toBe('world');
});

test('ctrl+wheel opens the network, then zooms; Reset and + work', async ({ page }) => {
  await openLive(page);
  await goToNetwork(page, 0.9);
  await overMap(page);
  await ctrlWheel(page, -300);
  await expect.poll(() => state(page)).toBe('network');
  await ctrlWheel(page, -300);
  await expect.poll(() => zoom(page)).toBeGreaterThan(1);
  await page.getByRole('button', { name: 'Reset map' }).click();
  await expect.poll(() => zoom(page)).toBe(1);
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await expect.poll(() => zoom(page)).toBeGreaterThan(1);
});

test('the network draws itself out from Philadelphia, and goes back to the world', async ({ page }) => {
  await openLive(page);
  await goToNetwork(page, 0.9);
  expect(await lit(page)).toBe(0);
  await page.getByRole('button', { name: 'Show the ANON network' }).click();
  await page.waitForTimeout(400);
  expect(await lit(page)).toBeLessThan(44);
  await expect.poll(() => lit(page), { timeout: 6000 }).toBe(44);
  await page.getByRole('button', { name: 'Back to the world' }).click();
  await expect.poll(() => state(page)).toBe('world');
  await expect(page.getByRole('button', { name: 'Show the ANON network' })).toBeFocused();
});

test('explore mode pans with arrow keys and leaves on Escape', async ({ page }) => {
  await openLive(page);
  await goToNetwork(page, 0.9);
  await page.getByRole('button', { name: 'Show the ANON network' }).click();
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
  await page.getByRole('button', { name: 'Show the ANON network' }).click();
  for (let i = 0; i < 3; i++) await page.getByRole('button', { name: 'Zoom in' }).click();
  await expect.poll(() => zoom(page)).toBe(8);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(800);
  const v = await view(page);
  expect(v.k).toBeGreaterThanOrEqual(1);
  expect(covers(v)).toBe(true);
});

test('the words rewind exactly', async ({ page }) => {
  await openLive(page);
  await goToNetwork(page, 0.5);
  const half = await words(page);
  expect(half.join('').trim().length).toBeGreaterThan(0);
  await goToNetwork(page, 1);
  expect((await words(page)).at(-1)).toContain('Privacy is paramount');
  await goToNetwork(page, 0.5);
  expect(await words(page)).toEqual(half);
});

test('no outside requests while using the map', async ({ page }) => {
  const origin = new URL(test.info().project.use.baseURL).origin, outside = [];
  page.on('request', r => { if (!/^(data|blob):/.test(r.url()) && new URL(r.url()).origin !== origin) outside.push(r.url()); });
  await openLive(page);
  await goToNetwork(page, 1);
  await page.getByRole('button', { name: 'Show the ANON network' }).click();
  for (let i = 0; i < 5; i++) await page.getByRole('button', { name: 'Zoom in' }).click();
  await page.waitForTimeout(500);
  expect(outside).toEqual([]);
});

test('with motion off the words are all there and the network shows complete at once', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForFunction(() => document.querySelector('#network').dataset.ready === 'true');
  expect((await words(page)).every(w => w.includes('\n') || w.trim().length > 0)).toBe(true);
  await expect(page.locator('#network')).toContainText('Planned: how the network could grow. NarcanNet is not live yet.');
  await page.getByRole('button', { name: 'Show the ANON network' }).click();
  expect(await lit(page)).toBe(44);
});

test('a line of fire runs round the map once you scroll, without getting in its way', async ({ page }) => {
  await openLive(page);
  const section = page.locator('#network'), fire = page.locator('#network .anon-fire');
  // Ready, but nothing shows until the visitor scrolls.
  await expect(fire).toHaveAttribute('data-fire', 'on', { timeout: 15_000 });
  await expect(section).toHaveAttribute('data-flames', 'waiting');
  await expect(fire).toHaveCSS('opacity', '0');
  await goToNetwork(page, 0.3);
  await expect(section).toHaveAttribute('data-flames', 'burning');
  await expect(fire).toHaveCSS('pointer-events', 'none');
  await expect(fire).toHaveCSS('opacity', '1');
  // The map's own button still takes the click through the flames.
  await page.getByRole('button', { name: 'Show the ANON network' }).click();
  await expect(section).toHaveAttribute('data-state', 'network');
  // Scrolled well past, the flames rest.
  await page.evaluate(() => document.querySelector('#why').scrollIntoView());
  await expect(section).toHaveAttribute('data-flames', 'resting');
});

test('with motion off there are no flames and the badge simply sits there', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForSelector('#network[data-ready="true"]');
  await expect(page.locator('#network')).toHaveAttribute('data-flames', 'still');
  await expect(page.locator('#network .anon-fire')).toHaveCSS('opacity', '0');
  await expect(page.locator('#network .anon-badge')).toBeVisible();
});
