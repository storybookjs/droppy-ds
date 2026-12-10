import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Spinner } from './Spinner'

const meta = preview.meta({
  component: Spinner,
  tags: ['ai-generated'],
})

// The root fades in over its first second, so visibility is not asserted here.
export const Default = meta.story({
  play: async ({ canvas }) => {
    // The graphic is decorative; `role="status"` plus the label carries the busy state.
    await expect(canvas.getByRole('status', { name: 'Loading' })).toBeInTheDocument()
  },
})

export const CustomLabel = meta.story({
  args: { label: 'Finding restaurants near you' },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('status', { name: 'Finding restaurants near you' })
    ).toBeInTheDocument()
  },
})

export const Anatomy = meta.story({
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description: 'The `role="status"` wrapper carrying the accessible name.',
        },
        {
          id: 'graphic',
          name: 'Graphic',
          description: 'The `aria-hidden` `<svg>`; nothing inside it is announced.',
        },
        {
          id: 'dot',
          name: 'Dot',
          description: 'Three circles on the same keyframes, staggered by `animation-delay`.',
        },
        { id: 'arc', name: 'Arc', description: 'The two sweeping wedges behind the dots.' },
      ],
    },
  },
})
