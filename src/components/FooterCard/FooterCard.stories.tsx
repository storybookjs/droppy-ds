import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { FooterCard } from './FooterCard'

const meta = preview.meta({
  component: FooterCard,
  tags: ['ai-generated'],
  args: {
    title: 'Discover us',
    links: [
      { name: 'About us', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Help centre', href: '/help' },
    ],
  },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 2, name: 'Discover us' })).toBeVisible()
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3)
    await expect(canvas.getByRole('link', { name: 'Careers' })).toHaveAttribute('href', '/careers')
  },
})

export const ExternalLinks = meta.story({
  args: {
    title: 'Our social media',
    links: [
      { name: 'Instagram', href: 'https://instagram.com', external: true },
      { name: 'TikTok', href: 'https://tiktok.com', external: true },
    ],
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Instagram' })
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  },
})

// A router-aware element replaces the default `<a>` per link.
export const RouterLinks = meta.story({
  args: {
    // Each anchor gets its `name` as content when `Link` clones it.
    /* eslint-disable jsx-a11y/anchor-has-content */
    links: [
      { name: 'Categories', render: <a href="/categories" data-router-link="true" /> },
      { name: 'Restaurants', render: <a href="/restaurants" data-router-link="true" /> },
    ],
    /* eslint-enable jsx-a11y/anchor-has-content */
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Categories' })).toHaveAttribute(
      'href',
      '/categories'
    )
  },
})

// Free content below the heading, with no list.
export const WithChildren = meta.story({
  args: {
    title: 'Opening hours',
    links: [],
    children: <Body size="S">Every day from 11:00 to 23:00.</Body>,
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('list')).not.toBeInTheDocument()
  },
})

export const Anatomy = meta.story({
  parameters: {
    anatomy: {
      parts: [
        { id: 'root', name: 'Root', description: 'The column: heading above, list below.' },
        { id: 'title', name: 'Title', description: 'The `h2` column heading.' },
        { id: 'list', name: 'List', description: 'The `<ul>`; absent when `links` is empty.' },
        { id: 'item', name: 'Item', description: 'One `<li>` per entry.' },
        {
          id: 'link',
          name: 'Link',
          description: 'The `Link` inside it — an `<a>`, or whatever `render` supplies.',
        },
      ],
    },
  },
})
