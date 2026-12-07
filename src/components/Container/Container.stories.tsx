import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Container } from './Container'

// Tinted so the bound and the side padding are visible against the canvas.
const tinted = { background: 'var(--ds-color-surface-highlight)' }

const meta = preview.meta({
  component: Container,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  args: { children: <Body>Page content</Body>, style: tinted },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Page content').parentElement).toHaveClass('droppy-Container')
  },
})

export const DesktopOnly = meta.story({
  args: { desktopOnly: true },
})

export const Anatomy = meta.story({
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description: 'The `<div>` carrying the max-width bound and the side padding.',
        },
      ],
    },
  },
})
