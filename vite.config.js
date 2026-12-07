import { defineConfig } from 'vite';
import { chartMarkup, formatCount, sourcesMarkup, tableMarkup } from './src/count.js';
import { DEATHS, SOURCES, totalDeaths } from './src/data/overdose.js';
import { signFounder } from './src/founder.js';
import { settings } from './src/settings.js';

/** The Count's chart, table and figures come from one data file, and are in the page even without script. */
const countMarkup = {
  name: 'count-markup',
  transformIndexHtml(html) {
    return html
      .replace('<!-- count:total -->', formatCount(totalDeaths()))
      .replace('<!-- count:last -->', `${formatCount(DEATHS.at(-1).deaths)}.`)
      .replace('<!-- count:chart -->', chartMarkup(DEATHS))
      .replace('<!-- count:table -->', tableMarkup(DEATHS))
      .replace('<!-- count:sources -->', sourcesMarkup(SOURCES));
  },
};

/** The founder signs their words with their own name once settings.founderName is set. */
const founderName = { name: 'founder-name', transformIndexHtml: html => signFounder(html, settings) };

/** Link previews need full addresses, so these tags wait for settings.siteUrl. */
const shareTags = {
  name: 'share-tags',
  transformIndexHtml() {
    if (!settings.siteUrl) return [];
    const tags = {
      'og:type': 'website', 'og:url': settings.siteUrl, 'og:title': 'It starts with one prescription.',
      'og:description': 'NarcanNet is a volunteer overdose-response network in the making. Help us launch.',
      'og:image': new URL('share.png', settings.siteUrl).href,
    };
    return Object.entries(tags).map(([property, content]) => ({ tag: 'meta', attrs: { property, content }, injectTo: 'head' }));
  },
};

export default defineConfig({
  base: './',
  plugins: [countMarkup, founderName, shareTags],
  build: { target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 900 },
  test: { include: ['tests/unit/**/*.test.js'], globals: true, environment: 'jsdom' },
});
