import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/browser',
  workers: 1,
  timeout: 90_000,
  reporter: 'line',
  use: {
    baseURL: 'http://localhost:5183',
    channel: 'msedge',
    viewport: { width: 1280, height: 800 },
  },
  webServer: {
    command: 'npx vite --port 5183 --strictPort --bypass-lock',
    url: 'http://localhost:5183',
    reuseExistingServer: true,
  },
});
