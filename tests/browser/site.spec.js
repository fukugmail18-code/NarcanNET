import { expect, test } from '@playwright/test';
import { goTo, openLive } from './helpers.js';

const HEADLINES = [
  'The call comes at 2 a.m. You already know.', 'One bottle became two. Two became the street.',
  'Seventeen. A toothache. Sixty Vicodin, no questions asked.', 'Strong. Fast. Seventeen. Nobody saw it coming, least of all him.',
  "It doesn't start on the street. It starts with one prescription.",
];

async function expectStill(page) {
  await expect(page.locator('html')).not.toHaveClass(/live/);
  for (const text of HEADLINES) {
    const h = page.getByRole('heading', { name: text });
    await h.scrollIntoViewIfNeeded();
    await expect(h).toBeVisible();
    expect(await h.evaluate(e => getComputedStyle(e.closest('.chapter')).opacity)).toBe('1');
  }
  await expect(page.getByText('988 Suicide & Crisis Lifeline')).toBeVisible();
  await expect(page.getByText('1-800-662-4357')).toBeVisible();
  await expect(page.locator('#logo')).toBeVisible();
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('.stage')).position)).toBe('static');
}

test('less motion: the still version', async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  await page.goto(`${test.info().project.use.baseURL}/`);
  await page.waitForLoadState('networkidle');
  await expectStill(page);
  await page.close();
});

test('no script: the still version', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto(`${test.info().project.use.baseURL}/`);
  for (const text of HEADLINES) await expect(page.getByRole('heading', { name: text })).toBeVisible();
  await expect(page.getByText('988 Suicide & Crisis Lifeline')).toBeVisible();
  await page.close();
});

test('graphics lost mid-story: the still version, at the same chapter', async ({ page }) => {
  await openLive(page);
  await goTo(page, 0.66);
  await page.evaluate(() => document.querySelector('#gel').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
  await expect(page.locator('html')).not.toHaveClass(/live/);
  await expect(page.locator('[data-chapter-copy="3"]')).toBeInViewport();
  await expectStill(page);
  // The map carries on in the still version: the network still opens, drawn complete.
  await page.getByRole('button', { name: 'Show the ANON network' }).click();
  await expect.poll(() => page.locator('#network').evaluate(s => +s.dataset.lit), { timeout: 6000 }).toBe(44);
});

test('artwork that fails to load: the still version', async ({ page }) => {
  // Built file names carry a hash: athlete-XXXX.svg.
  await page.route(/athlete[^/]*\.svg/, r => r.request().resourceType() === 'fetch' ? r.abort() : r.continue());
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('html')).not.toHaveClass(/live/);
});

test('turning motion off while reading switches over, and back', async ({ page }) => {
  await openLive(page);
  await goTo(page, 0.5);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('html')).not.toHaveClass(/live/);
  await expect(page.locator('[data-chapter-copy="2"]')).toBeInViewport();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.waitForSelector('html.gel-ready');
});

for (const width of [320, 768, 1280, 1920]) for (const reducedMotion of ['reduce', 'no-preference']) {
  test(`no sideways scrolling at ${width}, motion ${reducedMotion}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const wide = await page.evaluate(() => {
      const limit = document.documentElement.clientWidth;
      return [document.documentElement.scrollWidth - limit,
        ...[...document.querySelectorAll('h2, h3, p, label, .button')].filter(e => !e.matches('.hidden-text') && e.getBoundingClientRect().right > limit + 1).map(e => e.textContent.slice(0, 40))];
    });
    expect(wide).toEqual([0]);
  });
}

test('every working control can be reached by keyboard and shows focus', async ({ page }) => {
  await openLive(page);
  const seen = [];
  // The Count, Why and The Network add their own links and map controls before the campaign.
  for (let i = 0; i < 28; i++) {
    await page.keyboard.press('Tab');
    const hit = await page.evaluate(() => {
      const e = document.activeElement;
      if (!e || e === document.body) return null;
      const ring = e.matches('.choice input') ? e.nextElementSibling : e;
      return { name: e.id || e.name || e.className || e.getAttribute('href'), ring: getComputedStyle(ring).outlineStyle };
    });
    if (hit) seen.push(hit);
  }
  expect(seen.map(s => s.name)).toEqual(expect.arrayContaining(['help-link', 'frequency', 'amount', 'share', 'tel:988']));
  for (const s of seen) expect(s, s.name).toMatchObject({ ring: 'solid' });
});

test('nothing is requested from anyone else', async ({ page }) => {
  const outside = [];
  page.on('request', r => { if (!/^(data|blob):/.test(r.url()) && new URL(r.url()).origin !== new URL(test.info().project.use.baseURL).origin) outside.push(r.url()); });
  await openLive(page);
  await goTo(page, 1);
  expect(outside).toEqual([]);
});

test('right after where the gift goes, the promise to keep it free stands out big and bold', async ({ page }) => {
  await page.goto('/');
  const promise = page.locator('#help .free-forever');
  await expect(promise).toContainText('We have to keep it free.');
  await expect(promise).toContainText('for as long as they need, free of charge!');
  await expect(promise).toContainText('You can thank my brothers for that when you see them');
  // It follows the paragraph about what a gift pays for.
  const follows = await page.evaluate(() => {
    const gift = [...document.querySelectorAll('#help p')].find(p => p.textContent.startsWith('Your gift goes'));
    return Boolean(gift.compareDocumentPosition(document.querySelector('.free-forever')) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  expect(follows).toBe(true);
  await promise.scrollIntoViewIfNeeded();
  await expect(promise.locator('.free-shout')).toHaveCSS('font-weight', '900');
  expect(parseFloat(await promise.locator('.free-shout').evaluate(e => getComputedStyle(e).fontSize))).toBeGreaterThan(40);
  await expect(promise.locator('.free-shout')).toHaveCSS('text-transform', 'uppercase');
});

test('either side of the sign-up cards, a note to a friend writes itself out', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/');
  const left = page.locator('#help .note-left'), right = page.locator('#help .note-right');
  await expect(left).toContainText('If you want to show us love and help cover costs for upkeep, bug removal, but mainly the AI, we would greatly appreciate it.');
  await expect(right).toContainText('But we’re only asking that you buy as many bracelets for your loved ones as possible, especially the ones you know need it and definitely the ones that you’re not sure about.');
  await expect(right).toContainText('Get them on the Network b4 it’s too late!');
  // On a wide screen they sit beside the cards: left of the N.U.R.S.E. card, right of the sponsor card.
  await page.locator('#nurse').scrollIntoViewIfNeeded();
  const [l, n, b, r] = await Promise.all([left, page.locator('#nurse'), page.locator('#bracelet'), right].map(x => x.boundingBox()));
  expect(l.x + l.width).toBeLessThanOrEqual(n.x);
  expect(r.x).toBeGreaterThanOrEqual(b.x + b.width);
  expect(l.y).toBeLessThan(n.y + n.height);
  // Written by hand, letter by letter: the left note first, then the right.
  const firstLeft = left.locator('.ch').first(), lastRight = right.locator('.ch').last();
  await expect(firstLeft).toHaveCSS('opacity', '1');
  expect(await lastRight.evaluate(e => getComputedStyle(e).opacity)).toBe('0');
  await expect(lastRight).toHaveCSS('opacity', '1', { timeout: 30_000 });
});

test('with motion off the notes are simply there', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('#help .note-right')).toBeVisible();
  await expect(page.locator('#help .note-right')).toHaveText(/too late!/);
});
