import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { NumberField } from './NumberField'

const meta = preview.meta({
  component: NumberField,
  tags: ['ai-generated'],
  args: { label: 'Quantity', defaultValue: 2, min: 1, max: 10, onValueChange: fn() },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    // The visible label is the input's accessible name, wired by Base UI's Field.
    const input = canvas.getByLabelText('Quantity')
    await expect(input).toHaveValue('2')
    await userEvent.click(canvas.getByRole('button', { name: 'Increase' }))
    await expect(input).toHaveValue('3')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(3, expect.anything())
    await userEvent.click(canvas.getByRole('button', { name: 'Decrease' }))
    await expect(input).toHaveValue('2')
  },
})

export const TypedValue = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Quantity')
    await userEvent.clear(input)
    await userEvent.type(input, '7')
    await userEvent.tab()
    await expect(input).toHaveValue('7')
  },
})

export const AtMinimum = meta.story({
  args: { defaultValue: 1 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Decrease' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Increase' })).toBeEnabled()
  },
})

export const AtMaximum = meta.story({
  args: { defaultValue: 10 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Increase' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Decrease' })).toBeEnabled()
  },
})

export const CustomStep = meta.story({
  args: { label: 'Tip', defaultValue: 0, min: 0, max: 20, step: 5 },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Increase' }))
    await expect(canvas.getByLabelText('Tip')).toHaveValue('5')
  },
})

export const Currency = meta.story({
  args: {
    label: 'Tip amount',
    defaultValue: 2.5,
    min: 0,
    max: 20,
    step: 0.5,
    format: { style: 'currency', currency: 'EUR' },
  },
})

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Quantity')).toBeDisabled()
  },
})

export const Anatomy = meta.story({
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'field',
          name: 'Field',
          description: 'Base UI’s `Field.Root`, which associates the label with the input.',
        },
        {
          id: 'root',
          name: 'Root',
          description: 'Owns the value, the bounds, and the formatting.',
        },
        {
          id: 'scrub',
          name: 'Scrub area',
          description: 'Wraps the label; dragging it steps the value.',
        },
        { id: 'label', name: 'Label', description: 'The visible label and accessible name.' },
        { id: 'group', name: 'Group', description: 'Holds the two buttons and the input.' },
        { id: 'decrement', name: 'Decrement', description: 'The minus; disabled at `min`.' },
        { id: 'input', name: 'Input', description: 'The typeable control.' },
        { id: 'increment', name: 'Increment', description: 'The plus; disabled at `max`.' },
      ],
    },
  },
})
