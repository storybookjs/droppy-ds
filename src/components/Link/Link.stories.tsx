/* eslint-disable jsx-a11y/anchor-has-content -- Link injects its children into the element passed to `render` */
import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'

import { Link } from './Link'

const meta = preview.meta({
  component: Link,
  tags: ['ai-generated'],
})

/** A destination named inside a sentence: the link inherits the paragraph's font. */
export const InlineInSentence = meta.story({
  args: { href: '/terms', children: 'terms of delivery' },
  render: (args) => (
    <Body size="S">
      By placing your order you agree to our <Link {...args} />.
    </Body>
  ),
})

/**
 * `render` swaps the default `<a>` for a router link, e.g. `<RouterLink to="/categories" />`.
 * A plain `<a>` stands in here; it receives the children and the Link class.
 */
export const RouterLinkViaRender = meta.story({
  args: { render: <a href="/categories" />, children: 'Browse all categories' },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Browse all categories' })
    await expect(link).toHaveAttribute('href', '/categories')
    await expect(link).toHaveClass('droppy-Link')
  },
})

/** `target` and `rel` are forwarded to the `<a>`, here opening an external site in a new tab. */
export const ExternalInNewTab = meta.story({
  args: {
    href: 'https://example.com/allergens',
    target: '_blank',
    rel: 'noopener noreferrer',
    children: 'Allergen guide (opens in a new tab)',
  },
})

/** `font: inherit` at work: the link takes the size and weight of the text that holds it. */
export const InheritsSurroundingText = meta.story({
  args: { href: '/help/delivery-fees', children: 'How delivery fees work' },
  render: (args) => (
    <div style={{ display: 'grid', gap: '0.5rem' }}>
      <Body fontWeight="bold">
        <Link {...args} />
      </Body>
      <Body size="XS">
        <Link {...args} />
      </Body>
    </div>
  ),
})

/** Tab reaches the link and shows its focus ring, because it has an `href`. */
export const FocusedFromKeyboard = meta.story({
  args: { href: '/orders/1042', children: 'Track order #1042' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: 'Track order #1042' })).toHaveFocus()
  },
})
