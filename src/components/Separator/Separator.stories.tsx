import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Separator } from './Separator'

const meta = preview.meta({
  component: Separator,
  tags: ['ai-generated'],
})

export const Horizontal = meta.story({
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Body>Your order</Body>
      <Separator {...args} />
      <Body>Delivery details</Body>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('separator')).toHaveAttribute('aria-orientation', 'horizontal')
  },
})

export const Vertical = meta.story({
  args: { orientation: 'vertical' },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', height: '2rem' }}>
      <Body type="span">Delivery</Body>
      <Separator {...args} />
      <Body type="span">Pickup</Body>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical')
  },
})

export const Anatomy = meta.story({
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Body>Above</Body>
      <Separator {...args} />
      <Body>Below</Body>
    </div>
  ),
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description:
            'The `role="separator"` line, carrying `aria-orientation` and `data-orientation`.',
        },
      ],
    },
  },
})
