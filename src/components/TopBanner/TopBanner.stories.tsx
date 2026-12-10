import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { TopBanner } from './TopBanner'

// A gradient stands in for a hero photo, so the story needs no binary asset.
const photoDataUri = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="240">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#4cc8c0"/><stop offset="1" stop-color="#22aca7"/>' +
    '</linearGradient></defs>' +
    '<rect width="800" height="240" fill="url(#g)"/></svg>'
)}`

const meta = preview.meta({
  component: TopBanner,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  args: { title: 'Burger Palace' },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Burger Palace' })).toBeVisible()
  },
})

export const WithPhoto = meta.story({
  args: { photoUrl: photoDataUri },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Burger Palace' })).toHaveClass(
      'droppy-TopBanner__heading--onPhoto'
    )
  },
})

// When the page's `h1` lives elsewhere, the banner title steps down the outline.
export const DeeperLevel = meta.story({
  args: { level: 2 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 2, name: 'Burger Palace' })).toBeVisible()
  },
})

export const WithoutTitle = meta.story({
  args: { title: undefined, photoUrl: photoDataUri },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('heading')).not.toBeInTheDocument()
  },
})

export const Anatomy = meta.story({
  args: { photoUrl: photoDataUri },
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description: 'The band, carrying the background image when `photoUrl` is set.',
        },
        {
          id: 'title',
          name: 'Title',
          description:
            'The heading (`h1` by default), switched to its on-photo treatment when there is a photo.',
        },
      ],
    },
  },
})
