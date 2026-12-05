import { defineConfig, devices } from '@playwright/test';

// The single-file export from `npm run export` - what colleagues receive.
const exportFile = new URL('./export/salesforce-story-starter.html', import.meta.url).href;

/**
 * Walks through the stories in a real browser, twice: on the dev server, where
 * React's StrictMode surfaces effect bugs right away, and on the export.
 */
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: { ...devices['Desktop Chrome'], trace: 'retain-on-failure' },
  projects: [
    { name: 'dev', use: { baseURL: 'http://localhost:4173/' } },
    { name: 'export', use: { baseURL: exportFile } }
  ],
  webServer: {
    command: 'npx vite --port 4173 --strictPort --bypass-lock', // runs next to your own dev server
    url: 'http://localhost:4173/',
    reuseExistingServer: true
  }
});
