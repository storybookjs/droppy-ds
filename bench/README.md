# Component test speed: Storybook, Playwright, Vitest

How long each tool takes to run the same component tests, from 12 to 720 tests: Storybook
(with and without a dev server), Playwright (component and end-to-end tests), and Vitest
(jsdom, happy-dom, and browser mode).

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

Versions: Storybook 11.0.3, Vitest 4.1.10, Playwright 1.62.1, Vite 8.2.1, React 19, Node 22.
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
- Within a session, the commands that need no server run in turn, so that drift on the
  machine affects them equally. The dev server series runs after them: the server
  starts, one attached run warms it up, then 5 runs are timed.
- Every run is checked: exit code 0, and the expected number of passed tests. All 384
  runs passed.
- Every tool uses its default settings for workers and parallelism.
- Machine: 4 CPU cores, 15 GB of memory, Linux, in a cloud container.

The series were measured in three sessions on the same machine:

1. `results.jsonl`: both Storybook series, Playwright component tests, Vitest with jsdom.
2. `results-2.jsonl`: Playwright end-to-end tests, Vitest with happy-dom, Vitest browser
   mode, and Vitest with jsdom again as a control.
3. `results-3.jsonl`: Storybook with and without the accessibility addon, each with and
   without a dev server, interleaved size by size. `STORYBOOK_BENCH_A11Y=off` removes
   `@storybook/addon-a11y` from `.storybook/main.ts` and `.storybook/preview.tsx`; the
   `storybook-cold-no-a11y` and `storybook-dev-no-a11y` tools of `run.mjs` set it.

The control shows that the machine was slower in the second session: by 3 to 16% up to
432 tests, and by 22% at 576 and 720 tests. The series of the second session are
reported as measured. Compared with the series of the first session, they are
overstated by about that much.

The third session was slower again. Its two Storybook series with the addon repeat the
first session's setup and took 3 to 34% longer without a dev server (36 tests and up)
and up to 48% longer with one. Compare the series of the third session only with each
other; against Playwright and Vitest they are overstated.

Run it again with `node bench/gen.mjs`, `npx vite build -c bench/e2e-app/vite.config.ts`,
`node bench/run.mjs [runs] [sizes] [tools]`, then `node bench/plot.mjs`. To compare
all series fairly, measure them in one session. `plot.mjs` has no dependencies; labels,
colors and the list of series per chart are at the top of the file.

## Results

Seconds, median of 5 runs (fastest–slowest). The last two rows are a straight line
fitted through the medians.

| Tests | Storybook, no dev server | Storybook, dev server running | Playwright end-to-end tests | Playwright component tests | Vitest browser mode | Vitest with jsdom | Vitest with happy-dom |
|---|---|---|---|---|---|---|---|
| 12 | 5.9 (5.7–6.3) | 1.8 (1.7–2.0) | 3.4 (3.2–3.6) | 2.5 (2.2–2.7) | 2.7 (2.6–2.9) | 1.4 (1.3–1.5) | 1.2 (1.1–1.2) |
| 36 | 8.4 (7.3–8.6) | 3.5 (3.4–3.5) | 4.7 (4.4–5.2) | 4.7 (4.3–5.1) | 3.2 (3.1–3.6) | 3.1 (2.9–3.4) | 2.2 (2.2–2.4) |
| 72 | 11.5 (10.7–11.9) | 6.8 (6.1–6.9) | 8.7 (7.2–10.0) | 7.3 (7.2–8.5) | 4.4 (3.8–4.6) | 5.0 (4.4–5.3) | 3.9 (3.7–5.0) |
| 144 | 17.6 (16.8–18.3) | 12.4 (12.1–13.0) | 14.1 (13.2–15.0) | 13.6 (13.1–13.8) | 5.4 (5.0–5.7) | 8.9 (8.2–9.0) | 6.9 (6.3–7.1) |
| 288 | 30.9 (29.3–32.4) | 25.1 (24.7–26.5) | 24.7 (23.3–27.9) | 27.4 (25.8–28.7) | 8.2 (7.5–9.3) | 16.7 (16.0–18.2) | 12.4 (11.8–14.2) |
| 432 | 43.9 (43.1–47.0) | 38.7 (37.5–41.9) | 36.5 (35.6–41.0) | 42.6 (41.3–46.5) | 10.7 (10.0–12.4) | 26.2 (25.3–27.1) | 18.3 (17.4–21.2) |
| 576 | 55.4 (54.1–60.4) | 46.5 (45.8–48.0) | 51.9 (47.7–54.2) | 55.9 (54.1–58.8) | 14.3 (13.1–14.9) | 31.5 (30.1–32.8) | 25.3 (24.5–27.1) |
| 720 | 65.9 (63.1–66.9) | 58.3 (55.2–62.4) | 61.1 (58.8–65.8) | 69.6 (69.0–73.0) | 16.4 (14.3–16.6) | 38.1 (35.6–39.1) | 30.5 (27.6–33.8) |
| **Fixed cost (s)** | 5.5 | 1.2 | 2.0 | 0.7 | 2.6 | 1.3 | 0.8 |
| **Per test (ms)** | 86 | 81 | 83 | 96 | 19 | 53 | 42 |

