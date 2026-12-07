import { expect, test } from '@playwright/test';
import { goTo, openLive } from './helpers.js';

const stage = page => page.locator('.stage');

test('bursts on the way down and again after scrolling back', async ({ page }) => {
  await openLive(page);
  const seen = [];
  for (const p of [0.12, 0.17, 0.10, 0.17]) {
    await goTo(page, p);
    await page.waitForTimeout(150);
    seen.push([await stage(page).getAttribute('data-bursts'), await stage(page).getAttribute('data-splash')]);
  }
  expect(seen.map(s => s[0])).toEqual(['0', '1', '1', '2']);
  expect(seen[1][1]).toBe('burst');
  expect(seen[3][1]).toBe('burst');
});

test('has no green while it fills the screen', async ({ page }) => {
  await openLive(page);
  for (const p of [0.17, 0.20, 0.23, 0.245]) {
    await goTo(page, p);
    await page.waitForTimeout(300);
    const png = await stage(page).screenshot();
    const share = await page.evaluate(async data => {
      const image = new Image();
      image.src = `data:image/png;base64,${data}`;
      await image.decode();
      const c = new OffscreenCanvas(image.width, image.height), x = c.getContext('2d');
      x.drawImage(image, 0, 0);
      const d = x.getImageData(0, 0, image.width, image.height).data;
      let green = 0;
      for (let i = 0; i < d.length; i += 4) if (d[i + 1] > d[i] + 24 && d[i + 1] > 90) green++;
      return green / (d.length / 4);
    }, png.toString('base64'));
    expect(share, `green share at ${p}`).toBeLessThan(0.005);
  }
});

test('reload mid-splash shows the burst', async ({ page }) => {
  await openLive(page);
  await goTo(page, 0.19);
  await page.reload();
  await page.waitForSelector('html.gel-ready', { timeout: 60_000 });
  await expect(stage(page)).toHaveAttribute('data-splash', 'burst');
});

test('falls back to the gel splatter when the fluid cannot start', async ({ page }) => {
  await openLive(page, '/?fluid=off');
  await goTo(page, 0.17);
  await expect(page.locator('html')).toHaveClass(/gel-ready/);
  await expect(stage(page)).toHaveAttribute('data-splash', 'idle');
});
