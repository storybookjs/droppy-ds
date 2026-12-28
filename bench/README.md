# Component test speed: Storybook, Playwright, Vitest

How long each tool takes to run the same component tests, from 12 to 720 tests: Storybook
(with and without accessibility checks, with and without a dev server), Playwright
(component and end-to-end tests), and Vitest (jsdom, happy-dom, and browser mode).

## Setup

```sh
pnpm install
npx playwright install chromium
node bench/gen.mjs                                  # generate the test copies
npx vite build -c bench/e2e-app/vite.config.ts      # build the end-to-end app
```

- On this branch `.storybook/main.ts` loads only the generated story copies in
  `src/bench/`, so Storybook shows the benchmark suite, not Droppy's own stories.
- The generated copies (`bench/gen/`, `src/bench/`) are not committed. `gen.mjs`
  rebuilds them from `bench/templates/` and from the story files in `src/components/`.
- To use a Chromium other than the one Playwright installs, set `BENCH_CHROMIUM` to
  the path of its executable. It applies to every tool.

## What is compared

| Series | Command | Where tests run |
|---|---|---|
| Storybook, no dev server | `npx storybook tools --no-attach test run` | Chromium, through the Vitest addon. The command starts its own test runner. |
| Storybook, dev server running | `npx storybook tools --attach -p 6006 test run` | Chromium. The command uses the test runner of a running `storybook dev`. |
| Playwright component tests | `npx playwright test -c bench/playwright-ct.config.ts` | Chromium, with `@playwright/experimental-ct-react`. |
| Playwright end-to-end tests | `npx playwright test -c bench/playwright-e2e.config.ts` | Chromium, against a small built app (`e2e-app/`) with one route per component state. Each run starts its own `vite preview` server. |
| Vitest with jsdom | `npx vitest run -c bench/vitest.config.ts` | Node, with jsdom and Testing Library. No browser. |
| Vitest with happy-dom | same, with `BENCH_VITEST_ENV=happy-dom` | Node, with happy-dom. The same test files. |
| Vitest browser mode | same, with `BENCH_VITEST_ENV=browser` | Chromium, through the Playwright provider. The same test files. |

Each Storybook series is measured twice: with the accessibility check that Storybook
runs on every story by default, and without it. `STORYBOOK_BENCH_A11Y=off` removes
`@storybook/addon-a11y` from `.storybook/main.ts` and `.storybook/preview.tsx`; the
`storybook-cold-no-a11y` and `storybook-dev-no-a11y` tools of `run.mjs` set it.

Versions: Storybook 11.1.2, Vitest 4.1.10, Playwright 1.62.1, Vite 8.2.1, React 19, Node 22.
Chromium headless shell build 1243 for every browser run.

## The tests

The base suite is 36 stories of Droppy, taken from 7 story files of the
`ai-ready-ds-guide/after-story-name-improvements` branch: `Button` (8), `Input` (4),
`QuantityStepper` (5), `Badge` (3), `Accordion` (4), `Review` (7), `TopBanner` (5).
17 of the 36 have a `play` function. Each story is rewritten by hand as one Playwright
component test, one Playwright end-to-end test and one Vitest test, with the same render
and the same assertions (`templates/`). An end-to-end test can't read a callback, so the
app writes callback calls to a visible log, and the test asserts on that log.

- 12 tests: `Button` and `Input`.
- 36 tests: the 7 files.
- 72 to 720 tests: 2 to 20 copies of the 36. Story copies get their own title, so every
  story ID is unique.

`node bench/gen.mjs` generates the copies. `BENCH_N` selects how many each tool runs
(`select.mjs`, read by `.storybook/main.ts` and by both configs).

## Method

- One warm-up run per tool and size, not reported. Then 5 timed runs. Charts and the
  table show the median, with the fastest and slowest run.
- Time is the wall-clock time of the whole command, from start to exit.
- All series are measured in one session, size by size. At each size, the commands
  that need no server run in turn, so that drift on the machine affects them equally.
  The dev server series run after them: the server starts, one attached run warms it
  up, then 5 runs are timed.
