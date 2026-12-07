import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Badge } from './Badge'

const meta = preview.meta({
  component: Badge,
  tags: ['ai-generated'],
})

export const Neutral = meta.story({
  args: { text: 'vegan' },
  play: async ({ canvas }) => {
    // The casing is applied in CSS, so the DOM keeps the text as passed.
    await expect(canvas.getByText('vegan')).toBeVisible()
  },
})

export const Positive = meta.story({
  args: { text: 'new', variant: 'positive' },
})

export const Anatomy = meta.story({
  args: { text: 'vegan' },
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description: 'The `<span>` carrying the pill background, radius, and capitalization.',
        },
      ],
    },
  },
})
