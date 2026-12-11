import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Button } from './Button'

const meta = preview.meta({
  component: Button,
  tags: ['ai-generated'],
})

/** The filled default: the one main action of a view. */
export const PrimaryAction = meta.story({
  args: { children: 'Place order', onClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Place order' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

/** `clear` drops the fill for an action that sits next to a primary one. */
export const ClearSecondaryAction = meta.story({
  args: { clear: true, children: 'Keep browsing' },
})

/** A decision pair: the outcome that moves forward is filled, the way out is clear. */
export const ConfirmAndCancelPair = meta.story({
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem' }}>
      <Button {...args} clear>
        Keep item
      </Button>
      <Button {...args}>Remove from cart</Button>
    </div>
  ),
})

/** `large` adds vertical padding for the main call to action of a page. */
export const LargeCallToAction = meta.story({
  args: { large: true, children: 'Go to checkout' },
})

/** An icon before the label. The icon is decorative; the label names the action. */
export const WithLeadingIcon = meta.story({
  args: { icon: 'cart', children: 'View cart' },
})

/**
 * Icon-only buttons are `round`, and need an `aria-label` because there is no
 * visible text to name them.
 */
export const RoundIconOnly = meta.story({
  args: { clear: true, round: true, icon: 'cross', iconSize: 16, 'aria-label': 'Close' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Close' })).toBeVisible()
  },
})

/** A disabled button is dimmed, exposes `disabled`, and never calls `onClick`. */
export const Disabled = meta.story({
  args: { disabled: true, children: 'Place order', onClick: fn() },
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Place order' })).toBeDisabled()
    await expect(args.onClick).not.toHaveBeenCalled()
  },
})

/** `type="submit"` is forwarded, so a Button can submit the form it sits in. */
export const SubmitsEnclosingForm = meta.story({
  args: { type: 'submit', children: 'Save address' },
  render: (args) => (
    <form
      aria-label="Delivery address"
      onSubmit={(event) => {
        event.preventDefault()
        event.currentTarget.dataset.submitted = 'true'
      }}
    >
      <Button {...args} />
    </form>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save address' }))
    await expect(canvas.getByRole('form', { name: 'Delivery address' })).toHaveAttribute(
      'data-submitted',
      'true'
    )
  },
})

/**
 * Regression test, hidden from agents: proves the preview loaded the Droppy
 * stylesheet by reading the primary fill (`--ds-color-action-primary`) in the
 * light theme.
 */
export const TestThemeFillApplied = meta.story({
  tags: ['!manifest'],
  globals: { theme: 'light' },
  args: { children: 'Place order' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Place order' })
    await expect(getComputedStyle(button).backgroundColor).toBe('rgb(32, 32, 32)')
  },
})