- Every run is checked: exit code 0, and the expected number of passed tests. All 432
  runs passed.
- Every tool uses its default settings for workers and parallelism.
- Machine: 4 CPU cores, 15 GB of memory, Linux, in a cloud container.

```sh
node bench/run.mjs [runs] [sizes] [tools]   # appends to results.jsonl
node bench/plot.mjs                         # charts and table in bench/charts
node bench/png.mjs                          # PNG copies of the charts the guide uses
```

Times from different sessions don't compare: the same series can differ by 20% or more
from one session to the next on this kind of machine. To compare series, measure them
together. `plot.mjs` has no dependencies; labels, colors and the list of series per
chart are at the top of the file. `png.mjs` renders with Playwright's Chromium and
expects the Inter font to be installed.

| Chart | Series |
|---|---|
| `speed-with-vitest.svg` | Storybook with and without a11y (dev server), Playwright component tests, Vitest browser mode, Vitest with jsdom. The guide uses this one. |
| `speed-without-vitest.svg` | Storybook with and without a11y (dev server), both Playwright series. |
| `speed-storybook.svg` | The four Storybook series. |
| `speed-all.svg` | All nine series. |

## Results

Seconds, median of 5 runs (fastest–slowest). The last two rows are a straight line
fitted through the medians.

| Tests | Storybook with a11y, no dev server | Storybook with a11y, dev server | Storybook, no a11y, no dev server | Storybook, no a11y, dev server | Playwright end-to-end tests | Playwright component tests | Vitest browser mode | Vitest with jsdom | Vitest with happy-dom |
|---|---|---|---|---|---|---|---|---|---|
| 12 | 6.6 (6.3–7.1) | 1.6 (1.5–1.7) | 5.9 (5.6–6.0) | 1.3 (1.2–1.5) | 3.4 (2.7–3.4) | 2.8 (2.7–3.1) | 2.6 (2.6–2.7) | 1.5 (1.3–1.6) | 1.2 (1.1–1.2) |
| 36 | 8.9 (8.6–9.3) | 4.1 (3.8–4.2) | 7.5 (7.1–8.1) | 3.0 (2.8–3.0) | 5.0 (4.3–5.4) | 5.2 (5.1–5.5) | 3.5 (3.0–3.8) | 3.4 (3.0–3.6) | 2.3 (2.2–2.4) |
| 72 | 12.2 (12.1–12.4) | 6.6 (6.1–7.0) | 9.5 (9.1–9.8) | 4.8 (4.6–5.0) | 7.9 (7.0–8.1) | 7.9 (7.8–8.4) | 3.8 (3.8–4.2) | 4.8 (4.7–5.0) | 3.4 (3.4–3.6) |
| 144 | 19.2 (18.4–19.9) | 12.8 (12.4–13.1) | 13.9 (13.5–14.3) | 8.6 (8.1–9.1) | 13.4 (12.4–15.7) | 14.3 (14.1–15.7) | 5.2 (4.8–5.5) | 9.5 (8.8–9.6) | 6.5 (6.2–6.7) |
| 288 | 32.4 (31.7–36.2) | 26.4 (25.8–27.5) | 22.7 (21.1–24.0) | 16.9 (15.9–17.6) | 26.4 (22.8–27.6) | 28.9 (28.0–30.7) | 7.3 (6.9–8.1) | 17.4 (16.3–18.5) | 12.1 (11.4–13.3) |
| 432 | 48.0 (46.3–50.0) | 41.5 (39.7–42.3) | 31.5 (31.0–32.9) | 25.4 (24.6–25.9) | 36.3 (35.1–37.2) | 43.2 (41.8–45.2) | 9.8 (9.1–10.4) | 25.5 (24.6–26.7) | 17.2 (16.9–18.5) |
| 576 | 61.5 (61.2–65.4) | 56.7 (54.1–58.7) | 42.4 (40.9–42.9) | 35.5 (34.9–35.9) | 47.8 (47.2–49.9) | 62.4 (60.8–63.7) | 12.6 (11.7–12.9) | 35.0 (34.7–37.5) | 24.1 (23.3–24.8) |
| 720 | 78.4 (72.7–82.1) | 65.5 (64.2–66.4) | 50.6 (48.5–51.9) | 41.3 (40.1–42.9) | 61.9 (59.7–66.0) | 83.4 (77.6–84.8) | 14.9 (13.4–15.4) | 44.3 (43.5–45.6) | 29.5 (27.3–32.1) |
| **Fixed cost (s)** | 4.9 | 0.3 | 4.9 | 0.6 | 2.0 | -0.6 | 2.6 | 0.7 | 0.6 |
| **Per test (ms)** | 100 | 94 | 64 | 58 | 82 | 111 | 17 | 60 | 40 |

