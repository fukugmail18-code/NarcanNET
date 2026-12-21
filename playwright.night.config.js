import { defineConfig } from '@playwright/test';

// The site is tested as visitors get it: built, then served by `vite preview`.
// Both listen on 127.0.0.1: on this machine, `localhost` connections sometimes timed out.
// Only the gel lab, a development page that is not in the build, uses the dev server.
export default defineConfig({
  testDir: 'tests/browser',
  workers: 1,
  timeout: 90_000,
  reporter: 'line',
  use: {
    channel: 'msedge',
    viewport: { width: 1280, height: 800 },
  },
  projects: [
    { name: 'site', testIgnore: /gel\.spec\.js/, use: { baseURL: 'http://127.0.0.1:5185' } },
    { name: 'lab', testMatch: /gel\.spec\.js/, use: { baseURL: 'http://127.0.0.1:5183' } },
  ],
  webServer: [
    {
      command: 'npx vite build --outDir dist-pw --emptyOutDir && npx vite preview --outDir dist-pw --host 127.0.0.1 --port 5185 --strictPort --bypass-lock',
      url: 'http://127.0.0.1:5185',
      reuseExistingServer: false,
      timeout: 180_000,
    },
    {
      command: 'npx vite --host 127.0.0.1 --port 5183 --strictPort --bypass-lock',
      url: 'http://127.0.0.1:5183',
      reuseExistingServer: true,
    },
  ],
});
