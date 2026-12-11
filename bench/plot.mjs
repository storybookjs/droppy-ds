// Builds the charts and the summary table from results.jsonl. No dependencies.
// Usage: node bench/plot.mjs [output directory]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const dir = import.meta.dirname
// The second file holds the series measured in a later session. It repeats
// 'vitest' as a control, to show how much the machine drifted between sessions.
// The third file holds Storybook with and without the accessibility addon, measured
// together; its series are suffixed with '@3'.
const inputs = [path.join(dir, 'results.jsonl'), path.join(dir, 'results-2.jsonl'), path.join(dir, 'results-3.jsonl')]
const CONTROL = 'vitest'
const outDir = process.argv[2] ?? path.join(dir, 'charts')

// ---- Settings you can change -------------------------------------------------
// One hue per tool. Variants of a tool differ by line style.
const BLUE = '#0072B2', GREEN = '#009E73', RED = '#D55E00'
const PINK = '#FF4785' // Storybook's brand pink
const SERIES = [
  { tool: 'storybook-cold', label: 'Storybook, no dev server', color: BLUE, style: 'dashed' },
  { tool: 'storybook-dev', label: 'Storybook, dev server running', color: BLUE },
  { tool: 'storybook-cold@3', label: 'Storybook with a11y, no dev server', color: BLUE, style: 'dashed' },
  { tool: 'storybook-dev@3', label: 'Storybook with a11y, dev server', color: BLUE },
  { tool: 'storybook-cold-no-a11y@3', label: 'Storybook, no a11y, no dev server', color: PINK, style: 'dashed' },
  { tool: 'storybook-dev-no-a11y@3', label: 'Storybook, no a11y, dev server', color: PINK },
  { tool: 'playwright-e2e', label: 'Playwright end-to-end tests', color: GREEN, style: 'dashed' },
  { tool: 'playwright', label: 'Playwright component tests', color: GREEN },
  { tool: 'vitest-browser', label: 'Vitest browser mode', color: RED, style: 'dotted' },
  { tool: 'vitest', label: 'Vitest with jsdom', color: RED },
  { tool: 'vitest-happy-dom', label: 'Vitest with happy-dom', color: RED, style: 'dashed' },
]
const NO_VITEST = ['storybook-cold', 'storybook-dev', 'playwright-e2e', 'playwright']
const A11Y = ['storybook-cold@3', 'storybook-dev@3', 'storybook-cold-no-a11y@3', 'storybook-dev-no-a11y@3']
const OTHERS = ['playwright-e2e', 'playwright', 'vitest-browser', 'vitest', 'vitest-happy-dom']
const CHARTS = [
  { file: 'speed-without-vitest.svg', tools: NO_VITEST },
  { file: 'speed-with-vitest.svg', tools: [...NO_VITEST, 'vitest-browser', 'vitest', 'vitest-happy-dom'] },
  { file: 'speed-a11y-without-vitest.svg', tools: [...A11Y, 'playwright-e2e', 'playwright'] },
  { file: 'speed-a11y-with-vitest.svg', tools: [...A11Y, ...OTHERS] },
]
const DASH = { dashed: '6 5', dotted: '0.1 5' }
const TITLE = 'Time to run a suite of component tests'
const W = 880, H = 520
const M = { top: 120, right: 270, bottom: 70, left: 70 }
const RADIUS = 20 // corner radius of the figure, as on the charts of the guide
const INK = '#1f1f1e', MUTED = '#5c5b56', GRID = '#e4e3df', SURFACE = '#ffffff'
// -----------------------------------------------------------------------------

const rows = inputs.filter(existsSync).flatMap((file, session) =>
  readFileSync(file, 'utf8').trim().split('\n').map((line) => {
    const row = JSON.parse(line)
    if (session === 2) return { ...row, tool: row.tool + '@3' }
    return session === 1 && row.tool === CONTROL ? { ...row, tool: 'control' } : row
  })
)
const bad = rows.filter((row) => !row.ok)
if (bad.length) console.warn(`WARNING: ${bad.length} runs failed and are left out`)
const timed = rows.filter((row) => row.ok && row.rep > 0) // rep 0 is the warm-up

const median = (values) => {
  const s = [...values].sort((a, b) => a - b)
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2
}
const sizes = [...new Set(timed.map((row) => row.n))].sort((a, b) => a - b)
const stats = {}
for (const { tool } of [...SERIES, { tool: 'control' }]) {
  stats[tool] = sizes.flatMap((n) => {
    const ms = timed.filter((row) => row.tool === tool && row.n === n).map((row) => row.ms / 1000)
    return ms.length ? [{ n, runs: ms.length, median: median(ms), min: Math.min(...ms), max: Math.max(...ms) }] : []
  })
}