- **With accessibility checks, Storybook takes about as long as Playwright component
  tests.** Attached to a dev server it is 4 to 10% faster from 144 to 576 tests, and
  about 20% faster at 36, 72 and 720 tests.
- **Accessibility checks cost about 35 ms per story.** Removing the addon shortens a
  run against a dev server by 19% at 12 tests and by 33 to 39% from 144 tests up. The
  fixed cost stays the same.
- **Without accessibility checks, Storybook takes as long as Vitest with jsdom**, within
  10% from 72 tests up, while running in a real browser.
- **Vitest browser mode is the fastest from 144 tests up**, at 17 ms per test. Storybook
  runs on Vitest browser mode, and without accessibility checks it still takes 58 ms
  per story: 2.8 times as long for 720 tests.
- **A running dev server saves 5 to 6 s per run** at most sizes, and 13 s at 720
  tests. The time per story is nearly the same with and without one.

## Limits of this comparison

- **Storybook does more per test by default.** Its runs include the accessibility check
  of every story unless the addon is removed. The Playwright and Vitest tests have none.
- **The suite grows by copying.** 720 tests exercise 7 components, not the hundred or so
  that a real suite of that size covers. Each tool transforms less source code than it
  would on a real project, so times at large sizes are a lower bound for all of them.
- **Vitest with jsdom or happy-dom is not the same test.** It runs in a simulated DOM.
  One of the 36 assertions (the computed background color of `Button`) can't run there
  and is replaced with a class check. Browser mode runs the same files, so it has the
  class check too.
- **The end-to-end app is the best case for end-to-end tests.** It is a prebuilt bundle
  with no login, no data and no navigation, and every test opens its state directly. A
  test in a real app pays for all of those.
- **Playwright builds a bundle of the components once** and caches it. The warm-up run
  pays for it, so the reported times assume a warm cache. The same holds for the Vite
  caches of the other tools.
- **The first run against a dev server is slow.** The first attached run after the
  server starts took 3 to 12 s longer than the following ones. It is the discarded
  warm-up here.
- **The fitted line is a summary, not a model.** Playwright component tests take longer
  per test as the suite grows, which is why their fitted fixed cost is below zero.
- **One machine, one session, 5 runs.** Differences of a few percent are within the
  spread shown by the bands.

# Output length: Storybook, Playwright, Vitest

How many characters each tool prints for the same suites, depending on how many tests
fail. An agent reads all of it, so shorter output for the same information costs less.

## Method

- Same suites and sizes as the speed comparison. `gen.mjs --failing=<percent>` breaks
  that share of the tests, the same ones in every tool: a wrong expected value or a
  wrong accessible name in an assertion. Every prefix of the dataset has the requested
  share, so each suite size has exactly `round(tests × percent / 100)` failures.
- `output.mjs <percent>` runs every tool once and records the characters and lines of
  stdout and stderr together, with terminal color codes removed. Output does not vary
  between runs apart from durations, so one run per point is enough.
- No terminal is attached and the `CI` variable is unset: this is what an agent's
  shell sees. Each tool uses its default reporter; the `dot` reporters of Vitest and
  Playwright are measured as extra series.
