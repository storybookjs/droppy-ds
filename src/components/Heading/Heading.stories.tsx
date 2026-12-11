import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'

import { Heading } from './Heading'

const meta = preview.meta({
  component: Heading,
  tags: ['ai-generated'],
})

/** The default `level` 1: the one title of a page, at the largest size. */
export const LevelOnePageTitle = meta.story({
  args: { children: 'Restaurants in Amsterdam' },
})

/** `size` changes only the look: an `h2` for the outline, drawn at the smaller size 4. */
export const SizeDecoupledFromLevel = meta.story({
  args: { level: 2, size: 4, children: 'Your order' },
  play: async ({ canvas }) => {
    const heading = canvas.getByRole('heading', { level: 2, name: 'Your order' })
    await expect(heading).toHaveClass('droppy-Heading--4')
  },
})

/** Levels 1 to 5 at their default sizes; 1 and 2 are display sizes with tighter tracking. */
export const LevelsOneToFive = meta.story({
  render: (args) => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <Heading {...args} level={1}>
        Burger Kingdom
      </Heading>
      <Heading {...args} level={2}>
        Popular dishes
      </Heading>
      <Heading {...args} level={3}>
        Classic cheeseburger
      </Heading>
      <Heading {...args} level={4}>
        Choose your extras
      </Heading>
      <Heading {...args} level={5}>
        Allergen information
      </Heading>
    </div>
  ),
})

/** A restaurant page outline: levels follow the structure, `size` tones each title down. */
export const PageOutlineWithToneDownSizes = meta.story({
  render: (args) => (
    <article style={{ display: 'grid', gap: '0.75rem', maxWidth: 480 }}>
      <Heading {...args} level={1} size={2}>
        Burger Kingdom
      </Heading>
      <Body>Smash burgers, loaded fries and shakes, delivered in about 25 minutes.</Body>
      <Heading {...args} level={2} size={4}>
        Popular dishes
      </Heading>
      <Heading {...args} level={3} size={5}>
        Classic cheeseburger
      </Heading>
      <Body size="S">Beef patty, cheddar, pickles and house sauce on a brioche bun.</Body>
    </article>
  ),
})

/** A long title wraps onto several lines inside a narrow column; nothing is truncated. */
export const LongTitleWraps = meta.story({
  args: { level: 3, children: 'The Original Neapolitan Wood-Fired Pizza and Pasta Company' },
  render: (args) => (
    <div style={{ width: 280 }}>
      <Heading {...args} />
    </div>
  ),
})

/** `id` is forwarded, so a section can be named by its title with `aria-labelledby`. */
export const NamesSectionViaId = meta.story({
  args: { level: 2, size: 3, id: 'starters-title', children: 'Starters' },
  render: (args) => (
    <section aria-labelledby="starters-title">
      <Heading {...args} />
      <Body>Garlic bread, bruschetta and burrata to share.</Body>
    </section>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'Starters' })).toBeVisible()
  },
})
