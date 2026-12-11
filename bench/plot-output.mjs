// Builds the output-length charts and tables from output-results.jsonl. No dependencies.
// Usage: node bench/plot-output.mjs [output directory]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const dir = import.meta.dirname
const outDir = process.argv[2] ?? path.join(dir, 'charts')

// ---- Settings you can change -------------------------------------------------
// One hue per tool, and one line per tool: its default reporter. The other reporters
// and environments are measured too and appear in the tables only.
const BLUE = '#0072B2', GREEN = '#009E73', RED = '#D55E00'
const SERIES = [
  { tool: 'playwright', label: 'Playwright', color: GREEN },
  { tool: 'vitest', label: 'Vitest', color: RED },
  { tool: 'storybook-cold', label: 'Storybook', color: BLUE },
]
const FAMILIES = [...SERIES].reverse()
const TABLE = [
  ...FAMILIES,
  { tool: 'vitest-browser', label: 'Vitest browser mode' },
  { tool: 'vitest-dot', label: 'Vitest, dot reporter' },
  { tool: 'playwright-dot', label: 'Playwright, dot reporter' },
]
const ALL_TOOLS = ['storybook-cold', 'storybook-dev', 'vitest', 'vitest-happy-dom', 'vitest-browser', 'vitest-dot', 'playwright', 'playwright-e2e', 'playwright-dot']
const COST_ORDER = ['storybook-cold', 'vitest', 'playwright']
const PANELS = [0, 10, 20, 30, 40] // failure rates measured at every suite size
const REFERENCE = 'storybook-cold'
const BIG = 720 // suite size used when a chart shows one size
const DASH = { dashed: '6 5', dotted: '0.1 5' }
const W = 880
const FUCHSIA = '#FF00FF'
const RADIUS = 20 // corner radius of the figure, as on the charts of the guide
const INK = '#1f1f1e', MUTED = '#5c5b56', GRID = '#e4e3df', SURFACE = '#ffffff'
// -----------------------------------------------------------------------------

const all = readFileSync(path.join(dir, 'output-results.jsonl'), 'utf8').trim().split('\n').map((line) => JSON.parse(line))
const bad = all.filter((row) => !row.ok)
if (bad.length) console.warn(`WARNING: ${bad.length} runs failed their check and are left out`)
const rows = all.filter((row) => row.ok)
const get = (tool, percent, n) => rows.findLast((row) => row.tool === tool && row.percent === percent && row.n === n)
const percents = [...new Set(rows.filter((row) => row.n === BIG).map((row) => row.percent))].sort((a, b) => a - b)
const sizes = [...new Set(rows.map((row) => row.n))].sort((a, b) => a - b)

const f1 = (v) => v.toFixed(1)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const thousands = (v) => Math.round(v).toLocaleString('en-US')
const dashAttr = (s) => (s.style ? ` stroke-dasharray="${DASH[s.style]}"` : '')

function open(title, subtitle, description, H) {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Inter, 'Helvetica Neue', Arial, sans-serif" role="img">`,
    `<title>${esc(title)}</title>`,
    `<desc>${esc(description)}</desc>`,
    `<rect id="background" width="${W}" height="${H}" rx="${RADIUS}" fill="${SURFACE}"/>`,
    `<text id="title" x="40" y="44" font-size="20" font-weight="600" fill="${INK}">${esc(title)}</text>`,
    `<text id="subtitle" x="40" y="68" font-size="13" fill="${MUTED}">${esc(subtitle)}</text>`,
  ]
}

function niceStep(max) {
  for (const step of [0.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500]) if (max / step <= 6) return step
  return 1000
}

