import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Progress } from './Progress'

const meta = preview.meta({
  component: Progress,
  tags: ['ai-generated'],
})

/** A labelled bar with `showValue`: the percentage sits next to the label, above the track. */
export const OrderPreparationWithLabelAndValue = meta.story({
  args: { label: 'Preparing your order', value: 60, showValue: true },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Preparing your order' })
    await expect(bar).toHaveAttribute('aria-valuenow', '60')
    await expect(bar).toHaveAttribute('aria-valuetext', '60%')
  },
})

/** No `value` makes the bar indeterminate: a sweeping fill for a wait of unknown length. */
export const IndeterminateWithoutValue = meta.story({
  args: { label: 'Finding a courier' },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Finding a courier' })
    await expect(bar).not.toHaveAttribute('aria-valuenow')
    await expect(bar).toHaveAttribute('data-indeterminate')
  },
})

/** `max` and `format` change the scale and the displayed value: pounds spent towards a threshold. */
export const CurrencyFormatTowardsFreeDelivery = meta.story({
  args: {
    label: 'Spent towards free delivery',
    value: 18,
    max: 25,
    showValue: true,
    format: { style: 'currency', currency: 'GBP' },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('£18.00')).toBeVisible()
    await expect(canvas.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '£18.00')
  },
})

/** Without `showValue` only the label is rendered above the track. */
export const LabelWithoutValue = meta.story({
  args: { label: 'Uploading receipt photo', value: 35 },
})

/** With a `max` other than 100, the default value text is still a percentage of `max`. */
export const PercentageOfCustomMax = meta.story({
  args: { label: 'Order stages complete', value: 2, max: 3, showValue: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('67%')).toBeVisible()
  },
})

/** `value` equal to `max` fills the track and reads 100%. */
export const CompleteAtMax = meta.story({
  args: { label: 'Order delivered', value: 100, showValue: true },
})

/** Without a visible `label`, `aria-label` is forwarded and names the bar. */
export const AriaLabelWithoutVisibleLabel = meta.story({
  args: { 'aria-label': 'Courier distance covered', value: 80 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar')).toHaveAccessibleName('Courier distance covered')
  },
})
