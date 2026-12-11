import { playwright } from '@vitest/browser-playwright'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

import { selectedFiles } from './select.mjs'

// BENCH_VITEST_ENV: jsdom (default), happy-dom, or browser (Chromium through Playwright).
const env = process.env.BENCH_VITEST_ENV ?? 'jsdom'
const browser = {
  enabled: true,
  headless: true,
  provider: playwright({
    launchOptions: process.env.BENCH_CHROMIUM ? { executablePath: process.env.BENCH_CHROMIUM } : {},
  }),
  instances: [{ browser: 'chromium' as const }],
}

export default defineConfig({
  plugins: [react()],
  test: {
    root: import.meta.dirname,
    ...(env === 'browser' ? { browser } : { environment: env }),
    setupFiles: ['./vitest.setup.ts'],
    include: selectedFiles('vitest', '.test.tsx').map((file) => `gen/vitest/${file}`),
  },
})
