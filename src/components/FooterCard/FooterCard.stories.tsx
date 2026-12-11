/* eslint-disable jsx-a11y/anchor-has-content -- FooterCard injects each link's name as the anchor's children */
import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { Container } from '../Container'
import { FooterCard } from './FooterCard'

const meta = preview.meta({
  component: FooterCard,
  tags: ['ai-generated'],
})

/** One footer column. The text is white, so the card sits on the inverse surface. */
export const DiscoverLinksColumn = meta.story({
  args: {
    title: 'Discover Mealdrop',
    links: [
      { name: 'About us', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Become a partner restaurant', href: '/partners' },
    ],
  },
  render: (args) => (
    <footer
      style={{
        backgroundColor: 'var(--ds-color-surface-inverse)',
        padding: 'var(--ds-space-sm)',
      }}
    >
      <FooterCard {...args} />
    </footer>
  ),
})

/**
 * `render` swaps the default `<a>` for a router link, e.g. `<RouterLink to="/categories" />`.
 * A plain `<a>` stands in here; it receives the name and the link class.
 */
export const WithRouterLinksViaRender = meta.story({
  args: {
    title: 'Order food',
    links: [
      { name: 'All restaurants', render: <a href="/restaurants" /> },
      { name: 'Categories', render: <a href="/categories" /> },
      { name: 'Your orders', render: <a href="/orders" /> },
    ],
  },
  render: (args) => (
    <footer
      style={{
        backgroundColor: 'var(--ds-color-surface-inverse)',
        padding: 'var(--ds-space-sm)',
      }}
    >
      <FooterCard {...args} />
    </footer>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Categories' })
    await expect(link).toHaveAttribute('href', '/categories')
    await expect(link).toHaveClass('droppy-FooterCard-link')
  },
})

/** A page footer: one inverse band, a `Container`, and a grid with one card per link group. */
export const ThreeColumnsInPageFooter = meta.story({
  parameters: { layout: 'fullscreen' },
  render: () => (
    <footer
      style={{
        backgroundColor: 'var(--ds-color-surface-inverse)',
        padding: 'var(--ds-space-md) 0',
      }}
    >
      <Container
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))',
          gap: 'var(--ds-space-sm)',
        }}
      >
        <FooterCard
          title="Discover Mealdrop"
          links={[
            { name: 'About us', href: '/about' },
            { name: 'Careers', href: '/careers' },
            { name: 'Become a partner restaurant', href: '/partners' },
          ]}
        />
        <FooterCard
          title="Help"
          links={[
            { name: 'Delivery areas', href: '/delivery-areas' },
            { name: 'Frequently asked questions', href: '/faq' },
            { name: 'Contact us', href: '/contact' },
          ]}
        />
        <FooterCard
          title="Our social media"
          links={[
            { name: 'Instagram', href: 'https://instagram.com/mealdrop', external: true },
            { name: 'Facebook', href: 'https://facebook.com/mealdrop', external: true },
          ]}
        />
      </Container>
    </footer>
  ),
})

/** `external` opens the link in a new tab and adds `rel="noopener noreferrer"`. */
export const WithExternalSocialLinks = meta.story({
  args: {
    title: 'Our social media',
    links: [
      { name: 'Instagram', href: 'https://instagram.com/mealdrop', external: true },
      { name: 'Facebook', href: 'https://facebook.com/mealdrop', external: true },
    ],
  },
  render: (args) => (
    <footer
      style={{
        backgroundColor: 'var(--ds-color-surface-inverse)',
        padding: 'var(--ds-space-sm)',
      }}
    >
      <FooterCard {...args} />
    </footer>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Instagram' })
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  },
})

/** Children render below the link list, for content that is not a link. */
export const WithContentBelowLinks = meta.story({
  args: {
    title: 'Help',
    links: [
      { name: 'Frequently asked questions', href: '/faq' },
      { name: 'Contact us', href: '/contact' },
    ],
  },
  render: (args) => (
    <footer
      style={{
        backgroundColor: 'var(--ds-color-surface-inverse)',
        padding: 'var(--ds-space-sm)',
      }}
    >
      <FooterCard {...args}>
        <Body size="S" color="inherit">
          Support is open every day from 9:00 to 23:00.
        </Body>
      </FooterCard>
    </footer>
  ),
})

/** Without `links` no list is rendered: the card is a title over its children. */
export const ChildrenWithoutLinks = meta.story({
  args: { title: 'Mealdrop' },
  render: (args) => (
    <footer
      style={{
        backgroundColor: 'var(--ds-color-surface-inverse)',
        padding: 'var(--ds-space-sm)',
      }}
    >
      <FooterCard {...args}>
        <Body size="S" color="inherit">
          Food from the best local restaurants, delivered to your door.
        </Body>
      </FooterCard>
    </footer>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('list')).not.toBeInTheDocument()
  },
})
