import { expect, test } from '@playwright/test';
import { openLive } from './helpers.js';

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

test('ctrl+wheel no longer opens a second page: the world stays', async ({ page }) => {
  await openLive(page);
  await goToNetwork(page, 0.9);
  await overMap(page);
  await ctrlWheel(page, -300);
  await page.waitForTimeout(400);
  expect(await state(page)).toBe('world');
});

test('no buttons at the bottom right of the map', async ({ page }) => {
  await openLive(page);
  await goToNetwork(page, 0.9);
  for (const name of ['ANON-NET: Show the ANON network', 'Pause letters', 'Zoom in', 'Back to the world']) {
    await expect(page.getByRole('button', { name })).toHaveCount(0);
  }
});

test('the triangle: three globes bounce round in it, its nubs go round the site, its tip opens Planets', async ({ page }) => {
  await openLive(page);
  await goToNetwork(page, 0.9);
  const nubs = page.locator('#network a.tri-nub');
  await expect(nubs).toHaveCount(8);
  // The last notch opens the letters' editor; its old corner button is gone.
  await expect(page.locator('#network .network-stage > .ae-open')).toBeHidden();
  if (await page.locator('#network .ae-open').count()) {
    await page.locator('#network .tri-nub-edit').click();
    await expect(page.locator('#network .ae-open')).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
  } else await expect(page.locator('#network .tri-nub-edit')).toBeHidden();
  await expect(nubs.first()).toHaveAttribute('href', '#story');
  const tip = page.getByRole('button', { name: 'Planets: change the globes' });
  await tip.click();
  await expect(page.locator('#planet-panel')).toBeVisible();
  await expect(tip).toHaveAttribute('aria-expanded', 'true');
  const bells = page.getByRole('button', { name: 'Bells' });
  await bells.click();
  await expect(bells).toHaveAttribute('aria-pressed', 'false');
  // The globes move: the canvas changes from one moment to the next.
  const shot = () => page.locator('#network .anon-tri').evaluate(c => c.toDataURL().length + ':' + c.toDataURL().slice(-200));
  const first = await shot();
  await page.waitForTimeout(500);
  expect(await shot()).not.toBe(first);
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
  await page.getByRole('button', { name: 'Planets: change the globes' }).click();
  await page.waitForTimeout(500);
  expect(outside).toEqual([]);
});

test('with motion off the words are all there', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForFunction(() => document.querySelector('#network').dataset.ready === 'true');
  expect((await words(page)).every(w => w.includes('\n') || w.trim().length > 0)).toBe(true);
  await expect(page.locator('#network')).not.toContainText('NarcanNet is not live yet.');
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
  // The triangle's tip still takes the click through the flames.
  await page.getByRole('button', { name: 'Planets: change the globes' }).click();
  await expect(page.locator('#planet-panel')).toBeVisible();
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
