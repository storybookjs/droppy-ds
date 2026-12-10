import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Button } from './Button'

const meta = preview.meta({
  component: Button,
  tags: ['ai-generated'],
  args: { onClick: fn() },
})

export const Primary = meta.story({
  args: { children: 'Order now' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Order now' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const Clear = meta.story({
  args: { children: 'Cancel', clear: true },
})

export const Large = meta.story({
  args: { children: 'Checkout', large: true },
})

export const WithIcon = meta.story({
  args: { children: 'Add to cart', icon: 'cart' },
})

// The close affordance Modal renders: icon-only, so it needs its own accessible name.
export const RoundIconOnly = meta.story({
  args: { icon: 'cross', iconSize: 16, round: true, clear: true, 'aria-label': 'close modal' },
})

export const Disabled = meta.story({
  args: { children: 'Order now', disabled: true },
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Order now' })).toBeDisabled()
    await expect(args.onClick).not.toHaveBeenCalled()
  },
})

export const TestThemeFillApplied = meta.story({
  args: { children: 'Submit' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Submit' })
    // The theme's `.Button` fills with --ds-color-action-primary, which the light
    // theme resolves to --ds-palette-neutral-950: rgb(12.549% 12.549% 12.549%).
    // Unstyled, Chromium paints its own grey button face instead.
    await expect(getComputedStyle(button).backgroundColor).toBe('rgb(32, 32, 32)')
  },
})

export const Anatomy = meta.story({
  args: { children: 'Order now', icon: 'cart' },
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description: 'The `<button>`: fill, radius, focus ring, and the disabled state.',
        },
        {
          id: 'icon',
          name: 'Icon',
          description: 'The optional leading glyph, spaced from the label with `gap`.',
        },
      ],
    },
  },
})
