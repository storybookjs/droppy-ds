import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Accordion, type AccordionItem } from './Accordion'

const faqItems: AccordionItem[] = [
  {
    value: 'delivery-time',
    title: 'How long does delivery take?',
    content: <Body>Most orders arrive within 30 minutes of the restaurant accepting them.</Body>,
  },
  {
    value: 'change-order',
    title: 'Can I change my order?',
    content: <Body>You can edit your order until the restaurant starts preparing it.</Body>,
  },
  {
    value: 'delivery-area',
    title: 'Do you deliver to my area?',
    content: (
      <Body>Enter your address at checkout to see the restaurants that deliver to you.</Body>
    ),
  },
]

const meta = preview.meta({
  component: Accordion,
  tags: ['ai-generated'],
  args: { items: faqItems, onValueChange: fn() },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'How long does delivery take?' })
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(args.onValueChange).toHaveBeenCalledWith(['delivery-time'], expect.anything())
    await expect(
      await canvas.findByText(
        'Most orders arrive within 30 minutes of the restaurant accepting them.'
      )
    ).toBeVisible()
  },
})

export const OpenMultiple = meta.story({
  args: { openMultiple: true, defaultValue: ['delivery-time', 'change-order'] },
})

export const WithDisabledItem = meta.story({
  args: {
    items: faqItems.map((item) =>
      item.value === 'change-order' ? { ...item, disabled: true } : item
    ),
  },
})

export const Anatomy = meta.story({
  args: { defaultValue: ['delivery-time'] },
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'root',
          name: 'Root',
          description: 'Owns the shared open state, the border, and the column layout.',
        },
        {
          id: 'item',
          name: 'Item',
          description: 'One collapsible section. Carries `[data-panel-open]` while open.',
        },
        {
          id: 'header',
          name: 'Header',
          description: 'The `<h3>` wrapper that puts each trigger in the page outline.',
        },
        {
          id: 'trigger',
          name: 'Trigger',
          description: 'The `<button>` that toggles its panel, carrying `aria-expanded`.',
        },
        {
          id: 'icon',
          name: 'Icon',
          description: 'The plus glyph, rotated 45° into a cross while the item is open.',
        },
        {
          id: 'panel',
          name: 'Panel',
          description:
            'The animated region, mounted only while open; its height comes from `--accordion-panel-height`.',
        },
        {
          id: 'content',
          name: 'Content',
          description: 'The padded inner wrapper that the panel clips as it animates.',
        },
      ],
    },
  },
})
