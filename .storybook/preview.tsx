import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import addonThemes, { withThemeByDataAttribute } from '@storybook/addon-themes'

// The same stylesheet consumers import as `@droppy-ui/design-system/styles.css`:
// tokens, theme chrome and every component's styles.
import '../src/styles/index.css'
import './preview.css'

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  decorators: [
    // Droppy switches themes with `data-ds-theme` on the root element.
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
    // Surface tokens, so the canvas follows the selected theme.
    backgrounds: {
      options: {
        page: { name: 'surface-page', value: 'var(--ds-color-surface-page)' },
        card: { name: 'surface-card', value: 'var(--ds-color-surface-card)' },
        sunken: { name: 'surface-sunken', value: 'var(--ds-color-surface-sunken)' },
        inverse: { name: 'surface-inverse', value: 'var(--ds-color-surface-inverse)' },
      },
    },
    // Accessibility violations fail story tests instead of only warning.
    a11y: { test: 'error' },
    options: {
      storySort: {
        order: [
          'Getting started',
          'Guidelines',
          ['Choosing components', 'Design tokens', 'Accessibility', 'Brand'],
          'Components',
        ],
      },
    },
  },
  initialGlobals: { backgrounds: { value: 'page' } },
})