// Line chart over the share of failing tests. `value(tool, percent)` returns a number or undefined.
function lineChart({ title, subtitle, yTitle, value, format, short, unit = '', reference, names = {}, projection, from = 0, to = Infinity }) {
  const shown = percents.filter((p) => p <= to)
  const H = 520, M = { top: 120, right: 250, bottom: 70, left: 70 }
  const named = SERIES.map((s) => ({ ...s, label: names[s.tool] ?? s.label }))
  const series = named.filter((s) => s.tool !== reference).map((s) => ({
    ...s,
    pts: shown.flatMap((p) => (p < from || value(s.tool, p) === undefined ? [] : [{ p, v: value(s.tool, p) }])),
  }))
  const values = series.flatMap((s) => s.pts.map((pt) => pt.v))
  const maxP = Math.max(...shown)
  const x = (p) => M.left + (p / maxP) * (W - M.left - M.right)
  const step = niceStep(Math.max(...values))
  const top = Math.ceil(Math.max(...values) / step) * step
  const y = (v) => H - M.bottom - (v / top) * (H - M.top - M.bottom)
  const ticks = []
  for (let v = 0; v <= top; v += step) ticks.push(v)
  const baseline = H - M.bottom
  const description = series.map((s) => `${s.label}: ` + s.pts.map((pt) => `${pt.p}% failing ${format(pt.v)}`).join(', ')).join('. ')
  const o = open(title, subtitle, description, H)
  o.push(`<text id="y-title" x="40" y="${M.top - 14}" font-size="12.5" fill="${MUTED}">${esc(yTitle)}</text>`)
  o.push(`<g id="grid" stroke="${GRID}" stroke-width="1">`)
  for (const v of ticks) if (y(v) < baseline - 1) o.push(`<line x1="${M.left}" y1="${f1(y(v))}" x2="${W - M.right}" y2="${f1(y(v))}"/>`)
  o.push('</g>')
  o.push(`<g id="y-ticks" font-size="12.5" fill="${MUTED}" text-anchor="end">`)
  for (const v of ticks) o.push(`<text x="${M.left - 10}" y="${f1(y(v) + 4)}">${thousands(v)}${unit}</text>`)
  o.push('</g>')
  o.push(`<line id="baseline" x1="${M.left}" y1="${baseline}" x2="${W - M.right}" y2="${baseline}" stroke="${MUTED}" stroke-width="1"/>`)
  o.push(`<g id="x-ticks" font-size="13" fill="${INK}" text-anchor="middle">`)
  for (const p of shown) {
    o.push(`<line x1="${f1(x(p))}" y1="${baseline}" x2="${f1(x(p))}" y2="${baseline + 5}" stroke="${MUTED}" stroke-width="1"/>`)
    if (p % 10 === 0 || to <= 10) o.push(`<text x="${f1(x(p))}" y="${baseline + 22}">${p}%</text>`)
  }
  o.push('</g>')
  o.push(`<text id="x-title" x="${(M.left + W - M.right) / 2}" y="${H - 22}" font-size="12.5" fill="${MUTED}" text-anchor="middle">Share of failing tests</text>`)
  if (reference) {
    const s = named.find((q) => q.tool === reference)
    o.push(`<line id="reference" x1="${M.left}" y1="${f1(y(1))}" x2="${W - M.right}" y2="${f1(y(1))}" stroke="${s.color}" stroke-width="2"/>`)
    // Label above the line, where the other lines leave room; a leader joins them when they are apart.
    const labelY = Math.min(y(top * 0.28), y(1) - 10)
    if (y(1) - labelY > 24) o.push(`<line x1="${f1(x(15))}" y1="${f1(y(1) - 3)}" x2="${f1(x(15))}" y2="${f1(labelY + 6)}" stroke="${MUTED}" stroke-width="1"/>`)
    o.push(`<text x="${f1(x(15))}" y="${f1(labelY)}" font-size="13" font-weight="600" fill="${INK}" text-anchor="middle">${esc(s.label)} = 1×</text>`)
  }
  for (const s of series) {
    const d = s.pts.map((pt, i) => `${i ? 'L' : 'M'}${f1(x(pt.p))},${f1(y(pt.v))}`).join(' ')
    o.push(`<path id="line-${s.tool}" d="${d}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${dashAttr(s)}/>`)
    const hollow = s.style === 'dashed'
    o.push(`<g id="dots-${s.tool}" fill="${hollow ? SURFACE : s.color}" stroke="${hollow ? s.color : SURFACE}" stroke-width="2">`)
    for (const pt of s.pts) o.push(`<circle cx="${f1(x(pt.p))}" cy="${f1(y(pt.v))}" r="${hollow ? 4 : 5}"><title>${esc(s.label)}, ${pt.p}% failing: ${format(pt.v)}</title></circle>`)
    o.push('</g>')
  }
  // Direct labels at the line ends, pushed apart when they would overlap.
  const labels = series.map((s) => ({ s, last: s.pts.at(-1) })).map((l) => ({ ...l, at: y(l.last.v) })).sort((a, b) => a.at - b.at)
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
    o.push(`<line x1="${f1(x(last.p) + 8)}" y1="${f1(y(last.v))}" x2="${lx - 4}" y2="${f1(at - 4)}" stroke="${GRID}" stroke-width="1"/>`)
    o.push(`<line x1="${lx}" y1="${f1(at - 4)}" x2="${lx + 18}" y2="${f1(at - 4)}" stroke="${s.color}" stroke-width="2" stroke-linecap="round"${dashAttr(s)}/>`)
    o.push(`<text x="${lx + 24}" y="${f1(at)}" font-weight="600" fill="${INK}">${esc(s.label)}</text>`)
    o.push(`<text x="${lx + 24}" y="${f1(at + 16)}" fill="${MUTED}">${(short ?? format)(last.v)} at ${last.p}% failing</text>`)
  }
  o.push('</g>')
  if (projection) {
    // Stamp across the whole image: this chart shows numbers that were not measured.
    const angle = (Math.atan2(H, W) * 180) / Math.PI
    o.push(`<text id="projection-stamp" x="${W / 2}" y="${H / 2}" transform="rotate(${f1(angle)} ${W / 2} ${H / 2})" font-size="112" font-weight="800" fill="${FUCHSIA}" fill-opacity="0.28" text-anchor="middle" dominant-baseline="central" textLength="${Math.round(Math.hypot(W, H) * 0.74)}" lengthAdjust="spacingAndGlyphs" pointer-events="none">PROJECTION</text>`)
  }
  o.push('</svg>')
  return o.join('\n') + '\n'
}

