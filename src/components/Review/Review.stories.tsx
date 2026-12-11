import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Badge } from '../Badge'
import { Card } from '../Card'
import { Heading } from '../Heading'

import { Review } from './Review'

const meta = preview.meta({
  component: Review,
  tags: ['ai-generated'],
})

/** A rating renders as a star, the score to one decimal and its verdict. */
export const RatingWithVerdict = meta.story({
  args: { rating: 4.5 },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('★ 4.5 Very good')).toBeVisible()
  },
})

/** The empty state: with no `rating`, the line reads "No reviews yet". */
export const NoReviewsYet = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No reviews yet')).toBeVisible()
  },
})

/** One score per verdict band: "Very poor", "Adequate", "Very good" and "Excellent". */
export const VerdictForEachBand = meta.story({
  render: (args) => (
    <div style={{ display: 'grid', gap: '0.5rem' }}>
      <Review {...args} rating={1.4} />
      <Review {...args} rating={3.2} />
      <Review {...args} rating={4.6} />
      <Review {...args} rating={5} />
    </div>
  ),
})

/** The rating line in place on a restaurant tile, between the name and the cuisine tags. */
export const OnRestaurantCard = meta.story({
  args: { rating: 4.8 },
  render: (args) => (
    <Card padded style={{ width: 320, maxWidth: '100%' }}>
      <Heading level={3} size={5}>
        Burger Kingdom
      </Heading>
      <Review {...args} />
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
        <Badge text="burgers" />
        <Badge text="comfort food" />
      </div>
    </Card>
  ),
})

/** `color` replaces the review text token, here with the secondary text colour token. */
export const ColourOverrideFromToken = meta.story({
  args: { rating: 3.9, color: 'var(--ds-color-text-secondary)' },
})

/** A `rating` of 0 is treated as no rating at all and reads "No reviews yet". */
export const ZeroRatingReadsAsNoReviews = meta.story({
  args: { rating: 0 },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No reviews yet')).toBeVisible()
  },
})