### Storybook with and without the accessibility addon

Third session only. Charts: `charts/speed-a11y-without-vitest.svg` and
`charts/speed-a11y-with-vitest.svg` (the Playwright and Vitest lines there come from the
earlier, faster sessions).

| Tests | With a11y, no dev server | Without a11y, no dev server | With a11y, dev server | Without a11y, dev server |
|---|---|---|---|---|
| 12 | 9.1 (8.6–11.5) | 9.1 (7.2–10.2) | 1.7 (1.6–1.9) | 1.2 (1.2–1.4) |
| 36 | 8.9 (8.4–9.0) | 7.3 (7.2–7.7) | 4.0 (3.6–4.4) | 3.2 (2.8–3.4) |
| 72 | 14.0 (13.5–14.6) | 11.0 (10.4–11.1) | 7.1 (6.8–7.6) | 4.9 (4.8–5.3) |
| 144 | 21.6 (19.1–25.6) | 15.1 (13.6–19.2) | 12.3 (12.0–13.1) | 11.1 (9.9–12.2) |
| 288 | 37.8 (32.6–45.1) | 24.7 (23.7–29.5) | 28.2 (25.4–33.2) | 21.6 (19.4–23.2) |
| 432 | 45.4 (41.7–54.8) | 31.6 (30.3–34.3) | 43.8 (40.2–53.5) | 26.7 (24.5–27.7) |
| 576 | 59.6 (56.3–80.3) | 42.0 (37.0–45.5) | 68.8 (64.1–77.4) | 35.7 (34.0–37.8) |
| 720 | 88.0 (86.7–88.8) | 53.4 (49.2–57.2) | 72.7 (67.9–81.0) | 45.0 (38.4–49.8) |
| **Fixed cost (s)** | 6.0 | 6.3 | -0.8 | 1.3 |
| **Per test (ms)** | 104 | 63 | 107 | 61 |

Removing the addon cuts the cost per test by about 40% and leaves the fixed cost
unchanged. The series with the addon are noisy in this session (see the ranges at 288
tests and up), so the saving at a single size varies between 10% and 48%.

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
  server starts took 5 to 9 s longer than the following ones, about as long as a run
  without a server. It is the discarded warm-up here.
- **One machine, 5 runs, three sessions.** Differences of a few percent are within the
  spread shown by the bands, and differences under 20% between series of different
  sessions are within the drift of the machine. The dev server series dips at 576 tests; nothing in the setup explains it.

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
are in the tables only.

## Results

Characters printed for a suite of 720 tests:

| Share failing | Storybook | Vitest | Vitest, dot | Playwright | Playwright, dot |
|---|---:|---:|---:|---:|---:|
| 0% | 23,279 | 239 | 960 | 49,318 | 785 |
| 2% | 25,605 | 10,428 | 9,907 | 61,679 | 13,146 |
| 4% | 28,833 | 20,612 | 18,838 | 78,796 | 30,272 |
| 6% | 32,505 | 30,062 | 27,160 | 97,657 | 49,147 |
| 8% | 37,005 | 41,618 | 37,480 | 119,692 | 71,197 |
| 10% | 45,633 | 61,720 | 56,424 | 135,717 | 87,241 |
| 20% | 75,150 | 140,407 | 129,666 | 201,427 | 152,998 |
| 30% | 97,886 | 188,955 | 176,878 | 299,139 | 250,782 |
| 40% | 129,994 | 266,233 | 252,558 | 381,667 | 333,382 |

- **Two numbers explain every tool:** what it prints for a passing test and what it
  adds for a failing one. Storybook prints about 32 characters per passing story and
  about 350 more per failure. Vitest prints nothing per passing test and about 900 per
  failure. Playwright's list reporter prints about 68 per passing test and about 1,140
  per failure; its dot reporter prints one character per passing test.
- **With no failures, Vitest and the dot reporters print almost nothing.** Storybook
  lists every passing story, so its output grows with the suite.
- **Storybook prints the least once about 7% of the tests fail.** Vitest crosses it
  between 6% and 8%, Playwright's dot reporter near 4%. From 20% up, Vitest prints
  about twice as much as Storybook and Playwright about three times as much.
- **Suite size does not change the ranking.** Output grows in proportion to the suite
  at every failure rate.
- Storybook prints the same output with and without a dev server. Vitest with
  happy-dom is within 0.1% of jsdom; browser mode prints about 15% more per failure.
  Playwright end-to-end tests are within 4% of component tests.

## Limits of this comparison

- **The cost of a failure depends on the kind of failure.** A query that finds nothing
  prints the DOM in Storybook and Vitest; a wrong value prints a few lines. The mix
  here is hand-picked, and the per-failure cost varies by ±10% between failure rates
  because of it. A different mix moves the crossover.
- **Shorter is not the same as more useful.** Vitest and Playwright print the source
  lines around the failing assertion; Storybook prints the error and a stack line
  only. Characters measure reading cost, not how fast a failure gets fixed.
- **Characters, not tokens.** Token counts depend on the model and are not measured.
- **Storybook's output contains terminal color codes** in assertion messages even
  without a terminal. They are removed before counting; an agent receives them.
- **Defaults only.** Reporter options that shorten the output, other than `dot`, are
  not measured.
