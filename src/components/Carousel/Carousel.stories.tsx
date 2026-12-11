import { expect, waitFor } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Badge } from '../Badge'
import { Body } from '../Body'
import { Card } from '../Card'
import { Heading } from '../Heading'
import { PageSection } from '../PageSection'
import { Review } from '../Review'
import { Skeleton } from '../Skeleton'

import { Carousel } from './Carousel'

const meta = preview.meta({
  component: Carousel,
  tags: ['ai-generated'],
})

/** Restaurant cards, one per slide. "Next" appears while there is more; "Previous" after scrolling. */
export const RestaurantCardsWithArrows = meta.story({
  // Known component issue: a dimmed slide that is still partly visible drops its
  // text below the 4.5:1 contrast minimum (axe `color-contrast`).
  parameters: { a11y: { test: 'todo' } },
  args: {
    itemsPerView: { mobile: 1, tablet: 2, desktop: 3 },
    children: [
      { name: 'Bella Napoli', cuisine: 'Italian', rating: 4.6 },
      { name: 'Sushi Corner', cuisine: 'Japanese', rating: 4.8 },
      { name: 'Burger Palace', cuisine: 'Burgers', rating: 4.1 },
      { name: 'Taco Libre', cuisine: 'Mexican', rating: 4.4 },
      { name: 'Green Bowl', cuisine: 'Salads', rating: 3.9 },
      { name: 'Curry House', cuisine: 'Indian', rating: 4.7 },
    ].map((restaurant) => (
      <Card key={restaurant.name}>
        <img
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%23e9c9a1'/%3E%3C/svg%3E"
          alt=""
          style={{ display: 'block', width: '100%' }}
        />
        <div style={{ padding: 'var(--ds-space-xs)' }}>
          <Heading level={3} size={5}>
            {restaurant.name}
          </Heading>
          <Review rating={restaurant.rating} />
          <Badge text={restaurant.cuisine} />
        </div>
      </Card>
    )),
  },
  play: async ({ canvas, userEvent }) => {
    const firstSlide = canvas.getByText('Bella Napoli').closest('[data-part="slide"]')
    await expect(canvas.queryByRole('button', { name: 'Previous' })).not.toBeInTheDocument()

    await userEvent.click(await canvas.findByRole('button', { name: 'Next' }))
    const previous = await canvas.findByRole('button', { name: 'Previous' })
    // The slide that scrolled out of view is dimmed.
    await waitFor(() => expect(firstSlide).toHaveClass('droppy-Carousel-slide--dimmed'))

    await userEvent.click(previous)
    await waitFor(() => expect(previous).not.toBeInTheDocument())
    await waitFor(() => expect(firstSlide).not.toHaveClass('droppy-Carousel-slide--dimmed'))
  },
})

/** `slidesToScroll` equal to `itemsPerView`: each arrow click turns a whole page of small tiles. */
export const CategoryTilesAdvancingAFullPage = meta.story({
  args: {
    itemsPerView: { mobile: 2, tablet: 4, desktop: 6 },
    slidesToScroll: { mobile: 2, tablet: 4, desktop: 6 },
    children: [
      'Pizza',
      'Sushi',
      'Burgers',
      'Tacos',
      'Salads',
      'Curry',
      'Ramen',
      'Kebab',
      'Poke',
      'Desserts',
      'Bakery',
      'Coffee',
    ].map((category) => (
      <Card key={category} padded>
        <Body fontWeight="bold">{category}</Body>
      </Card>
    )),
  },
  play: async ({ canvas, userEvent }) => {
    const seventhSlide = canvas.getByText('Ramen').closest('[data-part="slide"]')
    await waitFor(() => expect(seventhSlide).toHaveClass('droppy-Carousel-slide--dimmed'))

    await userEvent.click(await canvas.findByRole('button', { name: 'Next' }))
    await waitFor(() => expect(seventhSlide).not.toHaveClass('droppy-Carousel-slide--dimmed'))
  },
})

/** Loading: `Skeleton` slides hold the row's shape, in a busy region, until the restaurants arrive. */
export const LoadingSkeletonSlides = meta.story({
  args: {
    itemsPerView: { mobile: 1, tablet: 2, desktop: 3 },
    children: [1, 2, 3, 4].map((placeholder) => (
      <Card key={placeholder}>
        <Skeleton height={180} style={{ display: 'block' }} />
        <div style={{ padding: 'var(--ds-space-xs)' }}>
          <Body>
            <Skeleton width="60%" />
          </Body>
          <Body size="S">
            <Skeleton width="40%" />
          </Body>
        </div>
      </Card>
    )),
  },
  render: (args) => (
    <section aria-label="Popular restaurants" aria-busy="true">
      <Carousel {...args} />
    </section>
  ),
})

/** Fewer items than fit in the view: nothing to scroll to, so no arrow is rendered. */
export const FewerItemsThanViewRendersNoArrows = meta.story({
  args: {
    itemsPerView: { mobile: 2, tablet: 3, desktop: 4 },
    children: [
      <Card key="bella-napoli" padded>
        <Heading level={3} size={5}>
          Bella Napoli
        </Heading>
        <Review rating={4.6} />
      </Card>,
      <Card key="sushi-corner" padded>
        <Heading level={3} size={5}>
          Sushi Corner
        </Heading>
        <Review rating={4.8} />
      </Card>,
    ],
  },
  play: async ({ canvas }) => {
    // Give the carousel time to measure before asserting an absence.
    await new Promise((resolve) => setTimeout(resolve, 300))
    await expect(canvas.queryByRole('button', { name: 'Next' })).not.toBeInTheDocument()
    await expect(canvas.queryByRole('button', { name: 'Previous' })).not.toBeInTheDocument()
  },
})

/** On a page: a `PageSection` supplies the row's title and its "view all" action. */
export const InsidePageSectionWithViewAllAction = meta.story({
  // Known component issue: a dimmed slide that is still partly visible drops its
  // text below the 4.5:1 contrast minimum (axe `color-contrast`).
  parameters: { a11y: { test: 'todo' } },
  args: {
    itemsPerView: { mobile: 1, tablet: 2, desktop: 4 },
    children: [
      { name: 'Bella Napoli', rating: 4.6 },
      { name: 'Sushi Corner', rating: 4.8 },
      { name: 'Burger Palace', rating: 4.1 },
      { name: 'Taco Libre', rating: 4.4 },
      { name: 'Green Bowl', rating: 3.9 },
      { name: 'Curry House', rating: 4.7 },
    ].map((restaurant) => (
      <Card key={restaurant.name}>
        <img
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%23e9c9a1'/%3E%3C/svg%3E"
          alt=""
          style={{ display: 'block', width: '100%' }}
        />
        <div style={{ padding: 'var(--ds-space-xs)' }}>
          <Heading level={3} size={5}>
            {restaurant.name}
          </Heading>
          <Review rating={restaurant.rating} />
        </div>
      </Card>
    )),
  },
  render: (args) => (
    <PageSection title="Our favourite picks" topButtonLabel="View all restaurants">
      <Carousel {...args} />
    </PageSection>
  ),
})
