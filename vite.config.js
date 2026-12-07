import { defineConfig } from 'vite';
import { settings } from './src/settings.js';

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
  plugins: [shareTags],
  build: { target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 900 },
  test: { include: ['tests/unit/**/*.test.js'], globals: true, environment: 'jsdom' },
});
