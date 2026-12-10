import { expect, waitFor } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Card } from '../Card'
import { Heading } from '../Heading'
import { Carousel } from './Carousel'

const restaurants = [
  'Burger Palace',
  'Pizza Corner',
  'Sushi Garden',
  'Taco Loco',
  'Green Bowl',
  'Noodle House',
  'Sweet Treats',
  'Curry Club',
]

const tiles = restaurants.map((name) => (
  <Card key={name} padded style={{ height: '8rem', display: 'flex', alignItems: 'center' }}>
    <div>
      <Heading level={3} size={5}>
        {name}
      </Heading>
      <Body size="S">20–30 min</Body>
    </div>
  </Card>
))

const meta = preview.meta({
  component: Carousel,
  tags: ['ai-generated'],
  args: { children: tiles, itemsPerView: { mobile: 1, tablet: 2, desktop: 4 } },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    // At the start only the forward arrow exists; it appears once Embla has measured.
    const next = await canvas.findByRole('button', { name: 'Next' })
    await expect(canvas.queryByRole('button', { name: 'Previous' })).not.toBeInTheDocument()
    await userEvent.click(next)
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Previous' })).toBeVisible())
  },
})

export const ScrollByPage = meta.story({
  args: { slidesToScroll: { desktop: 4, tablet: 2 } },
})

// Everything fits, so there is nowhere to scroll and no arrow renders.
export const FewerItemsThanView = meta.story({
  args: { children: tiles.slice(0, 3) },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Sushi Garden' })).toBeVisible()
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument()
  },
})

export const Anatomy = meta.story({
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description: 'Carries the per-breakpoint item counts as CSS custom properties.',
        },
        { id: 'viewport', name: 'Viewport', description: 'The clipped window Embla drives.' },
        { id: 'container', name: 'Container', description: 'The track that slides horizontally.' },
        {
          id: 'slide',
          name: 'Slide',
          description: 'One wrapper per child; dims when not almost fully in view.',
        },
        {
          id: 'nav',
          name: 'Nav',
          description: 'Previous/next arrows. Only mounted when that direction can scroll.',
        },
      ],
    },
  },
})
