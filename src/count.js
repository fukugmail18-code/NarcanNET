// The Count: what is shown at each scroll position, and the chart and table as markup.
// Pure, with no browser globals, so the build can put the full chart into the page for the still version.

const clamp01 = n => Math.min(1, Math.max(0, n));
export const formatCount = n => n.toLocaleString('en-US');

/** The share of the section over which the years fill in; after it, everything is shown. */
export const FILLED = 0.8;

/**
 * At section progress 0..1: how many years are fully drawn, the running total of deaths shown so far
 * (whole people), and each year's bar fill 0..1.
 */
export function countAt(progress, deaths) {
  const reached = clamp01(progress / FILLED) * deaths.length;
  const growth = deaths.map((_, i) => clamp01(reached - i));
  const running = Math.round(deaths.reduce((sum, d, i) => sum + d.deaths * growth[i], 0));
  return { years: Math.floor(reached), running, growth };
}

const WIDTH = 1080, BASE = 372, TALL = 330, STEP = WIDTH / 27;
const LABELLED = new Set([1999, 2005, 2010, 2015, 2020, 2025]);

/** The bar chart as SVG, drawn full. The moving version scales each bar from its foot. */
export function chartMarkup(deaths) {
  const top = Math.max(...deaths.map(d => d.deaths));
  const bars = deaths.map((d, i) => {
    const h = (d.deaths / top) * TALL, x = i * STEP + STEP * 0.14;
    return `<rect class="bar${d.provisional ? ' provisional' : ''}" data-year="${d.year}" x="${x.toFixed(1)}" y="${(BASE - h).toFixed(1)}" width="${(STEP * 0.72).toFixed(1)}" height="${h.toFixed(1)}"/>`;
  }).join('');
  const years = deaths.filter(d => LABELLED.has(d.year)).map(d => {
    const i = deaths.indexOf(d);
    return `<text class="year" x="${(i * STEP + STEP / 2).toFixed(1)}" y="${BASE + 34}">${d.year}</text>`;
  }).join('');
  const peak = deaths.find(d => d.deaths === top), pi = deaths.indexOf(peak), last = deaths.at(-1);
  const callouts =
    `<text class="callout" data-for="${peak.year}" x="${(pi * STEP + STEP / 2).toFixed(1)}" y="${(BASE - TALL - 14).toFixed(1)}">${formatCount(peak.deaths)}</text>` +
    `<text class="callout" data-for="${last.year}" x="${((deaths.length - 1) * STEP + STEP / 2).toFixed(1)}" y="${(BASE - (last.deaths / top) * TALL - 14).toFixed(1)}">${formatCount(last.deaths)}</text>`;
  return `<svg class="chart-svg" viewBox="-36 -12 ${WIDTH + 72} ${BASE + 56}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
    '<defs><pattern id="estimate" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
    '<rect width="10" height="10" fill="#4F9CC7"/><rect width="4" height="10" fill="#89CFF0"/></pattern></defs>' +
    `<line class="ground-line" x1="0" x2="${WIDTH}" y1="${BASE}" y2="${BASE}"/>${bars}${years}${callouts}</svg>`;
}

/** Every year as table rows, for screen readers and the still version. */
export function tableMarkup(deaths) {
  const rows = deaths.map(d =>
    `<tr><th scope="row">${d.year}</th><td>${formatCount(d.deaths)}${d.provisional ? ' (provisional)' : ''}</td></tr>`).join('');
  return `<thead><tr><th scope="col">Year</th><th scope="col">Overdose deaths</th></tr></thead><tbody>${rows}</tbody>`;
}

/** The sources as list items. */
export const sourcesMarkup = sources =>
  sources.map(s => `<li><a href="${s.url}">${s.label}</a></li>`).join('');
