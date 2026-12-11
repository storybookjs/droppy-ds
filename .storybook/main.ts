import { defineMain } from '@storybook/react-vite/node';
import { selectedFiles } from '../bench/select.mjs';

// Benchmark: only the generated story copies that make up BENCH_N tests.
const benchStories = selectedFiles('sb', '.stories.tsx').map((file) => `../src/bench/${file}`);

// Benchmark: STORYBOOK_BENCH_A11Y=off removes the accessibility addon, here and in preview.tsx.
const a11y = process.env.STORYBOOK_BENCH_A11Y === 'off' ? [] : ["@storybook/addon-a11y"];

export default defineMain({
  "stories": benchStories,
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    ...a11y,
    "@storybook/addon-docs",
    "@storybook/addon-themes",
    "@component-anatomy/storybook"
  ],
  "framework": "@storybook/react-vite"
});