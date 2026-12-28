// Renders charts to PNG at twice their size, for pages that can't embed the SVG.
// The corners outside the rounded figure stay transparent.
// Usage: node bench/png.mjs [chart.svg ...]   (file names in bench/charts; default: the charts the guide uses)
import { readFileSync } from 'node:fs'
import path from 'node:path'

import { chromium } from 'playwright'

const charts = path.join(import.meta.dirname, 'charts')
const GUIDE = ['speed-with-vitest.svg', 'output-per-test-zoom.svg']
const files = (process.argv.length > 2 ? process.argv.slice(2) : GUIDE).map((file) => path.resolve(charts, file))

const browser = await chromium.launch(process.env.BENCH_CHROMIUM ? { executablePath: process.env.BENCH_CHROMIUM } : {})
for (const file of files) {
  const svg = readFileSync(file, 'utf8')
  const [, width, height] = svg.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number)
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 })
  await page.setContent(`<style>html, body { margin: 0; background: transparent } svg { display: block }</style>${svg}`)
  // The charts ask for Inter. Without it the browser falls back to another font and the labels shift.
  const inter = await page.evaluate(() => {
    const context = document.createElement('canvas').getContext('2d')
    const width = (font) => ((context.font = `40px ${font}`), context.measureText('Storybook 0123').width)
    return width('Inter, monospace') !== width('monospace')
  })
  if (!inter) console.warn('WARNING: Inter is not installed, the chart uses a fallback font')
  const out = file.replace(/\.svg$/, '.png')
  await page.screenshot({ path: out, omitBackground: true })
  await page.close()
  console.log('wrote', out)
}
await browser.close()
