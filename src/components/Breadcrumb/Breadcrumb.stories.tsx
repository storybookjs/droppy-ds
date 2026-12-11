/* eslint-disable jsx-a11y/anchor-has-content -- Breadcrumb injects each crumb's label as the link's children */
import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Breadcrumb } from './Breadcrumb'

const meta = preview.meta({
  component: Breadcrumb,
  tags: ['ai-generated'],
})

/** Ancestors are links; the last item has no `href`, so the current page is plain text. */
export const CategoryToRestaurantTrail = meta.story({
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Categories', href: '/categories' },
      { label: 'Burgers', href: '/categories/burgers' },
      { label: 'Burger Kingdom' },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Burgers' })).not.toHaveAttribute('aria-current')
    await expect(canvas.getByText('Burger Kingdom')).toHaveAttribute('aria-current', 'page')
  },
})

/**
 * `render` swaps the default `<a>` for a router link, e.g. `<RouterLink to="/categories" />`.
 * A plain `<a>` stands in here; it receives the label, the crumb class and `aria-current`.
 */
export const WithRouterLinksViaRender = meta.story({
  args: {
    items: [
      { label: 'Home', render: <a href="/" /> },
      { label: 'Categories', render: <a href="/categories" /> },
      { label: 'Burgers' },
    ],
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Categories' })
    await expect(link).toHaveAttribute('href', '/categories')
    await expect(link).toHaveClass('droppy-Breadcrumb-link')
  },
})

/** A last item with an `href` stays a link and is still marked `aria-current="page"`. */
export const CurrentPageAsLink = meta.story({
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Your orders', href: '/orders' },
      { label: 'Order #48213', href: '/orders/48213' },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Order #48213' })).toHaveAttribute(
      'aria-current',
      'page'
    )
  },
})

/** A long trail wraps onto a second line instead of overflowing a narrow column. */
export const WrapsInNarrowColumn = meta.story({
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Categories', href: '/categories' },
      { label: 'Comfort food', href: '/categories/comfort-food' },
      { label: 'Burger Kingdom', href: '/restaurants/burger-kingdom' },
      { label: 'Double smoked cheeseburger menu' },
    ],
  },
  render: (args) => (
    <div style={{ width: '18rem' }}>
      <Breadcrumb {...args} />
    </div>
  ),
})

/** A single item renders the current page alone, with no separator. */
export const SingleCrumbWithoutSeparator = meta.story({
  args: { items: [{ label: 'Home' }] },
})

/**
 * Regression test, hidden from agents: children on the `render` element win
 * over `label`, and the default `<a>` drops `href` when `render` is set.
 */
export const TestRenderChildrenReplaceLabel = meta.story({
  tags: ['!manifest'],
  args: {
    items: [
      { label: 'Home', href: '/ignored', render: <a href="/start">Start</a> },
      { label: 'Categories' },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Start' })).toHaveAttribute('href', '/start')
    await expect(canvas.queryByText('Home')).not.toBeInTheDocument()
  },
})
