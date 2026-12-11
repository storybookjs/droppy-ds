import { useState } from 'react'
import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { NumberField } from './NumberField'

const meta = preview.meta({
  component: NumberField,
  tags: ['ai-generated'],
})

/** Uncontrolled with `defaultValue`, `min`, `max` and a form `name`: a party size, typed or stepped. */
export const GuestCountWithMinAndMax = meta.story({
  args: { label: 'Guests', name: 'guests', defaultValue: 2, min: 1, max: 20 },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Guests' })
    await userEvent.click(canvas.getByRole('button', { name: 'Increase' }))
    await expect(input).toHaveValue('3')
    await userEvent.clear(input)
    await userEvent.type(input, '12')
    await userEvent.tab()
    await expect(input).toHaveValue('12')
    // `name` goes on a hidden input that carries the numeric value into form submissions.
    await expect(canvasElement.querySelector('input[name="guests"]')).toHaveValue(12)
  },
})

/** Controlled: `value` comes from state and `onValueChange` receives a number, or `null` when emptied. */
export const ControlledValue = meta.story({
  args: { label: 'Tip', min: 0, max: 50, onValueChange: fn() },
  render: function Render(args) {
    const [tip, setTip] = useState<number | null>(3)
    return (
      <div>
        <NumberField
          {...args}
          value={tip}
          onValueChange={(next, details) => {
            setTip(next)
            args.onValueChange?.(next, details)
          }}
        />
        <Body size="S">Total with tip: £{(24.5 + (tip ?? 0)).toFixed(2)}</Body>
      </div>
    )
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Increase' }))
    await expect(canvas.getByRole('textbox', { name: 'Tip' })).toHaveValue('4')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(4, expect.anything())
    await expect(canvas.getByText('Total with tip: £28.50')).toBeVisible()
  },
})

/** A typed value beyond `max` is reported clamped and snaps to the bound when the field loses focus. */
export const TypedValueClampedToMax = meta.story({
  args: { label: 'Guests', defaultValue: 4, min: 1, max: 12, onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Guests' })
    await userEvent.clear(input)
    await userEvent.type(input, '40')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(12, expect.anything())
    await userEvent.tab()
    await expect(input).toHaveValue('12')
  },
})

/** `format` takes `Intl.NumberFormat` options and `step` sets the increment: a tip in 50p steps. */
export const CurrencyFormatWithHalfSteps = meta.story({
  args: {
    label: 'Tip for the courier',
    defaultValue: 2.5,
    min: 0,
    step: 0.5,
    format: { style: 'currency', currency: 'GBP' },
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Tip for the courier' })
    await expect(input).toHaveValue('£2.50')
    await userEvent.click(canvas.getByRole('button', { name: 'Increase' }))
    await expect(input).toHaveValue('£3.00')
  },
})

/** With focus in the input, the up and down arrow keys step the value. */
export const ArrowKeysStepValue = meta.story({
  args: { label: 'Guests', defaultValue: 6, min: 1, max: 20 },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Guests' })
    await userEvent.click(input)
    await userEvent.keyboard('{ArrowUp}{ArrowUp}{ArrowDown}')
    await expect(input).toHaveValue('7')
  },
})

/** With no `value` or `defaultValue` the input starts empty. */
export const EmptyWithoutDefaultValue = meta.story({
  args: { label: 'Tip (optional)', min: 0 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Tip (optional)' })).toHaveValue('')
  },
})

/** `disabled` blocks the input and both buttons. */
export const Disabled = meta.story({
  args: { label: 'Guests', defaultValue: 2, disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Guests' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Increase' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Decrease' })).toBeDisabled()
  },
})