// Least-squares line through the medians: fixed cost (s) and cost per test (ms).
function fit(points) {
  const k = points.length
  const sx = points.reduce((a, p) => a + p.n, 0), sy = points.reduce((a, p) => a + p.median, 0)
  const sxx = points.reduce((a, p) => a + p.n * p.n, 0), sxy = points.reduce((a, p) => a + p.n * p.median, 0)
  const slope = (k * sxy - sx * sy) / (k * sxx - sx * sx)
  return { fixed: (sy - slope * sx) / k, perTest: slope * 1000 }
}

const f1 = (v) => v.toFixed(1)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

function niceStep(max) {
  for (const step of [1, 2, 5, 10, 20, 25, 50, 100]) if (max / step <= 6) return step
  return 200
}

function chart({ tools }) {
  const series = SERIES.filter((s) => tools.includes(s.tool) && stats[s.tool].length)
  const maxN = Math.max(...sizes)
  const maxY = Math.max(...series.flatMap((s) => stats[s.tool].map((p) => p.max)))
  const step = niceStep(maxY)
  const top = Math.ceil(maxY / step) * step
  const x = (n) => M.left + (n / maxN) * (W - M.left - M.right)
  const y = (v) => H - M.bottom - (v / top) * (H - M.top - M.bottom)
  const baseline = y(0)

  const desc = series
    .map((s) => `${s.label}: ` + stats[s.tool].map((p) => `${p.n} tests ${f1(p.median)} s`).join(', '))
    .join('. ')
  const runs = Math.min(...series.flatMap((s) => stats[s.tool].map((p) => p.runs)))
  const o = []
  o.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Inter, 'Helvetica Neue', Arial, sans-serif" role="img">`)
  o.push(`<title>${esc(TITLE)}</title>`)
  o.push(`<desc>Median of ${runs} runs per point, in seconds. ${esc(desc)}</desc>`)
  o.push(`<rect id="background" width="${W}" height="${H}" rx="${RADIUS}" fill="${SURFACE}"/>`)
  o.push(`<text id="title" x="40" y="44" font-size="20" font-weight="600" fill="${INK}">${esc(TITLE)}</text>`)
  o.push(`<text id="subtitle" x="40" y="68" font-size="13" fill="${MUTED}">Median of ${runs} runs after one warm-up run. Shaded bands span the fastest and slowest run.</text>`)
  o.push(`<text id="y-title" x="40" y="${M.top - 14}" font-size="12.5" fill="${MUTED}">Seconds</text>`)

  o.push(`<g id="grid" stroke="${GRID}" stroke-width="1">`)
  for (let v = step; v <= top; v += step) o.push(`<line x1="${M.left}" y1="${f1(y(v))}" x2="${W - M.right}" y2="${f1(y(v))}"/>`)
  o.push('</g>')
  o.push(`<g id="y-ticks" font-size="12.5" fill="${MUTED}" text-anchor="end">`)
  for (let v = 0; v <= top; v += step) o.push(`<text x="${M.left - 10}" y="${f1(y(v) + 4)}">${v}</text>`)
  o.push('</g>')
  o.push(`<line id="baseline" x1="${M.left}" y1="${baseline}" x2="${W - M.right}" y2="${baseline}" stroke="${MUTED}" stroke-width="1"/>`)
  o.push(`<g id="x-ticks" font-size="13" fill="${INK}" text-anchor="middle">`)
  let lastLabel = -Infinity
  for (const n of sizes) {
    o.push(`<line x1="${f1(x(n))}" y1="${baseline}" x2="${f1(x(n))}" y2="${baseline + 5}" stroke="${MUTED}" stroke-width="1"/>`)
    if (x(n) - lastLabel < 26) continue // too close to the previous label
    o.push(`<text x="${f1(x(n))}" y="${baseline + 22}">${n}</text>`)
    lastLabel = x(n)
  }
  o.push('</g>')
  o.push(`<text id="x-title" x="${(M.left + W - M.right) / 2}" y="${H - 22}" font-size="12.5" fill="${MUTED}" text-anchor="middle">Number of tests in the suite</text>`)

  for (const s of series) {
    const pts = stats[s.tool]
    const band = pts.map((p) => `${f1(x(p.n))},${f1(y(p.max))}`).concat([...pts].reverse().map((p) => `${f1(x(p.n))},${f1(y(p.min))}`))
    o.push(`<polygon id="range-${s.tool}" points="${band.join(' ')}" fill="${s.color}" fill-opacity="0.12"/>`)
  }
  for (const s of series) {
    const pts = stats[s.tool]
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${f1(x(p.n))},${f1(y(p.median))}`).join(' ')
    o.push(`<path id="line-${s.tool}" d="${d}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${s.style ? ` stroke-dasharray="${DASH[s.style]}"` : ''}/>`)
    const hollow = s.style === 'dashed'
    o.push(`<g id="dots-${s.tool}" fill="${hollow ? SURFACE : s.color}" stroke="${hollow ? s.color : SURFACE}" stroke-width="2">`)
    for (const p of pts) {
      o.push(`<circle cx="${f1(x(p.n))}" cy="${f1(y(p.median))}" r="${hollow ? 4 : 5}"><title>${esc(s.label)}, ${p.n} tests: ${f1(p.median)} s (${f1(p.min)} to ${f1(p.max)} s over ${p.runs} runs)</title></circle>`)
    }
    o.push('</g>')
  }

  // Direct labels at the line ends, pushed apart when they would overlap.
  const labels = series
    .map((s) => ({ s, last: stats[s.tool].at(-1) }))
    .map((l) => ({ ...l, at: y(l.last.median) }))
    .sort((a, b) => a.at - b.at)
  const GAP = 36
  for (let i = 1; i < labels.length; i++) labels[i].at = Math.max(labels[i].at, labels[i - 1].at + GAP)
  const overflow = labels.at(-1).at + 20 - baseline
  if (overflow > 0) {
    labels.at(-1).at -= overflow
    for (let i = labels.length - 2; i >= 0; i--) labels[i].at = Math.min(labels[i].at, labels[i + 1].at - GAP)
  }
  o.push('<g id="labels" font-size="13">')
  for (const { s, last, at } of labels) {
    const lx = W - M.right + 16
    o.push(`<line x1="${f1(x(last.n) + 8)}" y1="${f1(y(last.median))}" x2="${lx - 4}" y2="${f1(at - 4)}" stroke="${GRID}" stroke-width="1"/>`)
    o.push(`<line x1="${lx}" y1="${f1(at - 4)}" x2="${lx + 18}" y2="${f1(at - 4)}" stroke="${s.color}" stroke-width="2" stroke-linecap="round"${s.style ? ` stroke-dasharray="${DASH[s.style]}"` : ''}/>`)
    o.push(`<text x="${lx + 24}" y="${f1(at)}" font-weight="600" fill="${INK}">${esc(s.label)}</text>`)
    o.push(`<text x="${lx + 24}" y="${f1(at + 16)}" fill="${MUTED}">${f1(last.median)} s at ${last.n} tests</text>`)
  }
  o.push('</g>')
  o.push('</svg>')
  return o.join('\n') + '\n'
}

