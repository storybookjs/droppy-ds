// Measures how much each tool prints for a suite where a share of the tests fail.
// Generates the dataset itself. Appends to output-results.jsonl, and writes every
// captured output to outputs/p<percent>/<tool>-<tests>.txt.
// Usage: node bench/output.mjs <percent failing> [sizes=12,36,...] [tools=all]
import { spawn, spawnSync } from 'node:child_process'
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const dir = import.meta.dirname
const root = path.join(dir, '..')
const out = path.join(dir, 'output-results.jsonl')
const PERCENT = Number(process.argv[2])
const SIZES = (process.argv[3] ?? '12,36,72,144,288,432,576,720').split(',').map(Number)
const ONLY = process.argv[4] && process.argv[4] !== 'all' ? process.argv[4].split(',') : null
const outputs = path.join(dir, 'outputs', `p${PERCENT}`)
const PORT = 6006

const sb = { failed: /Failed: (\d+) component tests? failed/ }
const vt = { failed: /Tests\s+(\d+) failed/ }
const pw = { failed: /^\s+(\d+) failed$/m }
// More workers than the default, to get through the assertion timeouts of failing
// tests sooner. It changes the order of the output, not its content.
const pwFlags = ['--workers=4']
const vitest = ['npx', 'vitest', 'run', '-c', 'bench/vitest.config.ts']
const tools = {
  'storybook-cold': { ...sb, cmd: ['npx', 'storybook', 'tools', '--no-attach', 'test', 'run'] },
  vitest: { ...vt, cmd: vitest },
  'vitest-happy-dom': { ...vt, cmd: vitest, env: { BENCH_VITEST_ENV: 'happy-dom' } },
  'vitest-browser': { ...vt, cmd: vitest, env: { BENCH_VITEST_ENV: 'browser' } },
  'vitest-dot': { ...vt, cmd: [...vitest, '--reporter=dot'] },
  playwright: { ...pw, cmd: ['npx', 'playwright', 'test', '-c', 'bench/playwright-ct.config.ts', ...pwFlags] },
  'playwright-e2e': { ...pw, cmd: ['npx', 'playwright', 'test', '-c', 'bench/playwright-e2e.config.ts', ...pwFlags] },
  'playwright-dot': { ...pw, cmd: ['npx', 'playwright', 'test', '-c', 'bench/playwright-ct.config.ts', '--reporter=dot', ...pwFlags] },
  'storybook-dev': { ...sb, cmd: ['npx', 'storybook', 'tools', '--attach', '-p', String(PORT), 'test', 'run'] },
}
const wanted = (tool) => !ONLY || ONLY.includes(tool)
const expectedFailures = (n) => Math.round((n * PERCENT) / 100)
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function measure(tool, n) {
  const { cmd, failed, env: toolEnv } = tools[tool]
  // No TTY and no CI variable: what an agent gets when it runs the command.
  const env = { ...process.env, ...toolEnv, BENCH_N: String(n), STORYBOOK_DISABLE_TELEMETRY: '1' }
  delete env.CI
  const result = spawnSync(cmd[0], cmd.slice(1), { cwd: root, env, encoding: 'utf8', maxBuffer: 1 << 28 })
  const raw = result.stdout + result.stderr
  const text = raw.replace(/\x1b\[[0-9;]*[A-Za-z]/g, '')
  writeFileSync(path.join(outputs, `${tool}-${n}.txt`), raw)
  const count = Number(text.match(failed)?.[1] ?? 0)
  const row = {
    percent: PERCENT, n, tool,
    chars: text.length,
    lines: text.split('\n').length,
    rawBytes: Buffer.byteLength(raw),
    failed: count,
    ok: count === expectedFailures(n) && (result.status === 0) === (count === 0),
  }
  appendFileSync(out, JSON.stringify(row) + '\n')
  console.log(JSON.stringify(row))
}

async function withDevServer(n, fn) {
  const env = { ...process.env, BENCH_N: String(n), STORYBOOK_DISABLE_TELEMETRY: '1' }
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

mkdirSync(outputs, { recursive: true })
const generated = spawnSync('node', [path.join(dir, 'gen.mjs'), `--failing=${PERCENT}`], { encoding: 'utf8' })
if (generated.status !== 0) throw new Error(generated.stderr)
for (const n of SIZES) {
  for (const tool of Object.keys(tools)) if (tool !== 'storybook-dev' && wanted(tool)) measure(tool, n)
  if (wanted('storybook-dev')) await withDevServer(n, async () => measure('storybook-dev', n))
}
console.log('done')
