import { Body } from '../../../src/components/Body'
import type { AccordionItem } from '../../../src/components/Accordion/Accordion'

export const faqItems: AccordionItem[] = [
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
