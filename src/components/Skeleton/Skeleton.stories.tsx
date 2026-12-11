import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { Card } from '../Card'
import { Heading } from '../Heading'
import { Skeleton } from './Skeleton'

const meta = preview.meta({
  component: Skeleton,
  tags: ['ai-generated'],
})

/** A restaurant card while it loads: one Skeleton per piece of content, in an `aria-busy` Card. */
export const RestaurantCardPlaceholder = meta.story({
  render: (args) => (
    <Card aria-busy="true" style={{ width: 320 }}>
      <Skeleton {...args} height={180} style={{ display: 'block', borderRadius: 0 }} />
      <div style={{ padding: '1rem' }}>
        <Heading level={3} aria-hidden="true">
          <Skeleton {...args} width="70%" />
        </Heading>
        <Body size="S">
          <Skeleton {...args} width="45%" />
        </Body>
      </div>
    </Card>
  ),
})

/** In a Heading the default `1em` height follows its font size. The empty heading is `aria-hidden`. */
export const InlineInHeading = meta.story({
  args: { width: '14ch' },
  render: (args) => (
    <Heading level={2} aria-hidden="true">
      <Skeleton {...args} />
    </Heading>
  ),
})

/** Paragraph placeholder: full-width lines with a shorter last one, like real text. */
export const TextLinesWithShorterLastLine = meta.story({
  render: (args) => (
    <div style={{ maxWidth: 420 }}>
      <Body>
        <Skeleton {...args} />
      </Body>
      <Body>
        <Skeleton {...args} />
      </Body>
      <Body>
        <Skeleton {...args} width="60%" />
      </Body>
    </div>
  ),
})

/** With no props it fills the width of its container and is one line (`1em`) tall. */
export const FullWidthSingleLine = meta.story({})

/** Numeric `width` and `height` are pixels: a fixed box for a dish thumbnail. */
export const FixedPixelDimensions = meta.story({
  args: { width: 96, height: 96 },
})

/** `style` is merged last, so a `borderRadius` can match a round courier photo. */
export const RoundViaStyleOverride = meta.story({
  args: { width: 48, height: 48, style: { borderRadius: '50%' } },
})

/** Menu rows loading: thumbnail, dish name and price placeholders repeated per row. */
export const MenuRowsInBusyList = meta.story({
  render: (args) => (
    <ul
      aria-busy="true"
      aria-label="Menu"
      style={{ listStyle: 'none', margin: 0, padding: 0, maxWidth: 420 }}
    >
      {['first', 'second', 'third'].map((row) => (
        <li key={row} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: 8 }}>
          <Skeleton {...args} width={64} height={64} style={{ flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <Body>
              <Skeleton {...args} width="55%" />
            </Body>
            <Body size="S">
              <Skeleton {...args} width="20%" />
            </Body>
          </div>
        </li>
      ))}
    </ul>
  ),
})
