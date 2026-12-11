import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonThemes, { withThemeByDataAttribute } from '@storybook/addon-themes';

// The stylesheet consumers import once in their app entry: design tokens, theme
// chrome and every component's styles. Components never import CSS themselves.
import '../src/styles/index.css'
import * as componentAnatomyStorybook from '@component-anatomy/storybook/preview';

export default definePreview({
  // Benchmark: STORYBOOK_BENCH_A11Y=off removes the accessibility addon, here and in main.ts.
  addons: [...(import.meta.env.STORYBOOK_BENCH_A11Y === 'off' ? [] : [addonA11y()]), addonDocs(), addonThemes(), componentAnatomyStorybook],
  decorators: [
    // The tokens switch on `data-ds-theme` on the root element. Left unset they
    // follow the OS preference, so the attribute is always set explicitly here.
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-ds-theme',
    }),
  ],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    // Surface tokens rather than fixed colors, so the canvas follows the
    // selected theme.
    backgrounds: {
      options: {
        page: { name: 'ds-color-surface-page', value: 'var(--ds-color-surface-page)' },
        card: { name: 'ds-color-surface-card', value: 'var(--ds-color-surface-card)' },
        sunken: { name: 'ds-color-surface-sunken', value: 'var(--ds-color-surface-sunken)' },
      },
    },
  },
  initialGlobals: { backgrounds: { value: 'page' } },
});