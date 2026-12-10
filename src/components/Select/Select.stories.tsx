import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Select } from './Select'

const meta = preview.meta({
  component: Select,
  tags: ['ai-generated'],
  args: { onChange: fn() },
})

export const NumericOptions = meta.story({
  args: { label: 'Servings', options: [1, 2, 3, 4, 5, 6], value: 2 },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.selectOptions(canvas.getByLabelText('Servings'), '4')
    // Numeric options come back as numbers, not the DOM's string value.
    await expect(args.onChange).toHaveBeenCalledWith(4)
  },
})

export const TextOptions = meta.story({
  args: {
    label: 'Sort by',
    options: ['Recommended', 'Rating', 'Delivery time'],
    value: 'Recommended',
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.selectOptions(canvas.getByLabelText('Sort by'), 'Delivery time')
    // Non-numeric options stay strings rather than becoming NaN.
    await expect(args.onChange).toHaveBeenCalledWith('Delivery time')
  },
})

export const Disabled = meta.story({
  args: { label: 'Servings', options: [1, 2, 3, 4, 5, 6], value: 2, disabled: true },
})

export const Anatomy = meta.story({
  args: { label: 'Servings', options: [1, 2, 3, 4, 5, 6], value: 2 },
  parameters: {
    anatomy: {
      parts: [
        { id: 'root', name: 'Root', description: 'The field: label above, control below.' },
        { id: 'label', name: 'Label', description: 'Tied to the control by `for`/`id`.' },
        {
          id: 'wrapper',
          name: 'Wrapper',
          description: 'Positions the chevron over the control, which draws its own.',
        },
        { id: 'control', name: 'Control', description: 'The native `<select>`.' },
      ],
    },
  },
})
