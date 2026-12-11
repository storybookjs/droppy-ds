import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { Card } from '../Card'
import { Heading } from '../Heading'
import { TopBanner } from '../TopBanner'
import { Container } from './Container'

const meta = preview.meta({
  component: Container,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
})

/** The content of a page, centred and capped at 1600px with side padding at every width. */
export const BoundedPageContent = meta.story({
  args: {
    children: (
      <>
        <Heading level={1}>Restaurants near you</Heading>
        <Body>24 restaurants deliver to Keizersgracht 12 right now.</Body>
        <Card padded>
          <Heading level={2} size={4}>
            Burger Kingdom
          </Heading>
          <Body size="S">Burgers, fries and shakes. Delivery in 25 to 35 min.</Body>
        </Card>
      </>
    ),
  },
})

/** Full-bleed pieces such as a banner stay outside; the Container wraps only the content below. */
export const BelowFullBleedBanner = meta.story({
  render: (args) => (
    <>
      <TopBanner title="Sakura Sushi Bar" />
      <Container {...args}>
        <Heading level={2}>Menu</Heading>
        <Body>Salmon nigiri, spicy tuna rolls and miso ramen, made to order.</Body>
      </Container>
    </>
  ),
})

/**
 * `desktopOnly` adds no width cap or padding below 1024px, so content with its
 * own edge-to-edge mobile layout is only bounded on desktop.
 */
export const DesktopOnlyBound = meta.story({
  args: { desktopOnly: true },
  render: (args) => (
    <Container {...args}>
      <Card padded>
        <Heading level={2} size={4}>
          Your order from Nonna Rosa
        </Heading>
        <Body size="S">2 x Margherita, 1 x Tiramisu. Arriving in about 20 minutes.</Body>
      </Card>
    </Container>
  ),
})

/** A coloured band: the surface goes on a wrapper, the Container bounds its content. */
export const InsideFullWidthSurfaceBand = meta.story({
  render: (args) => (
    <section
      aria-label="Delivery promise"
      style={{
        backgroundColor: 'var(--ds-color-surface-sunken)',
        padding: 'var(--ds-space-md) 0',
      }}
    >
      <Container {...args}>
        <Heading level={2}>Hot food, at your door in 30 minutes</Heading>
        <Body>Track your courier live from the restaurant to your address.</Body>
      </Container>
    </section>
  ),
})

/**
 * Regression test, hidden from agents: `desktopOnly` only applies the 1600px
 * cap once the viewport reaches the 1024px breakpoint.
 */
export const TestDesktopOnlyCapFollowsBreakpoint = meta.story({
  tags: ['!manifest'],
  args: { desktopOnly: true, 'aria-label': 'Order', role: 'region', children: 'Order summary' },
  play: async ({ canvas }) => {
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches
    await expect(getComputedStyle(canvas.getByRole('region', { name: 'Order' })).maxWidth).toBe(
      isDesktop ? '1600px' : 'none'
    )
  },
})
