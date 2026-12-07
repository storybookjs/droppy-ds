import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Input } from './Input'

const meta = preview.meta({
  component: Input,
  tags: ['ai-generated'],
})

export const Default = meta.story({
  args: { label: 'Email', type: 'email', placeholder: 'you@example.com' },
  play: async ({ canvas, userEvent }) => {
    // The visible label is the input's accessible name, wired by Base UI's Field.
    const input = canvas.getByLabelText('Email')
    await userEvent.type(input, 'jane@example.com')
    await expect(input).toHaveValue('jane@example.com')
  },
})

export const WithError = meta.story({
  args: {
    label: 'Email',
    type: 'email',
    defaultValue: 'jane@',
    error: 'Enter a valid email address',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Email')).toHaveAccessibleDescription(
      'Enter a valid email address'
    )
  },
})

export const Disabled = meta.story({
  args: { label: 'Delivery address', defaultValue: '12 Market Street', disabled: true },
})

export const Anatomy = meta.story({
  args: { label: 'Full name', defaultValue: 'Jane', error: 'Enter your full name' },
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description: 'Base UI’s `Field.Root`, which wires label, control, and error together.',
        },
        { id: 'label', name: 'Label', description: 'The `<label>`; absent when `label` is empty.' },
        { id: 'control', name: 'Control', description: 'The `<input>` itself.' },
        {
          id: 'error',
          name: 'Error',
          description: 'Always mounted — it holds a non-breaking space when there is no message.',
        },
      ],
    },
  },
})