// Characters a tool prints per passing test, and the extra characters per failing test.
const passCost = (tool) => (get(tool, 0, BIG).chars - get(tool, 0, sizes[0]).chars) / (BIG - sizes[0])
const failCosts = (tool) => PANELS.filter((p) => p > 0 && get(tool, p, BIG)).map((p) => (get(tool, p, BIG).chars - get(tool, 0, BIG).chars) / get(tool, p, BIG).failed)
const mean = (values) => values.reduce((a, v) => a + v, 0) / values.length

function costChart() {
  const tools = COST_ORDER.map((tool) => SERIES.find((s) => s.tool === tool))
  const ROW = 34, top = 150, H = top + tools.length * ROW + 30
  const labelW = 210
  const panels = [
    { title: 'Per passing test', left: 40 + labelW, width: 230, data: tools.map((s) => ({ v: passCost(s.tool) })) },
    { title: 'Extra per failing test', left: 40 + labelW + 230 + 90, width: 230, data: tools.map((s) => ({ v: mean(failCosts(s.tool)), lo: Math.min(...failCosts(s.tool)), hi: Math.max(...failCosts(s.tool)) })) },
  ]
  const title = 'What one test adds to the output'
  const description = tools.map((s, i) => `${s.label}: ${Math.round(panels[0].data[i].v)} characters per passing test, ${Math.round(panels[1].data[i].v)} extra per failing test`).join('. ')
  const o = open(title, `Characters printed, on suites of ${BIG} tests. Each panel has its own scale. Ticks span the failure rates measured.`, description, H)
  tools.forEach((s, i) => {
    const cy = top + i * ROW + ROW / 2
    o.push(`<text x="40" y="${cy + 4}" font-size="13" fill="${INK}">${esc(s.label)}</text>`)
  })
  for (const panel of panels) {
    const max = Math.max(...panel.data.map((d) => d.hi ?? d.v))
    const x = (v) => panel.left + (v / max) * panel.width
    o.push(`<text x="${panel.left}" y="${top - 18}" font-size="13" font-weight="600" fill="${INK}">${panel.title}</text>`)
    o.push(`<line x1="${panel.left}" y1="${top - 6}" x2="${panel.left}" y2="${top + tools.length * ROW + 6}" stroke="${MUTED}" stroke-width="1"/>`)
    tools.forEach((s, i) => {
      const d = panel.data[i], cy = top + i * ROW + ROW / 2
      const w = Math.max(x(d.v) - panel.left, 1)
      const hollow = Boolean(s.style)
      o.push(`<path d="M${panel.left},${cy - 9} h${f1(Math.max(w - 4, 0))} a4,4 0 0 1 4,4 v10 a4,4 0 0 1 -4,4 h${f1(-Math.max(w - 4, 0))} z" fill="${s.color}" fill-opacity="${hollow ? 0.45 : 1}"><title>${esc(s.label)}: ${thousands(d.v)} characters</title></path>`)
      let end = x(d.v)
      if (d.hi !== undefined) {
        o.push(`<line x1="${f1(x(d.lo))}" y1="${cy}" x2="${f1(x(d.hi))}" y2="${cy}" stroke="${INK}" stroke-width="1.5"/>`)
        for (const v of [d.lo, d.hi]) o.push(`<line x1="${f1(x(v))}" y1="${cy - 5}" x2="${f1(x(v))}" y2="${cy + 5}" stroke="${INK}" stroke-width="1.5"/>`)
        end = x(d.hi)
      }
      o.push(`<text x="${f1(end + 8)}" y="${cy + 4}" font-size="13" fill="${INK}">${d.v < 0.1 ? 'under 0.1' : d.v < 10 ? f1(d.v) : thousands(d.v)}</text>`)
    })
  }
  o.push('</svg>')
  return o.join('\n') + '\n'
}

