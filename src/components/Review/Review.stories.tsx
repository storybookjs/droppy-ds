import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Review } from './Review'

const meta = preview.meta({
  component: Review,
  tags: ['ai-generated'],
})

export const VeryGood = meta.story({
  args: { rating: 4.5 },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('★ 4.5 Very good')).toBeVisible()
  },
})

export const Excellent = meta.story({
  args: { rating: 5 },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('★ 5.0 Excellent')).toBeVisible()
  },
})

export const Adequate = meta.story({
  args: { rating: 3.2 },
})

export const VeryPoor = meta.story({
  args: { rating: 1.5 },
})

export const NoReviews = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No reviews yet')).toBeVisible()
  },
})

export const CustomColor = meta.story({
  args: { rating: 4.5, color: 'var(--ds-color-text-primary)' },
})

export const Anatomy = meta.story({
  args: { rating: 4.5 },
  parameters: {
    anatomy: {
      parts: [
        { id: 'root', name: 'Root', description: 'The wrapper the caller positions.' },
        {
          id: 'text',
          name: 'Text',
          description: 'The score line — star, number, and band label as one string.',
        },
      ],
    },
  },
})
