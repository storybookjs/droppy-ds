import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { ProgressBar } from './ProgressBar'

const meta = preview.meta({
  component: ProgressBar,
  tags: ['ai-generated'],
  args: { label: 'Checkout progress', value: 2, max: 4 },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Checkout progress' })
    await expect(bar).toHaveAttribute('aria-valuenow', '2')
    await expect(bar).toHaveAttribute('aria-valuemin', '0')
    await expect(bar).toHaveAttribute('aria-valuemax', '4')
  },
})

export const Empty = meta.story({
  args: { value: 0 },
})

export const Complete = meta.story({
  args: { value: 4 },
})

export const Percentage = meta.story({
  args: { label: 'Upload', value: 65, max: 100 },
})

// Values outside the range never reach the DOM.
export const ClampedAboveMax = meta.story({
  args: { value: 9 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '4')
  },
})

export const Anatomy = meta.story({
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description:
            'The track: `role="progressbar"` with `aria-valuenow`/`-min`/`-max` and the name.',
        },
        {
          id: 'fill',
          name: 'Fill',
          description: 'The width-driven bar. Purely visual — it carries no ARIA of its own.',
        },
      ],
    },
  },
})
