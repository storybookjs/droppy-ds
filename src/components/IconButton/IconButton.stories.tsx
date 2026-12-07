import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { IconButton } from './IconButton'

const meta = preview.meta({
  component: IconButton,
  tags: ['ai-generated'],
  args: { name: 'arrow-right', 'aria-label': 'Next', onClick: fn() },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const Small = meta.story({
  args: { name: 'cross', 'aria-label': 'Dismiss', small: true },
})

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Next' })).toBeDisabled()
    await expect(args.onClick).not.toHaveBeenCalled()
  },
})

export const Anatomy = meta.story({
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description: 'The circular `<button>`: fixed size, radius, and focus ring.',
        },
        {
          id: 'icon',
          name: 'Icon',
          description: 'The glyph, sized from `small` and coloured independently of the theme.',
        },
      ],
    },
  },
})
