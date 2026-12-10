import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Progress } from './Progress'

const meta = preview.meta({
  component: Progress,
  tags: ['ai-generated'],
  args: { label: 'Preparing your order', value: 40 },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Preparing your order' })
    await expect(bar).toHaveAttribute('aria-valuenow', '40')
    await expect(bar).toHaveAttribute('aria-valuemax', '100')
  },
})

export const WithValue = meta.story({
  args: { showValue: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('40%')).toBeVisible()
  },
})

export const CustomMax = meta.story({
  args: { label: 'Checkout', value: 2, max: 4, showValue: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar')).toHaveAttribute('aria-valuemax', '4')
    await expect(canvas.getByText('50%')).toBeVisible()
  },
})

export const Complete = meta.story({
  args: { label: 'Order delivered', value: 100, showValue: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar')).toHaveAttribute('data-complete')
  },
})

// For a wait whose length isn't known: no value, so the track animates instead.
export const Indeterminate = meta.story({
  args: { label: 'Finding a courier', value: null },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar')
    await expect(bar).toHaveAttribute('data-indeterminate')
    await expect(bar).not.toHaveAttribute('aria-valuenow')
  },
})

export const WithoutLabel = meta.story({
  args: { label: undefined, 'aria-label': 'Upload progress' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar', { name: 'Upload progress' })).toBeVisible()
  },
})

export const Anatomy = meta.story({
  args: { showValue: true },
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description: 'Owns the range and the `[data-indeterminate]` / `[data-complete]` states.',
        },
        { id: 'label', name: 'Label', description: 'The caption; also the accessible name.' },
        {
          id: 'value',
          name: 'Value',
          description: 'The formatted value, when `showValue` is set.',
        },
        { id: 'track', name: 'Track', description: 'The groove the indicator moves inside.' },
        { id: 'indicator', name: 'Indicator', description: 'The fill, sized from the value.' },
      ],
    },
  },
})
