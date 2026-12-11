// Which generated files make up a benchmark of BENCH_N tests.
// 12 tests: Button and Input in copy 1. Otherwise BENCH_N / 36 full copies.
export const GROUP_A = ['Button', 'Input']
export const ALL = ['Button', 'Input', 'QuantityStepper', 'Badge', 'Accordion', 'Review', 'TopBanner']
export const MAX_COPIES = 20

export const copyName = (i) => `c${String(i).padStart(2, '0')}`

export function selection(n = Number(process.env.BENCH_N ?? 36)) {
  if (n === 12) return [{ copy: copyName(1), components: GROUP_A }]
  if (n % 36 !== 0 || n / 36 > MAX_COPIES) throw new Error(`Unsupported BENCH_N: ${n}`)
  return Array.from({ length: n / 36 }, (_, i) => ({ copy: copyName(i + 1), components: ALL }))
}

export function selectedFiles(_tool, extension, n) {
  return selection(n).flatMap(({ copy, components }) =>
    components.map((component) => `${copy}/${component}${extension}`)
  )
}
