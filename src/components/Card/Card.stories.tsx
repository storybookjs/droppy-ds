import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Badge } from '../Badge'
import { Body } from '../Body'
import { Button } from '../Button'
import { Heading } from '../Heading'
import { Link } from '../Link'
import { Review } from '../Review'

import { Card } from './Card'

/** Inline stand-in for a restaurant photo, so the stories never hit the network. */
const coverPhoto =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 200'%3E%3Crect width='400' height='200' fill='%23b5651d'/%3E%3Ccircle cx='200' cy='100' r='72' fill='%23f3d9a4'/%3E%3Ccircle cx='200' cy='100' r='44' fill='%23d9482b'/%3E%3C/svg%3E"

const meta = preview.meta({
  component: Card,
  tags: ['ai-generated'],
})

/** A restaurant tile: unpadded, so the cover photo runs edge to edge and is clipped to the radius. */
export const RestaurantTileWithCoverPhoto = meta.story({
  render: (args) => (
    <Card {...args} style={{ width: 320, maxWidth: '100%' }}>
      <img src={coverPhoto} alt="" style={{ display: 'block', width: '100%' }} />
      <div style={{ padding: '1rem 1.5rem 1.5rem' }}>
        <Heading level={3} size={5}>
          Burger Kingdom
        </Heading>
        <Review rating={4.8} />
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
          <Badge text="burgers" />
          <Badge text="comfort food" />
        </div>
      </div>
    </Card>
  ),
})

/** `padded` adds the card padding for text-only content such as an order summary. */
export const PaddedOrderSummary = meta.story({
  args: { padded: true },
  render: (args) => (
    <Card {...args} style={{ width: 320, maxWidth: '100%' }}>
      <Heading level={2} size={4}>
        Order summary
      </Heading>
      <Body size="S">2 × Classic cheeseburger: €21.00</Body>
      <Body size="S">Delivery fee: €2.50</Body>
      <Body fontWeight="bold">Total: €23.50</Body>
    </Card>
  ),
})

/**
 * `interactive` only adds the pointer cursor and hover dim: wire `onClick`
 * yourself and keep a real link inside so keyboard users can reach the page.
 */
export const InteractiveTileWithOnClick = meta.story({
  args: { interactive: true, padded: true, onClick: fn() },
  render: (args) => (
    <Card {...args} style={{ width: 320, maxWidth: '100%' }}>
      <Heading level={3} size={5}>
        <Link href="#sushi-go-round">Sushi Go Round</Link>
      </Heading>
      <Review rating={4.7} />
      <Body size="S">Japanese, sushi. Delivery in 30 to 40 minutes.</Body>
    </Card>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Japanese, sushi. Delivery in 30 to 40 minutes.'))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

/** An empty state inside a padded card: a short message and one action. */
export const PaddedEmptyCartMessage = meta.story({
  args: { padded: true },
  render: (args) => (
    <Card {...args} style={{ width: 320, maxWidth: '100%' }}>
      <Heading level={2} size={4}>
        Your cart is empty
      </Heading>
      <Body size="S">Add dishes from a restaurant to start an order.</Body>
      <Button>Browse restaurants</Button>
    </Card>
  ),
})

/** Div attributes are forwarded: `role` and `aria-label` name the card as a group. */
export const NamedGroupViaAriaLabel = meta.story({
  args: { padded: true, role: 'group', 'aria-label': 'Delivery address' },
  render: (args) => (
    <Card {...args} style={{ width: 320, maxWidth: '100%' }}>
      <Body fontWeight="bold">Home</Body>
      <Body size="S">Prinsengracht 263, 1016 GV Amsterdam</Body>
    </Card>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('group', { name: 'Delivery address' })).toBeVisible()
  },
})

/** In the dark theme the surface switches to the dark card token; content colours follow. */
export const SurfaceInDarkTheme = meta.story({
  globals: { theme: 'dark' },
  args: { padded: true },
  render: (args) => (
    <Card {...args} style={{ width: 320, maxWidth: '100%' }}>
      <Heading level={3} size={5}>
        Green Bowl
      </Heading>
      <Review rating={4.2} />
      <Body size="S">Salads and grain bowls. Delivery in 20 to 30 minutes.</Body>
    </Card>
  ),
})
