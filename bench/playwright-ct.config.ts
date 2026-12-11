import { defineConfig, devices } from '@playwright/experimental-ct-react'

import { selectedFiles } from './select.mjs'

export default defineConfig({
  testDir: './gen/pw',
  testMatch: selectedFiles('pw', '.spec.tsx'),
  expect: { timeout: 2000 },
  use: {
    ...devices['Desktop Chrome'],
    ctPort: 3100,
    launchOptions: process.env.BENCH_CHROMIUM ? { executablePath: process.env.BENCH_CHROMIUM } : {},
  },
})
