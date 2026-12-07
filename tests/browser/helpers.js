export const story = page => page.locator('#story');

/** Open the page and wait until the gel is drawing. */
export async function openLive(page, path = '/') {
  await page.goto(path);
  await page.waitForSelector('html.gel-ready', { timeout: 60_000 });
}

/** Scroll to a story position and wait until the page shows it. */
export async function goTo(page, p) {
  await page.evaluate(p => {
    const s = document.querySelector('#story');
    window.scrollTo(0, s.offsetTop + p * (s.offsetHeight - document.querySelector('.stage').offsetHeight));
  }, p);
  await page.waitForFunction(p => Math.abs(+document.querySelector('#story').dataset.progress - p) < 0.002, p);
}
