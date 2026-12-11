import { useState } from 'react'
import { expect, fn, waitFor, within } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { Button } from '../Button'
import { Select } from '../Select'

import { Sidebar } from './Sidebar'

const meta = preview.meta({
  component: Sidebar,
  tags: ['ai-generated'],
})

/** Controlled wiring: a Button sets `isOpen`; `onClose` resets it. The cart keeps its total in `footer`. */
export const CartOpenedFromTriggerButton = meta.story({
  args: { isOpen: false, onClose: fn(), title: 'Your order' },
  render: function Render(args) {
    const [isOpen, setIsOpen] = useState(false)

    return (
      <>
        <Button icon="cart" onClick={() => setIsOpen(true)}>
          View cart
        </Button>
        <Sidebar
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          footer={
            <div style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Body fontWeight="bold">Total</Body>
                <Body fontWeight="bold">€33.50</Body>
              </div>
              <Button large>Go to checkout</Button>
            </div>
          }
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Body>2 × Margherita pizza</Body>
            <Body>€25.00</Body>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Body>1 × Tiramisu</Body>
            <Body>€6.00</Body>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Body>Delivery</Body>
            <Body>€2.50</Body>
          </div>
        </Sidebar>
      </>
    )
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    const trigger = canvas.getByRole('button', { name: 'View cart' })

    await userEvent.click(trigger)
    const dialog = await body.findByRole('dialog', { name: 'Your order' })
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(within(dialog).getByRole('button', { name: 'Go to checkout' })).toBeVisible()

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument())
  },
})

/** The open state without `footer`: the content takes the panel and no footer bar is rendered. */
export const OpenContentOnly = meta.story({
  args: { isOpen: true, onClose: fn(), title: 'Order details' },
  render: (args) => (
    <Sidebar {...args}>
      <Body fontWeight="bold">Sushi Corner</Body>
      <Body>Order #4821, placed today at 19:42</Body>
      <Body>1 × Salmon nigiri set, 2 × Miso soup</Body>
      <Body>Delivering to 12 Canal Street. Arriving in about 25 minutes.</Body>
    </Sidebar>
  ),
})

/** Form controls as content, with the action that applies them pinned in `footer`. */
export const OpenFiltersWithFooterAction = meta.story({
  args: { isOpen: true, onClose: fn(), title: 'Filter restaurants' },
  render: function Render(args) {
    const [cuisine, setCuisine] = useState<string | number>('Any cuisine')
    const [sort, setSort] = useState<string | number>('Fastest delivery')

    return (
      <Sidebar
        {...args}
        footer={
          <div style={{ display: 'flex', flex: 1, alignItems: 'flex-start', gap: '1rem' }}>
            <Button clear>Clear all</Button>
            <Button>Show 12 restaurants</Button>
          </div>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <Select
            label="Cuisine"
            options={['Any cuisine', 'Italian', 'Japanese', 'Mexican']}
            value={cuisine}
            onChange={setCuisine}
          />
          <Select
            label="Sort by"
            options={['Fastest delivery', 'Top rated', 'Lowest delivery fee']}
            value={sort}
            onChange={setSort}
          />
        </div>
      </Sidebar>
    )
  },
  play: async ({ canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    const dialog = await body.findByRole('dialog', { name: 'Filter restaurants' })
    const cuisine = within(dialog).getByRole('combobox', { name: 'Cuisine' })

    await userEvent.selectOptions(cuisine, 'Japanese')
    await expect(cuisine).toHaveValue('Japanese')
  },
})

/** Overflowing content scrolls inside the panel while the top bar and footer stay in place. */
export const LongContentScrollsAboveFooter = meta.story({
  // Known component issue: the scrolling content area is not keyboard focusable
  // (axe `scrollable-region-focusable`) when it holds no focusable element.
  parameters: { a11y: { test: 'todo' } },
  args: { isOpen: true, onClose: fn(), title: 'Your order' },
  render: (args) => (
    <Sidebar
      {...args}
      footer={
        <div style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Body fontWeight="bold">Total</Body>
            <Body fontWeight="bold">€186.00</Body>
          </div>
          <Button large>Go to checkout</Button>
        </div>
      }
    >
      {[
        'Margherita pizza',
        'Quattro formaggi pizza',
        'Burrata salad',
        'Garlic bread',
        'Spaghetti carbonara',
        'Penne arrabbiata',
        'Mushroom risotto',
        'Beef lasagne',
        'Caprese salad',
        'Tiramisu',
        'Panna cotta',
        'Lemon sorbet',
        'Sparkling water',
        'Blood orange soda',
        'Espresso',
      ].map((dish) => (
        <div key={dish} style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Body>2 × {dish}</Body>
          <Body>€12.40</Body>
        </div>
      ))}
    </Sidebar>
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body)
    const dialog = await body.findByRole('dialog', { name: 'Your order' })
    const content = within(dialog).getByTestId('sidebar-content')

    await expect(content.scrollHeight).toBeGreaterThan(content.clientHeight)
    await expect(within(dialog).getByRole('button', { name: 'Go to checkout' })).toBeVisible()
  },
})

/** The built-in close button, named "close sidebar", calls `onClose`. */
export const CloseButtonCallsOnClose = meta.story({
  args: { isOpen: true, onClose: fn(), title: 'Your order' },
  render: (args) => (
    <Sidebar {...args}>
      <Body>Your cart is empty. Add a dish from the menu to start an order.</Body>
    </Sidebar>
  ),
  play: async ({ args, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(await body.findByRole('button', { name: 'close sidebar' }))
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

/** A press on the backdrop beside the panel calls `onClose`, like Escape does. */
export const OutsidePressCallsOnClose = meta.story({
  args: { isOpen: true, onClose: fn(), title: 'Your order' },
  render: (args) => (
    <Sidebar {...args}>
      <Body>Your cart is empty. Add a dish from the menu to start an order.</Body>
    </Sidebar>
  ),
  play: async ({ args, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    await body.findByRole('dialog', { name: 'Your order' })

    await userEvent.click(body.getByTestId('sidebar-backdrop'))
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})