function panelChart() {
  const H = 440, top = 130, bottom = 90, left = 70, gap = 18
  const panels = PANELS.filter((p) => FAMILIES.some((s) => get(s.tool, p, BIG)))
  const pw = (W - left - 40 - gap * (panels.length - 1)) / panels.length
  const maxV = Math.max(...panels.flatMap((p) => FAMILIES.map((s) => get(s.tool, p, BIG)?.chars ?? 0))) / 1000
  const step = niceStep(maxV), topV = Math.ceil(maxV / step) * step
  const y = (v) => H - bottom - (v / topV) * (H - top - bottom)
  const baseline = y(0)
  const title = 'Output length by suite size, at each share of failing tests'
  const description = panels.map((p) => `${p}% failing, ${BIG} tests: ` + FAMILIES.map((s) => `${s.label} ${thousands(get(s.tool, p, BIG).chars)} characters`).join(', ')).join('. ')
  const o = open(title, 'Default reporter of each tool. All panels share one scale.', description, H)
  o.push(`<text x="40" y="${top - 34}" font-size="12.5" fill="${MUTED}">Thousand characters</text>`)
  o.push(`<g id="y-ticks" font-size="12.5" fill="${MUTED}" text-anchor="end">`)
  for (let v = 0; v <= topV; v += step) o.push(`<text x="${left - 10}" y="${f1(y(v) + 4)}">${v}</text>`)
  o.push('</g>')
  panels.forEach((p, i) => {
    const x0 = left + i * (pw + gap)
    const x = (n) => x0 + (n / BIG) * pw
    o.push(`<g id="panel-${p}">`)
    o.push(`<text x="${x0}" y="${top - 12}" font-size="13" font-weight="600" fill="${INK}">${p}% failing</text>`)
    for (let v = step; v <= topV; v += step) o.push(`<line x1="${x0}" y1="${f1(y(v))}" x2="${x0 + pw}" y2="${f1(y(v))}" stroke="${GRID}" stroke-width="1"/>`)
    o.push(`<line x1="${x0}" y1="${baseline}" x2="${x0 + pw}" y2="${baseline}" stroke="${MUTED}" stroke-width="1"/>`)
    for (const n of [0, BIG / 2, BIG]) o.push(`<text x="${f1(x(n))}" y="${baseline + 20}" font-size="12.5" fill="${MUTED}" text-anchor="${n === 0 ? 'start' : n === BIG ? 'end' : 'middle'}">${n}</text>`)
    for (const s of FAMILIES) {
      const pts = sizes.flatMap((n) => (get(s.tool, p, n) ? [{ n, v: get(s.tool, p, n).chars / 1000 }] : []))
      o.push(`<path d="${pts.map((pt, k) => `${k ? 'L' : 'M'}${f1(x(pt.n))},${f1(y(pt.v))}`).join(' ')}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`)
      const last = pts.at(-1)
      o.push(`<circle cx="${f1(x(last.n))}" cy="${f1(y(last.v))}" r="4" fill="${s.color}" stroke="${SURFACE}" stroke-width="2"><title>${s.label}, ${p}% failing, ${last.n} tests: ${thousands(last.v * 1000)} characters</title></circle>`)
    }
    // Value labels at the right end of each line, pushed apart when they would overlap.
    const ends = FAMILIES.map((s) => ({ s, v: get(s.tool, p, BIG).chars / 1000 })).map((e) => ({ ...e, at: y(e.v) - 8 })).sort((a, b) => a.at - b.at)
    for (let k = 1; k < ends.length; k++) ends[k].at = Math.max(ends[k].at, ends[k - 1].at + 15)
    const over = ends.at(-1).at - (baseline - 6)
    if (over > 0) {
      ends.at(-1).at -= over
      for (let k = ends.length - 2; k >= 0; k--) ends[k].at = Math.min(ends[k].at, ends[k + 1].at - 15)
    }
    for (const e of ends) o.push(`<text x="${f1(x0 + pw - 10)}" y="${f1(e.at)}" font-size="12" fill="${INK}" text-anchor="end">${e.v < 10 ? f1(e.v) : Math.round(e.v)}</text>`)
    o.push('</g>')
  })
  o.push(`<text x="${(left + W - 40) / 2}" y="${H - 44}" font-size="12.5" fill="${MUTED}" text-anchor="middle">Number of tests in the suite</text>`)
  o.push('<g id="legend" font-size="13">')
  let lx = left
  for (const s of FAMILIES) {
    o.push(`<line x1="${lx}" y1="${H - 20}" x2="${lx + 18}" y2="${H - 20}" stroke="${s.color}" stroke-width="2" stroke-linecap="round"/>`)
    o.push(`<text x="${lx + 24}" y="${H - 16}" fill="${INK}">${s.label}</text>`)
    lx += 44 + s.label.length * 7.5
  }
  o.push('</g>', '</svg>')
  return o.join('\n') + '\n'
}

