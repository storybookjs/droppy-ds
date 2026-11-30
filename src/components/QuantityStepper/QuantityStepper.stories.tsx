import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { QuantityStepper } from './QuantityStepper'

const meta = preview.meta({
  component: QuantityStepper,
  tags: ['ai-generated'],
  args: { onChange: fn() },
})

export const Default = meta.story({
  args: { value: 2 },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'increase quantity by one' }))
    await expect(args.onChange).toHaveBeenLastCalledWith(3)
    await userEvent.click(canvas.getByRole('button', { name: 'decrease quantity by one' }))
    await expect(args.onChange).toHaveBeenLastCalledWith(1)
  },
})

export const AtMinimum = meta.story({
  args: { value: 1 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'decrease quantity by one' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'increase quantity by one' })).toBeEnabled()
  },
})

export const AtMaximum = meta.story({
  args: { value: 10 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'increase quantity by one' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'decrease quantity by one' })).toBeEnabled()
  },
})

export const CustomRange = meta.story({
  args: { value: 0, min: 0, max: 3, 'aria-label': 'extra toppings' },
})
