import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Heading } from './Heading'

const meta = preview.meta({
  component: Heading,
  tags: ['ai-generated'],
  args: { children: 'Burger Palace' },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Burger Palace' })).toBeVisible()
  },
})

export const Level2 = meta.story({
  args: { level: 2 },
})

export const Level3 = meta.story({
  args: { level: 3 },
})

export const Level4 = meta.story({
  args: { level: 4 },
})

export const Level5 = meta.story({
  args: { level: 5 },
})

// The tag follows the outline while the size follows the layout.
export const SizeIndependentOfLevel = meta.story({
  args: { level: 2, size: 4 },
  play: async ({ canvas }) => {
    const heading = canvas.getByRole('heading', { level: 2, name: 'Burger Palace' })
    await expect(heading).toHaveClass('droppy-Heading--4')
  },
})

export const Anatomy = meta.story({
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description: 'The rendered `<h1>`–`<h5>`, picked by `level` and sized by `size`.',
        },
      ],
    },
  },
})
