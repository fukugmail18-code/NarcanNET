import { expect, test } from '@playwright/test';
import { goTo, openLive } from './helpers.js';

const CHAPTERS = [
  [0.33, 1, 'Seventeen. A toothache. Sixty Vicodin, no questions asked.'],
  [0.50, 2, 'OxyContin hit the streets of Philly.'],
  [0.66, 3, 'Fentanyl came around, and everybody started dying.'],
  [0.82, 4, 'Everybody tried to outrun it. Nobody made it, including myself.'],
  [0.98, 5, 'So was it bad luck?'],
];

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 844, height: 390 }]) {
  test(`each chapter shows only its own words at ${viewport.width}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await openLive(page);
    for (const [p, chapter, headline] of CHAPTERS) {
      await goTo(page, p);
      for (const n of [1, 2, 3, 4, 5]) {
        const copy = page.locator(`[data-chapter-copy="${n}"]`);
        if (n !== chapter) { await expect(copy).toHaveCSS('opacity', '0'); continue; }
        await expect(copy).toBeVisible();
        await expect(copy).toHaveCSS('opacity', '1');
        await expect(copy.locator('h2')).toHaveText(headline);
        const box = await copy.boundingBox();
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(viewport.width);
        expect(box.y + box.height).toBeLessThanOrEqual(viewport.height);
      }
    }
  });
}
