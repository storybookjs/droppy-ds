import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { ErrorBlock } from './ErrorBlock'

const plateIllustration = (
  <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
    <circle cx="60" cy="60" r="56" fill="var(--ds-color-surface-sunken)" />
    <circle cx="60" cy="60" r="34" fill="var(--ds-color-surface-card)" />
    <circle cx="60" cy="60" r="14" fill="var(--ds-color-action-primary)" />
  </svg>
)

const meta = preview.meta({
  component: ErrorBlock,
  tags: ['ai-generated'],
  args: {
    title: 'This is not the food you’re looking for.',
    body: 'There are no restaurants in this category yet. Try to come back later?',
    buttonText: 'See all restaurants',
    onButtonClick: fn(),
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { level: 2 })).toHaveTextContent(
      'This is not the food you’re looking for.'
    )
    await userEvent.click(canvas.getByRole('button', { name: 'See all restaurants' }))
    await expect(args.onButtonClick).toHaveBeenCalledOnce()
  },
})

export const WithIllustration = meta.story({
  args: { illustration: plateIllustration },
})

export const NotFound = meta.story({
  args: {
    title: 'Page not found',
    body: 'The page you asked for has moved or never existed.',
    buttonText: 'Back to home',
  },
})

export const Anatomy = meta.story({
  args: { illustration: plateIllustration },
  parameters: {
    anatomy: {
      parts: [
        { id: 'root', name: 'Root', description: 'The centred column holding the whole message.' },
        { id: 'title', name: 'Title', description: 'The `h2`, first in the DOM.' },
        {
          id: 'illustration',
          name: 'Illustration',
          description: 'The optional slot; absent, nothing is rendered in its place.',
        },
        { id: 'body', name: 'Body', description: 'The explanation copy.' },
        { id: 'action', name: 'Action', description: 'The single recovery Button.' },
      ],
    },
  },
})