- Storybook chooses its reporter by who runs the command: `minimal` for a coding agent,
  `default` for a person. The runs here were started by a coding agent, so they use
  `minimal`, which prints failing stories and a result summary.
- A run counts only if the tool reports the expected number of failures.
- Playwright runs with 4 workers and a 2 s assertion timeout to get through failing
  assertions sooner. Neither changes the length of the output.

```sh
node bench/output.mjs 10            # all sizes and tools at 10% failing
node bench/output.mjs 4 720 vitest  # one size, one tool
node bench/plot-output.mjs          # charts and tables in bench/charts
```

Results are in `output-results.jsonl`, the tables in `charts/output-summary.md`, and
every captured output in `outputs/p<percent>/<tool>-<tests>.txt`.

The charts show one line per tool, its default reporter: Storybook, Vitest in jsdom,
and Playwright's `list` reporter. The dot reporters and the other Vitest environments
are in the tables only. The guide uses `charts/output-per-test-zoom.svg`.

## Results

Characters printed for a suite of 720 tests:

| Share failing | Storybook | Vitest | Vitest, dot | Playwright | Playwright, dot |
|---|---:|---:|---:|---:|---:|
| 0% | 98 | 239 | 960 | 49,318 | 785 |
| 2% | 2,794 | 10,428 | 9,907 | 61,679 | 13,146 |
| 4% | 6,334 | 20,612 | 18,838 | 78,796 | 30,272 |
| 6% | 10,261 | 30,062 | 27,160 | 97,657 | 49,147 |
| 8% | 15,046 | 41,618 | 37,480 | 119,692 | 71,197 |
| 10% | 24,180 | 61,720 | 56,424 | 135,717 | 87,241 |
| 20% | 55,857 | 140,407 | 129,666 | 201,427 | 152,998 |
| 30% | 80,105 | 188,955 | 176,878 | 299,139 | 250,782 |
| 40% | 114,797 | 266,233 | 252,558 | 381,667 | 333,382 |

- **Two numbers explain every tool:** what it prints for a passing test and what it
  adds for a failing one. Storybook and Vitest print nothing per passing test.
  Storybook adds about 370 characters per failure, Vitest about 900. Playwright's list
  reporter prints about 68 per passing test and about 1,140 more per failure; its dot
  reporter prints one character per passing test.
- **With no failures, Storybook prints 98 characters for 720 passing stories**, and
  Vitest 239. Playwright's list reporter prints a line per test.
- **Storybook prints the least at every failure rate.** Once tests fail, Vitest prints
  2.3 to 3.7 times as much, and Playwright's list reporter from 3.3 times as much at 40% failing to 22
  times at 2%. The dot reporters print 2.2 to 4.8 times as much.
- **Suite size does not change the ranking.** Output grows in proportion to the suite
  at every failure rate.
- Storybook prints the same output with and without a dev server. Vitest with
  happy-dom is within 0.1% of jsdom; browser mode prints about 15% more per failure.
  Playwright end-to-end tests are within 4% of component tests.

## Limits of this comparison

- **The cost of a failure depends on the kind of failure.** A query that finds nothing
  prints the DOM in Storybook and Vitest; a wrong value prints a few lines. The mix
  here is hand-picked, and the per-failure cost varies by ±10% between failure rates
  because of it. A different mix changes the ratios between tools.
- **Shorter is not the same as more useful.** Vitest and Playwright print the source
  lines around the failing assertion; Storybook prints the error and a stack line
  only. Characters measure reading cost, not how fast a failure gets fixed.
- **Characters, not tokens.** Token counts depend on the model and are not measured.
- **Storybook's output contains terminal color codes** in assertion messages even
  without a terminal. They are removed before counting; an agent receives them.
- **Storybook's result depends on who runs the command.** For a person, Storybook
  also lists every passing story. That reporter is not measured here.
- **Defaults only.** Reporter options that shorten the output, other than `dot`, are
  not measured.
