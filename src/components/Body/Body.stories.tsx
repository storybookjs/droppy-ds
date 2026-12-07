import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from './Body'

const copy = 'Smash burgers, loaded fries and thick milkshakes, made to order.'

const meta = preview.meta({
  component: Body,
  tags: ['ai-generated'],
  args: { children: copy },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    // `type` defaults to a paragraph.
    await expect(canvas.getByText(copy).tagName).toBe('P')
  },
})

export const Small = meta.story({
  args: { size: 'S' },
})

export const ExtraSmall = meta.story({
  args: { size: 'XS' },
})

export const Tiny = meta.story({
  args: { size: 'XXS' },
})

export const Bold = meta.story({
  args: { fontWeight: 'bold' },
})

export const Black = meta.story({
  args: { fontWeight: 'black' },
})

export const AsSpan = meta.story({
  args: { type: 'span', children: '★ 4.5 Very good' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('★ 4.5 Very good').tagName).toBe('SPAN')
  },
})

export const AsLabel = meta.story({
  args: { type: 'label', children: 'Delivery notes' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Delivery notes').tagName).toBe('LABEL')
  },
})

export const CustomColor = meta.story({
  args: { color: 'var(--ds-color-text-review)' },
})

export const Anatomy = meta.story({
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description:
            'The rendered element — `<p>`, `<span>`, `<label>`, or `<figcaption>` per `type`.',
        },
      ],
    },
  },
})
