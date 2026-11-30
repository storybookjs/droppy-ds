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
    content: <Body>Enter your address at checkout to see the restaurants that deliver to you.</Body>,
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
