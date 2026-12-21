import { defineConfig, loadEnv } from 'vite';
import { readFile, writeFile } from 'node:fs/promises';
import { cleanLook } from './src/console/look.js';
import { cleanAnonLook } from './src/map/anon-look.js';
import { chartMarkup, formatCount, sourcesMarkup, tableMarkup } from './src/count.js';
import { DEATHS, SOURCES, totalDeaths } from './src/data/overdose.js';
import { signFounder } from './src/founder.js';
import { settings } from './src/settings.js';
import { aiRoute } from './server/ai.js';

// AI keys (ANTHROPIC_API_KEY, GEMINI_API_KEY) from the shell or .env.local, for the server routes only.
// No VITE_ prefix: nothing here is ever sent to the browser.
const serverEnv = loadEnv(process.env.NODE_ENV === 'production' ? 'production' : 'development', process.cwd(), '');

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

/** Dev server only: "Save to site" in one of the founder's editors posts to `route`, which writes their choices to `path`. */
const saveLook = (route, path, clean) => ({
  name: `save${route}`,
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use(route, (req, res) => {
      const done = (code, text) => { res.statusCode = code; res.end(text); };
      // Only this site's own pages may write: another site open in the browser could otherwise post here too.
      if (req.method !== 'POST' || req.headers.origin !== `http://${req.headers.host}` || req.headers['content-type'] !== 'application/json') { done(403, 'Not allowed'); return; }
      let body = '';
      req.on('data', part => { body += part; if (body.length > 20000) req.destroy(); });
      req.on('end', async () => {
        try { await writeFile(new URL(path, import.meta.url), `${JSON.stringify(clean(JSON.parse(body)), null, 2)}\n`); done(200, 'Saved'); } catch (error) { done(400, String(error.message)); }
      });
    });
  },
  // The page that saved already shows the new look, so it need not reload.
  handleHotUpdate: ({ file }) => (file.endsWith(path.slice(1)) ? [] : undefined),
});

/** Dev server only: the paint studio's edits (colours, fonts, backgrounds) live in the founder's browser. Each time the
 * site opens on the dev server it sends them here, and they are written to src/editor/style-edits.json so the built
 * site visitors get carries the same look. */
const saveStyleEdits = {
  name: 'save-style-edits',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use('/__style-edits', (req, res) => {
      const done = (code, text) => { res.statusCode = code; res.end(text); };
      if (req.method !== 'POST' || req.headers.origin !== `http://${req.headers.host}` || req.headers['content-type'] !== 'application/json') { done(403, 'Not allowed'); return; }
      let body = '';
      req.on('data', part => { body += part; if (body.length > 1000000) req.destroy(); });
      req.on('end', async () => {
        try {
          const edits = JSON.parse(body);
          if (!Array.isArray(edits)) throw new Error('Expected a list of edits');
          const file = new URL('./src/editor/style-edits.json', import.meta.url);
          const text = `${JSON.stringify(edits, null, 2)}\n`;
          // Only write when something changed, so the dev server is not reloaded for nothing.
          const old = await readFile(file, 'utf8').catch(() => '');
          if (old !== text) await writeFile(file, text);
          done(200, 'Saved');
        } catch (error) { done(400, String(error.message)); }
      });
    });
  },
  handleHotUpdate: ({ file }) => (file.endsWith('src/editor/style-edits.json') ? [] : undefined),
};

export default defineConfig({
  base: './',
  plugins: [aiRoute(serverEnv), countMarkup, founderName, shareTags, saveLook('/__console-look', './src/console/look.json', cleanLook), saveLook('/__anon-look', './src/map/anon-look.json', cleanAnonLook), saveStyleEdits],
  build: {
    target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 900,
    rollupOptions: { input: { index: 'index.html', classic: 'classic.html', lookout: 'lookout.html', search: 'search.html' } },
  },
  test: { include: ['tests/unit/**/*.test.js'], globals: true, environment: 'jsdom' },
});
