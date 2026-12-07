export const story = page => page.locator('#story');

/** Open the page and wait until the gel is drawing. On a timeout, say what the page was doing. */
export async function openLive(page, path = '/') {
  const log = [];
  const note = m => log.push(`${m.type()}: ${m.text()}`);
  const failed = r => log.push(`request failed: ${r.url()} ${r.failure()?.errorText}`);
  page.on('console', note);
  page.on('requestfailed', failed);
  try {
    await page.goto(path);
    await page.waitForSelector('html.gel-ready', { timeout: 60_000 });
  } catch (error) {
    const state = await page.evaluate(() => ({
      classes: document.documentElement.className, ready: document.readyState,
      pending: performance.getEntriesByType('resource').filter(r => !r.responseEnd).map(r => r.name),
    })).catch(() => 'page gone');
    error.message += `\nPage state: ${JSON.stringify(state)}\nConsole:\n  ${log.join('\n  ')}`;
    throw error;
  } finally {
    page.off('console', note);
    page.off('requestfailed', failed);
  }
}

/** Scroll to a story position and wait until the page shows it. */
export async function goTo(page, p) {
  await page.evaluate(p => {
    const s = document.querySelector('#story');
    window.scrollTo(0, s.offsetTop + p * (s.offsetHeight - document.querySelector('.stage').offsetHeight));
  }, p);
  await page.waitForFunction(p => Math.abs(+document.querySelector('#story').dataset.progress - p) < 0.002, p);
}
