import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { ScrollArea } from './ScrollArea'

const firstTerm =
  'Orders are confirmed once the restaurant accepts them, usually within two minutes.'
const lastTerm = 'Ratings are collected after delivery and shown once a restaurant has ten of them.'

const terms = [
  firstTerm,
  'Delivery times are estimates and depend on the restaurant and the courier network.',
  'You can edit or cancel an order until the restaurant starts preparing it.',
  'Refunds for cancelled orders reach the original payment method within five days.',
  'Allergen information comes from each restaurant and is shown on the item page.',
  'Promotional codes apply to the food subtotal and exclude delivery fees.',
  'Couriers wait up to five minutes at the delivery address before marking an order as missed.',
  lastTerm,
]

const longText = terms.map((text, index) => <Body key={index}>{text}</Body>)

const wideGrid = (
  <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(20, 4rem)', margin: 0, padding: 0 }}>
    {Array.from({ length: 100 }, (_, index) => (
      <li key={index} style={{ listStyle: 'none', padding: '0.5rem' }}>
        {index + 1}
      </li>
    ))}
  </ul>
)

const meta = preview.meta({
  component: ScrollArea,
  tags: ['ai-generated'],
  args: { children: longText },
})

export const Vertical = meta.story({
  play: async ({ canvas }) => {
    // Every line is in the DOM; the viewport clips what does not fit.
    await expect(canvas.getByText(firstTerm)).toBeInTheDocument()
    await expect(canvas.getByText(lastTerm)).toBeInTheDocument()
  },
})

export const Horizontal = meta.story({
  args: { orientation: 'horizontal', children: wideGrid },
})

export const Both = meta.story({
  args: { orientation: 'both', children: wideGrid },
})

export const Anatomy = meta.story({
  args: { orientation: 'both', children: wideGrid },
  parameters: {
    anatomy: {
      parts: [
        { id: 'root', name: 'Root', description: 'The clipped box; sizing comes from the theme.' },
        { id: 'viewport', name: 'Viewport', description: 'The scrolling window.' },
        { id: 'content', name: 'Content', description: 'The wrapper the viewport scrolls.' },
        {
          id: 'scrollbar',
          name: 'Scrollbar',
          description: 'One per axis; only mounted once the content actually overflows.',
        },
        { id: 'thumb', name: 'Thumb', description: 'The draggable handle inside each scrollbar.' },
        {
          id: 'corner',
          name: 'Corner',
          description: 'Only with `orientation="both"` — where the two tracks meet.',
        },
      ],
    },
  },
})
