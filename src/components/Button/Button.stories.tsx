import { useState } from 'react'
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

export const Loading = meta.story({
  args: { children: 'Placing order', loading: true },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Placing order' })
    await expect(button).toHaveAttribute('aria-busy', 'true')
    // A loading button stays focusable, so it is `aria-disabled` rather than
    // natively disabled: a click reaches it and must do nothing.
    await expect(button).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(button)
    await expect(args.onClick).not.toHaveBeenCalled()
  },
})

// The spinner replaces the icon, so the button keeps its width while loading.
export const LoadingWithIcon = meta.story({
  args: { children: 'Adding to cart', icon: 'cart', loading: true },
})

// The whole round trip: idle, loading while the order is sent, then confirmed.
// The play function decides when the order resolves, so each state holds still
// when you step through the Interactions panel.
let confirmOrder = () => {}

export const LoadingWhileSubmitting = meta.story({
  args: {
    onClick: fn(
      () =>
        new Promise<void>((resolve) => {
          confirmOrder = resolve
        })
    ),
  },
  render: (args) => {
    const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle')
    return (
      <Button
        {...args}
        loading={status === 'loading'}
        onClick={async () => {
          setStatus('loading')
          await args.onClick?.()
          setStatus('done')
        }}
      >
        {status === 'done' ? 'Order placed' : 'Place order'}
      </Button>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Place order' }))
    await expect(canvas.getByRole('button', { name: 'Place order' })).toHaveAttribute(
      'aria-busy',
      'true'
    )
    confirmOrder()
    const done = await canvas.findByRole('button', { name: 'Order placed' })
    await expect(done).not.toHaveAttribute('aria-busy')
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
