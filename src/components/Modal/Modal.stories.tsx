import { useState } from 'react'
import { expect, fn, waitFor, within } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { Button } from '../Button'
import { Heading } from '../Heading'
import { QuantityStepper } from '../QuantityStepper'

import { Modal } from './Modal'

const meta = preview.meta({
  component: Modal,
  tags: ['ai-generated'],
})

/** Controlled wiring: a Button sets `isOpen`; `onClose` resets it on Escape, close or outside press. */
export const OpenedFromTriggerButton = meta.story({
  args: { isOpen: false, onClose: fn(), 'aria-label': 'Remove Margherita pizza from cart' },
  render: function Render(args) {
    const [isOpen, setIsOpen] = useState(false)
    const close = () => setIsOpen(false)

    return (
      <>
        <Button clear onClick={() => setIsOpen(true)}>
          Remove from cart
        </Button>
        <Modal {...args} isOpen={isOpen} onClose={close}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--ds-space-xs)',
              padding: 'var(--ds-space-md) var(--ds-space-sm) var(--ds-space-sm)',
            }}
          >
            <Heading level={2} size={4}>
              Remove Margherita pizza?
            </Heading>
            <Body>It is the only item in your cart, so your order will be cancelled.</Body>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--ds-space-xs)' }}>
              <Button clear onClick={close}>
                Keep item
              </Button>
              <Button onClick={close}>Remove item</Button>
            </div>
          </div>
        </Modal>
      </>
    )
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    const trigger = canvas.getByRole('button', { name: 'Remove from cart' })

    await userEvent.click(trigger)
    const dialog = await body.findByRole('dialog', { name: 'Remove Margherita pizza from cart' })
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(dialog).toHaveFocus()

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument())
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

/** The open state with real content: a dish, a quantity and one filled action. */
export const OpenWithDishQuantity = meta.story({
  args: { isOpen: true, onClose: fn(), 'aria-label': 'Add Margherita pizza to cart' },
  render: function Render(args) {
    const [quantity, setQuantity] = useState(1)

    return (
      <Modal {...args}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--ds-space-xs)',
            padding: 'var(--ds-space-md) var(--ds-space-sm) var(--ds-space-sm)',
          }}
        >
          <Heading level={2} size={4}>
            Margherita pizza
          </Heading>
          <Body>San Marzano tomato, fior di latte and basil on a slow-proved base.</Body>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <QuantityStepper
              value={quantity}
              onChange={setQuantity}
              aria-label="Margherita pizza quantity"
            />
            <Button>Add for €{(quantity * 12.5).toFixed(2)}</Button>
          </div>
        </div>
      </Modal>
    )
  },
  play: async ({ canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    const dialog = await body.findByRole('dialog', { name: 'Add Margherita pizza to cart' })

    await userEvent.click(within(dialog).getByRole('button', { name: 'increase quantity by one' }))
    await expect(within(dialog).getByRole('button', { name: 'Add for €25.00' })).toBeVisible()
  },
})

/** `container` takes a selector, for apps that keep overlays in a dedicated root node. */
export const PortalledIntoContainer = meta.story({
  args: {
    isOpen: true,
    onClose: fn(),
    container: '#overlay-root',
    'aria-label': 'Delivery unavailable',
  },
  decorators: [
    (Story) => (
      <>
        <Story />
        <div id="overlay-root" />
      </>
    ),
  ],
  render: (args) => (
    <Modal {...args}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--ds-space-xs)',
          padding: 'var(--ds-space-md) var(--ds-space-sm) var(--ds-space-sm)',
        }}
      >
        <Heading level={2} size={4}>
          We don't deliver here yet
        </Heading>
        <Body>Burger Palace only delivers within 5 km. Try another address or restaurant.</Body>
      </div>
    </Modal>
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body)
    const dialog = await body.findByRole('dialog', { name: 'Delivery unavailable' })

    await expect(canvasElement.ownerDocument.getElementById('overlay-root')).toContainElement(
      dialog
    )
  },
})

/** The built-in close button, named "close modal", calls `onClose`. */
export const CloseButtonCallsOnClose = meta.story({
  args: { isOpen: true, onClose: fn(), 'aria-label': 'Order placed' },
  render: (args) => (
    <Modal {...args}>
      <div style={{ padding: 'var(--ds-space-md) var(--ds-space-sm) var(--ds-space-sm)' }}>
        <Heading level={2} size={4}>
          Order placed
        </Heading>
        <Body>Sushi Corner is preparing your order. It should arrive in about 35 minutes.</Body>
      </div>
    </Modal>
  ),
  play: async ({ args, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(await body.findByRole('button', { name: 'close modal' }))
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

/** A press on the backdrop outside the dialog calls `onClose`, like Escape does. */
export const OutsidePressCallsOnClose = meta.story({
  args: { isOpen: true, onClose: fn(), 'aria-label': 'Order placed' },
  render: (args) => (
    <Modal {...args}>
      <div style={{ padding: 'var(--ds-space-md) var(--ds-space-sm) var(--ds-space-sm)' }}>
        <Heading level={2} size={4}>
          Order placed
        </Heading>
        <Body>Sushi Corner is preparing your order. It should arrive in about 35 minutes.</Body>
      </div>
    </Modal>
  ),
  play: async ({ args, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    await body.findByRole('dialog', { name: 'Order placed' })

    await userEvent.click(body.getByTestId('modal-backdrop'))
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})
