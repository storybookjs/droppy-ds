import { useState } from 'react'
import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { Button } from '../Button'

import { Tabs } from './Tabs'

const meta = preview.meta({
  component: Tabs,
  tags: ['ai-generated'],
})

/** Sections of one restaurant page. Uncontrolled: `defaultValue` picks the tab shown first. */
export const RestaurantMenuSections = meta.story({
  args: {
    defaultValue: 'mains',
    tabs: [
      { value: 'starters', label: 'Starters', content: 'Bruschetta, Burrata salad, Garlic bread' },
      { value: 'mains', label: 'Mains', content: 'Margherita pizza, Spaghetti carbonara' },
      { value: 'desserts', label: 'Desserts', content: 'Tiramisu, Panna cotta, Lemon sorbet' },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('tab', { name: 'Mains' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    await expect(canvas.getByRole('tabpanel', { name: 'Mains' })).toHaveTextContent(
      'Margherita pizza'
    )

    await userEvent.click(canvas.getByRole('tab', { name: 'Desserts' }))
    await expect(canvas.getByRole('tab', { name: 'Desserts' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    await expect(await canvas.findByRole('tabpanel', { name: 'Desserts' })).toHaveTextContent(
      'Tiramisu'
    )
  },
})

/** Controlled: `value` and `onValueChange` keep the active tab in state, so the page can react to it. */
export const ControlledDeliveryOrPickup = meta.story({
  args: {
    tabs: [
      { value: 'delivery', label: 'Delivery', content: 'To 12 Canal Street in 30 to 45 minutes' },
      { value: 'pickup', label: 'Pickup', content: 'Ready at 48 Harbour Road in 15 minutes' },
    ],
  },
  render: function Render(args) {
    const [method, setMethod] = useState('delivery')

    return (
      <div>
        <Tabs {...args} value={method} onValueChange={setMethod} />
        <Body size="S">{method === 'delivery' ? 'Delivery fee: €2.50' : 'No delivery fee'}</Body>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('Delivery fee: €2.50')).toBeVisible()

    await userEvent.click(canvas.getByRole('tab', { name: 'Pickup' }))
    await expect(canvas.getByRole('tab', { name: 'Pickup' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    await expect(canvas.getByText('No delivery fee')).toBeVisible()
  },
})

/** A disabled tab cannot be selected; the active tab and `onValueChange` stay untouched. */
export const WithDisabledTab = meta.story({
  args: {
    defaultValue: 'active',
    onValueChange: fn(),
    tabs: [
      { value: 'active', label: 'Active orders', content: 'Sushi Corner, arriving at 20:15' },
      { value: 'past', label: 'Past orders', content: 'Burger Palace, delivered on 3 May' },
      { value: 'refunds', label: 'Refunds', content: 'No refunds yet', disabled: true },
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    const refunds = canvas.getByRole('tab', { name: 'Refunds' })

    await userEvent.click(refunds)
    await expect(refunds).toHaveAttribute('aria-selected', 'false')
    await expect(canvas.getByRole('tab', { name: 'Active orders' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

/** Panel `content` takes any node: here each panel composes text with an action. */
export const PanelsWithComposedContent = meta.story({
  args: {
    defaultValue: 'active',
    tabs: [
      {
        value: 'active',
        label: 'Active orders',
        content: (
          <div>
            <Body fontWeight="bold">Sushi Corner</Body>
            <Body size="S">Arriving at 20:15</Body>
            <Button clear>Track order</Button>
          </div>
        ),
      },
      {
        value: 'past',
        label: 'Past orders',
        content: (
          <div>
            <Body fontWeight="bold">Burger Palace</Body>
            <Body size="S">Delivered on 3 May</Body>
            <Button clear>Order again</Button>
          </div>
        ),
      },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Past orders' }))
    await expect(await canvas.findByRole('button', { name: 'Order again' })).toBeVisible()
  },
})

/** First tab active by default. Arrow keys move focus; Enter selects the focused tab. */
export const ArrowKeysMoveFocusEnterSelects = meta.story({
  args: {
    tabs: [
      { value: 'menu', label: 'Menu', content: '24 dishes, from €6.00' },
      { value: 'reviews', label: 'Reviews', content: '★ 4.6 from 212 reviews' },
      { value: 'info', label: 'Info', content: 'Open today, 11:30 to 22:30' },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    const menu = canvas.getByRole('tab', { name: 'Menu' })
    const reviews = canvas.getByRole('tab', { name: 'Reviews' })
    await expect(menu).toHaveAttribute('aria-selected', 'true')

    await userEvent.tab()
    await expect(menu).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(reviews).toHaveFocus()
    await expect(reviews).toHaveAttribute('aria-selected', 'false')

    await userEvent.keyboard('{Enter}')
    await expect(reviews).toHaveAttribute('aria-selected', 'true')
    await expect(await canvas.findByRole('tabpanel', { name: 'Reviews' })).toHaveTextContent(
      '4.6 from 212 reviews'
    )
  },
})
