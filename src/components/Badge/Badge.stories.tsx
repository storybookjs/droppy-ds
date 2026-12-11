import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Card } from '../Card'
import { Heading } from '../Heading'
import { Review } from '../Review'

import { Badge } from './Badge'

const meta = preview.meta({
  component: Badge,
  tags: ['ai-generated'],
})

/** Neutral badges as the cuisine tags of a restaurant, laid out in a row by the caller. */
export const CuisineTagsRow = meta.story({
  args: { text: 'burgers' },
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
      <Badge {...args} />
      <Badge text="comfort food" />
      <Badge text="american" />
    </div>
  ),
})

/** `variant="positive"` is the bold green flag for an affirmative state such as "new". */
export const PositiveNewFlag = meta.story({
  args: { text: 'new', variant: 'positive' },
})

/** Lower-case `text` is shown as "Comfort Food" by CSS only: the DOM text keeps the casing passed. */
export const CapitalisedByCssOnly = meta.story({
  args: { text: 'comfort food' },
  play: async ({ canvas }) => {
    const badge = canvas.getByText('comfort food')
    await expect(getComputedStyle(badge).textTransform).toBe('capitalize')
  },
})

/** A "new" flag pinned to a card corner: the absolute positioning belongs to the call site. */
export const NewFlagPinnedToCardCorner = meta.story({
  args: { text: 'new', variant: 'positive' },
  render: (args) => (
    <Card padded style={{ position: 'relative', width: 320, maxWidth: '100%' }}>
      <Badge {...args} style={{ position: 'absolute', top: 12, right: 12 }} />
      <Heading level={3} size={5}>
        Sushi Go Round
      </Heading>
      <Review rating={4.7} />
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
        <Badge text="japanese" />
        <Badge text="sushi" />
      </div>
    </Card>
  ),
})

/** Dark theme: neutral follows the theme, positive keeps its green fill. */
export const BothVariantsInDarkTheme = meta.story({
  globals: { theme: 'dark' },
  args: { text: 'vegan' },
  render: (args) => (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <Badge {...args} />
      <Badge text="new" variant="positive" />
    </div>
  ),
})
