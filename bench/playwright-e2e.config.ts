import { defineConfig, devices } from '@playwright/test'

import { selectedFiles } from './select.mjs'

export default defineConfig({
  testDir: './gen/e2e',
  testMatch: selectedFiles('e2e', '.spec.ts'),
  // The app is built ahead of time (`vite build -c bench/e2e-app/vite.config.ts`).
  // Every run starts its own server for it.
  webServer: {
    command: 'npx vite preview -c e2e-app/vite.config.ts',
    cwd: import.meta.dirname,
    url: 'http://localhost:3200/Button/Primary',
    reuseExistingServer: false,
  },
  expect: { timeout: 2000 },
  use: {
    ...devices['Desktop Chrome'],
    baseURL: 'http://localhost:3200',
    launchOptions: process.env.BENCH_CHROMIUM ? { executablePath: process.env.BENCH_CHROMIUM } : {},
  },
})
