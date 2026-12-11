import { useState } from 'react'
import { expect, fn, waitFor } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Button } from '../Button'

import { Accordion } from './Accordion'

const meta = preview.meta({
  component: Accordion,
  tags: ['ai-generated'],
})

/** An FAQ, all closed at first. Uncontrolled and single-open: opening a question closes the previous one. */
export const DeliveryFaqOneOpenAtATime = meta.story({
  args: {
    items: [
      {
        value: 'delivery-time',
        title: 'How long does delivery take?',
        content: 'Most orders arrive within 30 to 45 minutes. You can follow the courier live.',
      },
      {
        value: 'delivery-fee',
        title: 'How much is the delivery fee?',
        content: 'Delivery is €2.50, and free on orders over €30 from the same restaurant.',
      },
      {
        value: 'cancel',
        title: 'Can I cancel my order?',
        content: 'Yes, at no cost until the restaurant starts preparing it.',
      },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole('button', { name: 'How long does delivery take?' })
    const second = canvas.getByRole('button', { name: 'How much is the delivery fee?' })

    await userEvent.click(first)
    await expect(first).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByText(/Most orders arrive within/)).toBeVisible()

    await userEvent.click(second)
    await expect(second).toHaveAttribute('aria-expanded', 'true')
    await expect(first).toHaveAttribute('aria-expanded', 'false')
  },
})

/** `openMultiple` lets sections stay open together; `defaultValue` opens two on first render. */
export const OpenMultipleRestaurantInfo = meta.story({
  args: {
    openMultiple: true,
    defaultValue: ['hours', 'area'],
    items: [
      { value: 'hours', title: 'Opening hours', content: 'Monday to Sunday, 11:30 to 22:30' },
      { value: 'area', title: 'Delivery area', content: 'Within 5 km of 48 Harbour Road' },
      {
        value: 'allergens',
        title: 'Allergens',
        content: 'Dishes may contain gluten, nuts and dairy. Ask the restaurant before ordering.',
      },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    const allergens = canvas.getByRole('button', { name: 'Allergens' })

    await userEvent.click(allergens)
    await expect(allergens).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByRole('button', { name: 'Opening hours' })).toHaveAttribute(
      'aria-expanded',
      'true'
    )
    await expect(canvas.getByRole('button', { name: 'Delivery area' })).toHaveAttribute(
      'aria-expanded',
      'true'
    )
  },
})

/** Controlled: `value` and `onValueChange` keep the open items in state, so other controls can set them. */
export const ControlledWithCollapseAllButton = meta.story({
  args: {
    openMultiple: true,
    items: [
      { value: 'items', title: 'Items', content: '2 × Margherita pizza, 1 × Tiramisu' },
      { value: 'delivery', title: 'Delivery', content: '12 Canal Street, arriving around 20:15' },
      { value: 'payment', title: 'Payment', content: 'Visa ending 4821, €33.50' },
    ],
  },
  render: function Render(args) {
    const [openItems, setOpenItems] = useState(['items'])

    return (
      <div
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}
      >
        <Button clear onClick={() => setOpenItems([])}>
          Collapse all
        </Button>
        <Accordion {...args} value={openItems} onValueChange={setOpenItems} />
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const items = canvas.getByRole('button', { name: 'Items' })
    const payment = canvas.getByRole('button', { name: 'Payment' })

    await userEvent.click(payment)
    await expect(payment).toHaveAttribute('aria-expanded', 'true')
    await expect(items).toHaveAttribute('aria-expanded', 'true')

    await userEvent.click(canvas.getByRole('button', { name: 'Collapse all' }))
    await expect(payment).toHaveAttribute('aria-expanded', 'false')
    await expect(items).toHaveAttribute('aria-expanded', 'false')
  },
})

/** A disabled item is dimmed and cannot be expanded; the items around it still work. */
export const WithDisabledItem = meta.story({
  args: {
    onValueChange: fn(),
    items: [
      { value: 'starters', title: 'Starters', content: 'Bruschetta, Burrata salad, Garlic bread' },
      { value: 'mains', title: 'Mains', content: 'Margherita pizza, Spaghetti carbonara' },
      {
        value: 'desserts',
        title: 'Desserts (sold out today)',
        content: 'Tiramisu, Panna cotta',
        disabled: true,
      },
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    const desserts = canvas.getByRole('button', { name: 'Desserts (sold out today)' })

    await expect(desserts).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(desserts)
    await expect(desserts).toHaveAttribute('aria-expanded', 'false')
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

/** Items without a `value` are identified by their index as a string: `'0'`, `'1'`... */
export const ItemsIdentifiedByIndex = meta.story({
  args: {
    defaultValue: ['1'],
    onValueChange: fn(),
    items: [
      { title: 'Payment methods', content: 'Card, Apple Pay, Google Pay and meal vouchers.' },
      { title: 'Refunds', content: 'Refunds reach your original payment method in 3 to 5 days.' },
      {
        title: 'Contact support',
        content: 'Chat with us from the Orders page, every day until 23:00.',
      },
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: 'Refunds' })).toHaveAttribute(
      'aria-expanded',
      'true'
    )

    await userEvent.click(canvas.getByRole('button', { name: 'Contact support' }))
    await waitFor(() => expect(args.onValueChange).toHaveBeenCalled())
    await expect(args.onValueChange).toHaveBeenLastCalledWith(['2'], expect.anything())
  },
})

/** The header is a button: Enter or Space toggles the focused item. */
export const KeyboardTogglesFocusedItem = meta.story({
  args: {
    items: [
      {
        value: 'tip',
        title: 'Add a tip for the courier',
        content: 'Tips go to the courier in full.',
      },
      { value: 'note', title: 'Add a note', content: 'For example: ring the bell twice.' },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    const tip = canvas.getByRole('button', { name: 'Add a tip for the courier' })

    await userEvent.tab()
    await expect(tip).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(tip).toHaveAttribute('aria-expanded', 'true')
    await userEvent.keyboard(' ')
    await expect(tip).toHaveAttribute('aria-expanded', 'false')
  },
})
