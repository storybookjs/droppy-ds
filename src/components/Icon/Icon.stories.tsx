import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Icon, iconNames } from './Icon'

const meta = preview.meta({
  component: Icon,
  tags: ['ai-generated'],
  args: { name: 'cart' },
})

export const Default = meta.story({
  play: async ({ canvasElement }) => {
    // Decorative: the surrounding control supplies the accessible name.
    const svg = canvasElement.querySelector('svg')
    await expect(svg).toHaveAttribute('aria-hidden', 'true')
  },
})

export const Large = meta.story({
  args: { size: '3rem' },
})

export const CustomColor = meta.story({
  args: { name: 'star', color: 'var(--ds-color-action-primary)' },
})

export const AllIcons = meta.story({
  render: (args) => (
    <ul style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
      {iconNames.map((name) => (
        <li key={name} style={{ display: 'grid', justifyItems: 'center', gap: '0.25rem' }}>
          <Icon {...args} name={name} />
          <code style={{ fontSize: '0.75rem' }}>{name}</code>
        </li>
      ))}
    </ul>
  ),
})

export const Anatomy = meta.story({
  args: { size: '3rem' },
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description:
            'The `aria-hidden` `<svg>` carrying the viewBox, the stroke colour, and the size.',
        },
      ],
    },
  },
})
