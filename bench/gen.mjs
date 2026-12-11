// Generates MAX_COPIES copies of the 36 base tests for each tool.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'

import { ALL, MAX_COPIES, copyName } from './select.mjs'

// With --failing=<percent>, that share of the tests fail: round(n * percent / 100) of
// the first n tests, for every suite size that select.mjs supports. Up to 40%.
// Each breakable test fails in its own way, and in the same way in every tool.
const PERCENT = Number(process.argv.find((arg) => arg.startsWith('--failing='))?.split('=')[1] ?? 0)

// [component, test, ...replacements]. A replacement that doesn't match a tool's file is
// skipped, but at least one must apply. Order is the order in which tests get broken.
const state = ['toBeDisabled()', 'toBeEnabled()']
const GROUP_A_BREAKS = [
  // an accessible description that doesn't match
  ['Input', 'WithError', [/(toHaveAccessibleDescription\(\s*)'Enter a valid email address'/, "$1'Enter your email address'"]],
  // a callback called more or fewer times than expected
  ['Button', 'Primary', ['toHaveBeenCalledOnce()', 'toHaveBeenCalledTimes(2)'], ['expect(clicks).toBe(1)', 'expect(clicks).toBe(2)'], [`toHaveText('"click"')`, `toHaveText('"click" "click"')`]],
  // a state that doesn't match
  ['Button', 'Disabled', state],
  // a value that doesn't match
  ['Input', 'Default', ["toHaveValue('jane@example.com')", "toHaveValue('jane@example.org')"]],
  // a style that doesn't match (a class in simulated DOMs)
  ['Button', 'TestThemeFillApplied', ["'rgb(32, 32, 32)'", "'rgb(0, 0, 0)'"], ["toHaveClass('droppy-Button')", "toHaveClass('droppy-Button--filled')"]],
]
const OTHER_BREAKS = [
  // a callback called with another value
  ['QuantityStepper', 'Default', ['toHaveBeenLastCalledWith(3)', 'toHaveBeenLastCalledWith(4)'], ['expect(calls.at(-1)).toBe(3)', 'expect(calls.at(-1)).toBe(4)'], ["toHaveText('3')\n", "toHaveText('4')\n"]],
  // an attribute that doesn't match, because the click is missing
  ['Accordion', 'Default', [/\n\s*await (userEvent\.click\(trigger\)|trigger\.click\(\))/, '']],
  // elements that can't be found
  ['TopBanner', 'Default', ["{ level: 1, name: 'Burger Palace' }", "{ level: 1, name: 'Burger Place' }"]],
  ['Review', 'VeryGood', ["'★ 4.5 Very good'", "'★ 4.5 Great'"]],
  ['Badge', 'Neutral', ["getByText('vegan')", "getByText('vegetarian')"]],
  ['QuantityStepper', 'AtMinimum', state],
  ['TopBanner', 'WithPhoto', ['heading--onPhoto', 'heading--photo']],
  ['Review', 'NoReviews', ["'No reviews yet'", "'Not reviewed yet'"]],
  ['TopBanner', 'DeeperLevel', ['{ level: 2, name', '{ level: 3, name']],
  ['QuantityStepper', 'AtMaximum', state],
  ['Review', 'Excellent', ["'★ 5.0 Excellent'", "'★ 5.0 Perfect'"]],
  ['TopBanner', 'WithoutTitle', [".not.toBeInTheDocument()", '.toBeInTheDocument()'], ['toHaveCount(0)', 'toHaveCount(1)']],
]
const failuresUpTo = (copies) => Math.round((copies * 36 * PERCENT) / 100)

// The tests to break in one copy. Copy 1 also has to be right for the 12-test suite,
// which is its Button and Input files.
function breaksFor(copy) {
  const total = failuresUpTo(copy) - failuresUpTo(copy - 1)
  const inGroupA = copy === 1 ? Math.round((12 * PERCENT) / 100) : Math.round(total / 3)
  if (inGroupA > GROUP_A_BREAKS.length || total - inGroupA > OTHER_BREAKS.length) {
    throw new Error(`Cannot make ${PERCENT}% of the tests fail`)
  }
  return [...GROUP_A_BREAKS.slice(0, inGroupA), ...OTHER_BREAKS.slice(0, total - inGroupA)]
}

function breakTest(source, component, copy) {
  let result = source
  for (const [c, test, ...replacements] of breaksFor(copy)) {
    if (c !== component) continue
    // The block of one test or story: from its declaration to the next one.
    const start = result.search(new RegExp(`(test\\('${test}'|export const ${test} = )`))
    const rest = result.slice(start + 1).search(/\n(test\(|export const )/)
    const end = rest === -1 ? result.length : start + 1 + rest
    const block = result.slice(start, end)
    const broken = replacements.reduce((text, [from, to]) => text.replace(from, to), block)
    if (start === -1 || broken === block) throw new Error(`Could not break ${component}/${test}`)
    result = result.slice(0, start) + broken + result.slice(end)
  }
  return result
}

const bench = import.meta.dirname
const root = path.join(bench, '..')
const gen = path.join(bench, 'gen')
const stories = path.join(root, 'src/bench')
rmSync(gen, { recursive: true, force: true })
rmSync(stories, { recursive: true, force: true })

for (const [tool, ext] of [['vitest', '.test.tsx'], ['pw', '.spec.tsx'], ['e2e', '.spec.ts']]) {
  mkdirSync(path.join(gen, tool), { recursive: true })
  for (const shared of tool === 'e2e' ? [] : ['faqItems.tsx', 'photo.ts']) {
    cpSync(path.join(bench, 'templates', shared), path.join(gen, tool, shared))
  }
  for (let i = 1; i <= MAX_COPIES; i++) {
    for (const c of ALL) {
      const source = readFileSync(path.join(bench, 'templates', tool, c + ext), 'utf8')
      mkdirSync(path.join(gen, tool, copyName(i)), { recursive: true })
      writeFileSync(path.join(gen, tool, copyName(i), c + ext), breakTest(source, c, i))
    }
  }
}

// Story copies live in src/bench/cNN, each with its own title so that story IDs are unique.
for (let i = 1; i <= MAX_COPIES; i++) {
  const dir = path.join(stories, copyName(i))
  mkdirSync(dir, { recursive: true })
  for (const c of ALL) {
    const source = readFileSync(path.join(root, `src/components/${c}/${c}.stories.tsx`), 'utf8')
    const out = source
      .replace("'../../../.storybook/preview'", "'../../../.storybook/preview'")
      .replace(`from './${c}'`, `from '../../components/${c}/${c}'`)
      .replace(/from '\.\.\/(\w+)'/g, "from '../../components/$1'")
      .replace('preview.meta({', `preview.meta({\n  title: 'Bench/${copyName(i)}/${c}',`)
    if (!out.includes(`title: 'Bench/`) || !out.includes(`'../../components/${c}/${c}'`)) {
      throw new Error(`Could not rewrite ${c}`)
    }
    writeFileSync(path.join(dir, `${c}.stories.tsx`), breakTest(out, c, i))
  }
}
console.log(`generated, with ${PERCENT}% of the tests failing`)
