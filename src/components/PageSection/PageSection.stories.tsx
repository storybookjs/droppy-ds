import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { Card } from '../Card'
import { Heading } from '../Heading'
import { Review } from '../Review'
import { Skeleton } from '../Skeleton'
import { PageSection } from './PageSection'

const meta = preview.meta({
  component: PageSection,
  tags: ['ai-generated'],
})

/** A home page section: a title, a "view all" action in the title row, and a grid of restaurants. */
export const WithViewAllAction = meta.story({
  args: {
    title: 'Our favourite picks',
    topButtonLabel: 'View all restaurants',
    onTopButtonClick: fn(),
    children: (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))',
          gap: 'var(--ds-space-sm)',
        }}
      >
        <Card padded>
          <Heading level={3} size={4}>
            Burger Kingdom
          </Heading>
          <Body size="S">Burgers, fries and shakes</Body>
          <Review rating={4.6} />
        </Card>
        <Card padded>
          <Heading level={3} size={4}>
            Sakura Sushi Bar
          </Heading>
          <Body size="S">Sushi, ramen and poke bowls</Body>
          <Review rating={4.8} />
        </Card>
        <Card padded>
          <Heading level={3} size={4}>
            Nonna Rosa
          </Heading>
          <Body size="S">Wood-fired pizza and fresh pasta</Body>
          <Review rating={4.3} />
        </Card>
      </div>
    ),
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'View all restaurants' }))
    await expect(args.onTopButtonClick).toHaveBeenCalledOnce()
  },
})

/** Without `topButtonLabel` the title row holds only the `h2`; no button is rendered. */
export const TitleWithoutTopAction = meta.story({
  args: {
    title: 'How Mealdrop works',
    children: (
      <Body>
        Pick a restaurant, build your order, and follow the courier live until the food is at your
        door.
      </Body>
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument()
  },
})

/**
 * Sections stack as siblings, each with its own `h2`. On desktop they carry no
 * vertical padding, so the parent sets the gap between them.
 */
export const StackedSectionsWithParentGap = meta.story({
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ds-space-md)' }}>
      <PageSection title="Order again" topButtonLabel="View past orders">
        <Card padded>
          <Heading level={3} size={4}>
            Nonna Rosa
          </Heading>
          <Body size="S">2 x Margherita, 1 x Tiramisu</Body>
        </Card>
      </PageSection>
      <PageSection title="New on Mealdrop">
        <Card padded>
          <Heading level={3} size={4}>
            Green Bowl
          </Heading>
          <Body size="S">Salads, grain bowls and cold-pressed juice</Body>
        </Card>
      </PageSection>
    </div>
  ),
})

/** While content loads, the title stays real and `Skeleton`s stand in for the cards. */
export const LoadingWithSkeletonCards = meta.story({
  args: {
    title: 'Our favourite picks',
    children: (
      <div
        aria-busy="true"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))',
          gap: 'var(--ds-space-sm)',
        }}
      >
        <Card padded>
          <Skeleton width="60%" height={24} />
          <Skeleton />
        </Card>
        <Card padded>
          <Skeleton width="60%" height={24} />
          <Skeleton />
        </Card>
        <Card padded>
          <Skeleton width="60%" height={24} />
          <Skeleton />
        </Card>
      </div>
    ),
  },
})

/** An empty section keeps its title and says in plain text why there is nothing to show. */
export const EmptyWithExplanation = meta.story({
  args: {
    title: 'Order again',
    topButtonLabel: 'Browse restaurants',
    children: <Body>You have not ordered yet. Your past orders will show up here.</Body>,
  },
})
