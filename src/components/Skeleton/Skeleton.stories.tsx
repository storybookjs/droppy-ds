import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Card } from '../Card'
import { Heading } from '../Heading'
import { Skeleton } from './Skeleton'

const meta = preview.meta({
  component: Skeleton,
  tags: ['ai-generated'],
  args: { width: 200, height: 24 },
})

export const Default = meta.story({
  play: async ({ canvasElement }) => {
    const placeholder = canvasElement.querySelector('.droppy-Skeleton')
    // A placeholder announces nothing; the loading state belongs to its container.
    await expect(placeholder).toHaveAttribute('aria-hidden', 'true')
    await expect(placeholder).toHaveStyle({ width: '200px', height: '24px' })
  },
})

// Inline, it takes on the surrounding font size through the `1em` default height.
// A heading with only a placeholder in it is decorative until the text arrives,
// so it is hidden from the outline rather than announced empty.
export const InlineInHeading = meta.story({
  args: { width: '12ch', height: undefined },
  render: (args) => (
    <Heading level={2} aria-hidden="true">
      <Skeleton {...args} />
    </Heading>
  ),
})

export const TextBlock = meta.story({
  render: () => (
    <div style={{ display: 'grid', gap: '0.5rem', maxWidth: '24rem' }}>
      <Skeleton height="1em" />
      <Skeleton height="1em" />
      <Skeleton width="60%" height="1em" />
    </div>
  ),
})

// The shape a restaurant tile has while its data loads.
export const CardPlaceholder = meta.story({
  render: () => (
    <Card padded style={{ width: '16rem', display: 'grid', gap: '0.75rem' }}>
      <Skeleton height={120} style={{ borderRadius: 'var(--ds-radius-md)' }} />
      <Heading level={3} aria-hidden="true">
        <Skeleton width="70%" />
      </Heading>
      <Body size="S">
        <Skeleton width="40%" />
      </Body>
    </Card>
  ),
})

export const Anatomy = meta.story({
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description:
            'The `aria-hidden` `<span>` carrying the computed size and the shimmer gradient.',
        },
      ],
    },
  },
})