const perTest = (tool, p) => (get(tool, p, BIG) ? get(tool, p, BIG).chars / BIG : undefined)
const ratio = (tool, p) => (get(tool, p, BIG) && get(REFERENCE, p, BIG) ? get(tool, p, BIG).chars / get(REFERENCE, p, BIG).chars : undefined)

// Projection: what Storybook would print if, like Vitest, it printed nothing for a
// passing test. Counted from the captured outputs with the list of passing stories
// removed; the result line still gives the number of passing tests.
function projected(p) {
  const file = path.join(dir, 'outputs', `p${p}`, `${REFERENCE}-${BIG}.txt`)
  if (!get(REFERENCE, p, BIG) || !existsSync(file)) return undefined
  const text = readFileSync(file, 'utf8').replace(/\x1b\[[0-9;]*[A-Za-z]/g, '')
  return text.replace(/^## Passing Stories\n[\s\S]*?(?=^## )/m, '').length
}
const chars = (tool, p) => (tool === REFERENCE ? projected(p) : get(tool, p, BIG)?.chars)
const projectedPerTest = (tool, p) => (chars(tool, p) === undefined ? undefined : chars(tool, p) / BIG)
const projectedRatio = (tool, p) => (chars(tool, p) === undefined || !projected(p) ? undefined : chars(tool, p) / projected(p))
const PROJECTED = { [REFERENCE]: 'Storybook, projected' }
const times = (v) => (v < 0.1 ? v.toFixed(3) : v < 10 ? v.toFixed(2) : v.toFixed(1)) + '×'
const charts = {
  'output-per-test.svg': lineChart({
    title: 'Output length per test, by share of failing tests',
    subtitle: `Characters printed per test, on suites of ${BIG} tests. Lower is better.`,
    yTitle: 'Characters per test',
    value: perTest,
    format: (v) => `${thousands(v)} characters per test`,
    short: (v) => thousands(v),
  }),
  'output-per-test-zoom.svg': lineChart({
    title: 'Output length per test, up to 10% of tests failing',
    subtitle: `Characters printed per test, on suites of ${BIG} tests. Lower is better.`,
    yTitle: 'Characters per test',
    value: perTest,
    format: (v) => `${v < 10 ? f1(v) : thousands(v)} characters per test`,
    short: (v) => (v < 10 ? f1(v) : thousands(v)),
    to: 10,
  }),
  'output-relative.svg': lineChart({
    title: 'Output length compared with Storybook',
    subtitle: `Characters printed as a multiple of what Storybook prints for the same suite of ${BIG} tests.`,
    yTitle: 'Multiple of Storybook’s output',
    value: ratio,
    format: times,
    unit: '×',
    reference: REFERENCE,
  }),
  'projection-output-per-test.svg': lineChart({
    title: 'Projection: output per test if Storybook did not list passing stories',
    subtitle: `Storybook's measured output for ${BIG} tests with the list of passing stories removed. Other tools as measured.`,
    yTitle: 'Characters per test',
    value: projectedPerTest,
    format: (v) => `${thousands(v)} characters per test`,
    short: (v) => thousands(v),
    names: PROJECTED,
    projection: true,
  }),
  'projection-output-relative.svg': lineChart({
    title: 'Projection: output compared with Storybook not listing passing stories',
    subtitle: `Multiple of Storybook's output for ${BIG} tests with the list of passing stories removed. Starts at 2% failing.`,
    yTitle: 'Multiple of Storybook’s projected output',
    value: projectedRatio,
    format: times,
    unit: '×',
    reference: REFERENCE,
    names: PROJECTED,
    projection: true,
    from: 2, // with no failures the projected output is under 100 characters and every ratio explodes
  }),
  'output-cost-per-test.svg': costChart(),
  'output-by-suite-size.svg': panelChart(),
}
mkdirSync(outDir, { recursive: true })
for (const [file, svg] of Object.entries(charts)) {
  writeFileSync(path.join(outDir, file), svg)
  console.log('wrote', path.join(outDir, file))
}

// Tables: characters per tool and suite size, one table per failure rate.
const md = []
for (const p of PANELS) {
  md.push(`### ${p}% failing`, '', `| Tool | ${sizes.join(' | ')} |`, `|---|${sizes.map(() => '---:').join('|')}|`)
  for (const tool of ALL_TOOLS) md.push(`| ${tool} | ${sizes.map((n) => (get(tool, p, n) ? thousands(get(tool, p, n).chars) : '')).join(' | ')} |`)
  md.push('')
}
md.push(`### ${BIG} tests, every failure rate measured`, '', `| Tool | ${percents.map((p) => `${p}%`).join(' | ')} |`, `|---|${percents.map(() => '---:').join('|')}|`)
for (const tool of ALL_TOOLS) md.push(`| ${tool} | ${percents.map((p) => (get(tool, p, BIG) ? thousands(get(tool, p, BIG).chars) : '')).join(' | ')} |`)
md.push('', '### Characters per test', '', '| Tool | Per passing test | Extra per failing test (range) |', '|---|---:|---:|')
for (const s of TABLE) md.push(`| ${s.label} | ${f1(passCost(s.tool))} | ${thousands(mean(failCosts(s.tool)))} (${thousands(Math.min(...failCosts(s.tool)))}–${thousands(Math.max(...failCosts(s.tool)))}) |`)
writeFileSync(path.join(outDir, 'output-summary.md'), md.join('\n') + '\n')
console.log(md.slice(-12).join('\n'))

console.log('\nProjection, Storybook without the list of passing stories, ' + BIG + ' tests:')
for (const p of percents) console.log(`  ${p}% failing: ${thousands(get(REFERENCE, p, BIG).chars)} measured, ${thousands(projected(p))} projected; Vitest ${thousands(get('vitest', p, BIG).chars)}`)
