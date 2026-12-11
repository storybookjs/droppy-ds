import { defineMain } from '@storybook/react-vite/node';
import { selectedFiles } from '../bench/select.mjs';

// Benchmark: only the generated story copies that make up BENCH_N tests.
const benchStories = selectedFiles('sb', '.stories.tsx').map((file) => `../src/bench/${file}`);

export default defineMain({
  "stories": benchStories,
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-themes",
    "@component-anatomy/storybook"
  ],
  "framework": "@storybook/react-vite"
});