mkdirSync(outDir, { recursive: true })
for (const c of CHARTS) {
  writeFileSync(path.join(outDir, c.file), chart(c))
  console.log('wrote', path.join(outDir, c.file))
}

// Summary table: medians in seconds, then the fitted fixed and per-test costs.
const used = SERIES.filter((s) => stats[s.tool].length)
const lines = [
  `| Tests | ${used.map((s) => s.label).join(' | ')} |`,
  `|---|${used.map(() => '---').join('|')}|`,
  ...sizes.map((n) => `| ${n} | ${used.map((s) => {
    const p = stats[s.tool].find((q) => q.n === n)
    return p ? `${f1(p.median)} (${f1(p.min)}–${f1(p.max)})` : ''
  }).join(' | ')} |`),
  `| **Fixed cost (s)** | ${used.map((s) => (stats[s.tool].length > 1 ? f1(fit(stats[s.tool]).fixed) : '')).join(' | ')} |`,
  `| **Per test (ms)** | ${used.map((s) => (stats[s.tool].length > 1 ? Math.round(fit(stats[s.tool]).perTest) : '')).join(' | ')} |`,
]
writeFileSync(path.join(outDir, 'summary.md'), lines.join('\n') + '\n')
console.log(lines.join('\n'))

if (stats.control.length) {
  console.log('\nDrift between sessions (control: ' + CONTROL + ', second session / first session):')
  for (const p of stats.control) {
    const first = stats[CONTROL].find((q) => q.n === p.n)
    if (first) console.log(`  ${p.n} tests: ${f1(first.median)} s -> ${f1(p.median)} s (${((p.median / first.median - 1) * 100).toFixed(1)}%)`)
  }
}
