// Times each tool at each suite size. Appends one JSON line per run to results.jsonl.
// Usage: node bench/run.mjs [runs=5] [sizes=12,36,...] [tools=all] [label]
// A label is appended to the tool name in the results, to mark a control run.
import { spawn, spawnSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'
import path from 'node:path'

const root = path.join(import.meta.dirname, '..')
const out = process.env.BENCH_OUT ?? path.join(import.meta.dirname, 'results.jsonl')
const RUNS = Number(process.argv[2] ?? 5)
const SIZES = (process.argv[3] ?? '12,36,72,144,288,432,576,720').split(',').map(Number)
const ONLY = process.argv[4] && process.argv[4] !== 'all' ? process.argv[4].split(',') : null
const LABEL = process.argv[5] ?? ''
const PORT = 6006

// Removes the accessibility addon from Storybook (see .storybook/main.ts).
const NO_A11Y = { STORYBOOK_BENCH_A11Y: 'off' }

const tools = {
  'storybook-cold': {
    cmd: ['npx', 'storybook', 'tools', '--no-attach', 'test', 'run'],
    passed: /Passed: (\d+) component tests passed/,
  },
  vitest: {
    cmd: ['npx', 'vitest', 'run', '-c', 'bench/vitest.config.ts'],
    passed: /Tests\s+(\d+) passed/,
  },
  playwright: {
    cmd: ['npx', 'playwright', 'test', '-c', 'bench/playwright-ct.config.ts'],
    passed: /(\d+) passed/,
  },
  'playwright-e2e': {
    cmd: ['npx', 'playwright', 'test', '-c', 'bench/playwright-e2e.config.ts'],
    passed: /(\d+) passed/,
  },
  'vitest-happy-dom': {
    cmd: ['npx', 'vitest', 'run', '-c', 'bench/vitest.config.ts'],
    env: { BENCH_VITEST_ENV: 'happy-dom' },
    passed: /Tests\s+(\d+) passed/,
  },
  'vitest-browser': {
    cmd: ['npx', 'vitest', 'run', '-c', 'bench/vitest.config.ts'],
    env: { BENCH_VITEST_ENV: 'browser' },
    passed: /Tests\s+(\d+) passed/,
  },
  'storybook-cold-no-a11y': {
    cmd: ['npx', 'storybook', 'tools', '--no-attach', 'test', 'run'],
    env: NO_A11Y,
    passed: /Passed: (\d+) component tests passed/,
  },
  'storybook-dev': {
    cmd: ['npx', 'storybook', 'tools', '--attach', '-p', String(PORT), 'test', 'run'],
    passed: /Passed: (\d+) component tests passed/,
    dev: true,
  },
  'storybook-dev-no-a11y': {
    cmd: ['npx', 'storybook', 'tools', '--attach', '-p', String(PORT), 'test', 'run'],
    env: NO_A11Y,
    passed: /Passed: (\d+) component tests passed/,
    dev: true,
  },
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function time(tool, n, rep) {
  const { cmd, passed, env: toolEnv } = tools[tool]
  const env = { ...process.env, ...toolEnv, BENCH_N: String(n), STORYBOOK_DISABLE_TELEMETRY: '1', CI: '1' }
  const start = process.hrtime.bigint()
  const result = spawnSync(cmd[0], cmd.slice(1), { cwd: root, env, encoding: 'utf8' })
  const ms = Number(process.hrtime.bigint() - start) / 1e6
  const count = Number((result.stdout + result.stderr).replace(/\x1b\[[0-9;]*m/g, '').match(passed)?.[1])
  const ok = result.status === 0 && count === n
  const row = { n, tool: tool + LABEL, rep, ms: Math.round(ms), ok, passed: count, status: result.status }
  appendFileSync(out, JSON.stringify(row) + '\n')
  console.log(JSON.stringify(row))
  if (!ok) console.log((result.stdout + result.stderr).slice(-1500))
  return row
}

async function withDevServer(tool, n, fn) {
  const env = { ...process.env, ...tools[tool].env, BENCH_N: String(n), STORYBOOK_DISABLE_TELEMETRY: '1' }
  const server = spawn('npx', ['storybook', 'dev', '-p', String(PORT), '--ci', '--no-open', '--exact-port'], {
    cwd: root, env, detached: true, stdio: 'ignore',
  })
  try {
    for (let i = 0; ; i++) {
      if (i > 120) throw new Error('dev server did not start')
      await sleep(1000)
      const index = await fetch(`http://localhost:${PORT}/index.json`).then((r) => r.json()).catch(() => null)
      if (index && Object.values(index.entries).filter((e) => e.type === 'story').length === n) break
    }
    await fn()
  } finally {
    process.kill(-server.pid, 'SIGTERM')
    await sleep(3000)
  }
}

const wanted = (tool) => !ONLY || ONLY.includes(tool)
const STANDALONE = Object.keys(tools).filter((tool) => !tools[tool].dev && wanted(tool))
const WITH_DEV = Object.keys(tools).filter((tool) => tools[tool].dev && wanted(tool))

for (const n of SIZES) {
  // rep 0 is a warm-up and is not reported.
  for (let rep = 0; rep <= RUNS; rep++) {
    for (const tool of STANDALONE) time(tool, n, rep)
  }
  for (const tool of WITH_DEV) await withDevServer(tool, n, async () => {
    for (let rep = 0; rep <= RUNS; rep++) time(tool, n, rep)
  })
}
console.log('done')
