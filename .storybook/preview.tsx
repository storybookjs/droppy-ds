import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';

// The same single stylesheet consumers import as `@droppy-ui/design-system/styles.css`:
// tokens, theme layer and every component's CSS.
import '../src/styles/index.css';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  globalTypes: {
    theme: {
      description: 'Droppy colour theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  // Pinned rather than left to the OS preference, so stories and their
  // computed-style assertions render the same on every machine.
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, { globals }) => {
      // The theming contract from the README: tokens switch on `data-ds-theme`
      // on the root element.
      document.documentElement.dataset.dsTheme = globals.theme === 'dark' ? 'dark' : 'light';
      return <Story />;
    },
  ],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});