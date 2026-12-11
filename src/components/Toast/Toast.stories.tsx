import type { Decorator } from '@storybook/react-vite'
import { expect, waitFor, within } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Button } from '../Button'

import { ToastProvider, type ToastProviderProps, useToast } from './Toast'

const meta = preview.meta({
  component: ToastProvider,
  tags: ['ai-generated'],
})

/**
 * Stands in for the `ToastProvider` an app renders once at its root, so the
 * stories below show only the component that raises the toast.
 */
const withToastProvider: Decorator<ToastProviderProps> = (Story, { args }) => (
  <ToastProvider {...args}>
    <Story />
  </ToastProvider>
)

/** The full wiring: `ToastProvider` wraps the tree once; a component beneath it calls `useToast().add`. */
export const ProviderWithAddToCartTrigger = meta.story({
  render: function Render(args) {
    // Its own component, because `useToast` only works beneath the provider.
    function AddToCartButton() {
      const toast = useToast()

      return (
        <Button
          onClick={() => toast.add({ title: 'Added to cart', description: '1 × Margherita pizza' })}
        >
          Add to cart
        </Button>
      )
    }

    return (
      <ToastProvider {...args}>
        <AddToCartButton />
      </ToastProvider>
    )
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Add to cart' }))
    const toast = await body.findByRole('dialog', { name: 'Added to cart' })
    await waitFor(() => expect(toast).toBeVisible())
    await expect(within(toast).getByText('1 × Margherita pizza')).toBeVisible()

    await userEvent.click(within(toast).getByText('Dismiss'))
    await waitFor(() => expect(toast).not.toBeInTheDocument())
  },
})

/** `type: 'error'` colours the text for a failed action. Say what went wrong and what to do next. */
export const ErrorTypeForFailedAction = meta.story({
  decorators: [withToastProvider],
  render: function Render() {
    const toast = useToast()

    return (
      <Button
        onClick={() =>
          toast.add({
            type: 'error',
            title: 'Could not place order',
            description: 'Your card was declined. Check your payment details and try again.',
          })
        }
      >
        Place order
      </Button>
    )
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Place order' }))
    const toast = await body.findByRole('dialog', { name: 'Could not place order' })
    await waitFor(() => expect(toast).toBeVisible())
    await expect(toast).toHaveAttribute('data-type', 'error')
  },
})

/** `promise` shows a loading toast, then swaps it for the success or error toast when the work settles. */
export const PromiseFromLoadingToSuccess = meta.story({
  decorators: [withToastProvider],
  render: function Render() {
    const toast = useToast()
    const placeOrder = () => new Promise<void>((resolve) => setTimeout(resolve, 600))

    return (
      <Button
        onClick={() =>
          toast.promise(placeOrder(), {
            loading: { title: 'Placing your order' },
            success: { title: 'Order placed', description: 'Sushi Corner is preparing it.' },
            error: { title: 'Could not place order', description: 'Try again in a moment.' },
          })
        }
      >
        Place order
      </Button>
    )
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Place order' }))
    await waitFor(() =>
      expect(body.getByRole('dialog', { name: 'Placing your order' })).toBeVisible()
    )
    await waitFor(() => expect(body.getByRole('dialog', { name: 'Order placed' })).toBeVisible())
    await expect(body.queryByText('Placing your order')).not.toBeInTheDocument()
  },
})

/** A toast with a title and no description, for a confirmation that needs no detail. */
export const TitleOnly = meta.story({
  decorators: [withToastProvider],
  render: function Render() {
    const toast = useToast()

    return (
      <Button clear onClick={() => toast.add({ title: 'Address saved' })}>
        Save address
      </Button>
    )
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Save address' }))
    await waitFor(() => expect(body.getByRole('dialog', { name: 'Address saved' })).toBeVisible())
  },
})

/** Provider `timeout` of 1000 ms: the toast leaves on its own after that delay. */
export const AutoDismissesAfterTimeout = meta.story({
  args: { timeout: 1000 },
  decorators: [withToastProvider],
  render: function Render() {
    const toast = useToast()

    return (
      <Button clear onClick={() => toast.add({ title: 'Promo code applied' })}>
        Apply promo code
      </Button>
    )
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Apply promo code' }))
    const toast = await body.findByRole('dialog', { name: 'Promo code applied' })
    await waitFor(() => expect(toast).not.toBeInTheDocument(), { timeout: 4000 })
  },
})

/** `timeout: 0` on one toast keeps it until the person presses "Dismiss". */
export const PersistentUntilDismissed = meta.story({
  decorators: [withToastProvider],
  render: function Render() {
    const toast = useToast()

    return (
      <Button
        clear
        onClick={() =>
          toast.add({
            timeout: 0,
            title: 'Burger Palace is closing soon',
            description: 'Place your order in the next 10 minutes.',
          })
        }
      >
        Open restaurant
      </Button>
    )
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Open restaurant' }))
    const toast = await body.findByRole('dialog', { name: 'Burger Palace is closing soon' })
    await waitFor(() => expect(toast).toBeVisible())

    await userEvent.click(within(toast).getByText('Dismiss'))
    await waitFor(() => expect(toast).not.toBeInTheDocument())
  },
})

/** Toasts stack behind the newest; past the provider's `limit`, older ones are hidden. */
export const StackCappedByLimit = meta.story({
  args: { limit: 2 },
  decorators: [withToastProvider],
  render: function Render() {
    const toast = useToast()

    return (
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Button clear onClick={() => toast.add({ title: 'Margherita pizza added' })}>
          Add pizza
        </Button>
        <Button clear onClick={() => toast.add({ title: 'Tiramisu added' })}>
          Add tiramisu
        </Button>
        <Button clear onClick={() => toast.add({ title: 'Espresso added' })}>
          Add espresso
        </Button>
      </div>
    )
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Add pizza' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Add tiramisu' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Add espresso' }))

    await waitFor(() => expect(body.getByText('Espresso added')).toBeVisible())
    await waitFor(() =>
      expect(
        body.getByText('Margherita pizza added').closest('[data-part="toast"]')
      ).toHaveAttribute('data-limited')
    )
  },
})
