import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Breadcrumb } from './Breadcrumb'

const meta = preview.meta({
  component: Breadcrumb,
  tags: ['ai-generated'],
})

export const Default = meta.story({
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Categories', href: '/categories' },
      { label: 'Burgers' },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Categories' })).toHaveAttribute(
      'href',
      '/categories'
    )
    // The last crumb is the current page: plain text, marked for assistive tech.
    await expect(canvas.getByText('Burgers')).toHaveAttribute('aria-current', 'page')
    await expect(canvas.queryByRole('link', { name: 'Burgers' })).not.toBeInTheDocument()
  },
})

export const CurrentPageLinked = meta.story({
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Burgers', href: '/categories/burgers' },
      { label: 'Burger Palace', href: '/restaurants/burger-palace' },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Burger Palace' })).toHaveAttribute(
      'aria-current',
      'page'
    )
  },
})

export const SingleAncestor = meta.story({
  args: { items: [{ label: 'Home', href: '/' }, { label: 'Categories' }] },
})

export const Anatomy = meta.story({
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Categories', href: '/categories' },
      { label: 'Burgers' },
    ],
  },
  parameters: {
    anatomy: {
      parts: [
        { id: 'root', name: 'Root', description: 'The `<nav aria-label="breadcrumb">` landmark.' },
        { id: 'list', name: 'List', description: 'The `<ol>` — crumb order is document order.' },
        {
          id: 'item',
          name: 'Item',
          description: 'One `<li>` per crumb, holding it and its separator.',
        },
        { id: 'link', name: 'Link', description: 'A crumb with a destination, rendered as `<a>`.' },
        {
          id: 'text',
          name: 'Text',
          description: 'A crumb with no destination, rendered as `<span>` — usually the last one.',
        },
        {
          id: 'separator',
          name: 'Separator',
          description: 'The `aria-hidden` slash between crumbs; never announced.',
        },
      ],
    },
  },
})
