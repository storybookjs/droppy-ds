import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Link } from './Link'

const meta = preview.meta({
  component: Link,
  tags: ['ai-generated'],
  args: { children: 'See all categories', href: '/categories' },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'See all categories' })).toHaveAttribute(
      'href',
      '/categories'
    )
  },
})

export const Inline = meta.story({
  render: (args) => (
    <Body>
      Can’t find your restaurant? <Link {...args} /> or search by dish.
    </Body>
  ),
})

export const External = meta.story({
  args: {
    children: 'Read the allergen guide',
    href: 'https://example.com/allergens',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Read the allergen guide' })).toHaveAttribute(
      'target',
      '_blank'
    )
  },
})

// A router's link element stands in for the `<a>`; it keeps its own destination
// and takes on this link's class.
export const WithRenderOverride = meta.story({
  args: {
    href: undefined,
    // The content arrives when `Link` clones this element with its children.
    // eslint-disable-next-line jsx-a11y/anchor-has-content
    render: <a href="/categories/burgers" data-router-link="true" />,
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'See all categories' })
    await expect(link).toHaveAttribute('href', '/categories/burgers')
    await expect(link).toHaveClass('droppy-Link')
  },
})

export const Anatomy = meta.story({
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description: 'The `<a>` — or the element `render` supplies, cloned with this class.',
        },
      ],
    },
  },
})
