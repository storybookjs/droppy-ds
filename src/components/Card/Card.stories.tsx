import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Heading } from '../Heading'
import { Review } from '../Review'
import { Card } from './Card'

const restaurantTile = (
  <>
    <Heading level={3}>Burger Palace</Heading>
    <Body size="S">Smash burgers, loaded fries and thick milkshakes.</Body>
    <Review rating={4.5} />
  </>
)

const meta = preview.meta({
  component: Card,
  tags: ['ai-generated'],
  args: { children: restaurantTile },
})

export const Default = meta.story({})

export const Padded = meta.story({
  args: { padded: true },
})

export const Interactive = meta.story({
  args: { interactive: true, padded: true },
  play: async ({ canvas }) => {
    // The shell only signals clickability; the caller wires the behaviour.
    const card = canvas.getByRole('heading', { name: 'Burger Palace' }).parentElement
    await expect(card).toHaveClass('droppy-Card--interactive')
  },
})

export const Anatomy = meta.story({
  args: { padded: true },
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description: 'The surface: background, radius, and the clipping that keeps images in.',
        },
      ],
    },
  },
})
