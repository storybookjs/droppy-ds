import { useEffect } from 'react'
import { expect, waitFor, within } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Button } from '../Button'
import { ToastProvider, useToast } from './Toast'

// Any component beneath the provider raises toasts through the hook.
const PlaceOrderButton = () => {
  const toast = useToast()

  return (
    <Button
      onClick={() => toast.add({ title: 'Order placed', description: 'Your food is on its way.' })}
    >
      Place order
    </Button>
  )
}

// Raises one toast as soon as it mounts, for a canvas that shows the toast itself.
const RaiseOnMount = () => {
  const toast = useToast()

  useEffect(() => {
    toast.add({ title: 'Order placed', description: 'Your food is on its way.' })
    // eslint-disable-next-line react-hooks/exhaustive-deps -- raise once, not on every manager update
  }, [])

  return null
}

const meta = preview.meta({
  component: ToastProvider,
  tags: ['ai-generated'],
  args: { children: <PlaceOrderButton /> },
})

export const Default = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    // The toast stack portals to document.body, outside the story's canvas.
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole('button', { name: 'Place order' }))
    await expect(await body.findByText('Order placed')).toBeVisible()
    await expect(body.getByText('Your food is on its way.')).toBeVisible()
    // Base UI renders the close button aria-hidden until the toast is hovered,
    // as a pointer user does before reaching for it.
    await userEvent.hover(body.getByRole('dialog', { name: 'Order placed' }))
    await userEvent.click(body.getByRole('button', { name: 'Dismiss' }))
    await waitFor(() => expect(body.queryByText('Order placed')).not.toBeInTheDocument())
  },
})

export const NoAutoDismiss = meta.story({
  args: { timeout: 0 },
})

export const LimitedToOne = meta.story({
  args: { limit: 1 },
})

export const Anatomy = meta.story({
  args: { timeout: 0, children: <RaiseOnMount /> },
  parameters: {
    anatomy: {
      parts: [
        { id: 'root', name: 'Viewport', description: 'The stack region the toasts portal into.' },
        {
          id: 'toast',
          name: 'Toast',
          description: 'One notification; owns the enter/exit states.',
        },
        {
          id: 'content',
          name: 'Content',
          description: 'Lays the text out against the close button.',
        },
        { id: 'title', name: 'Title', description: 'The headline.' },
        { id: 'description', name: 'Description', description: 'The supporting line.' },
        {
          id: 'close',
          name: 'Close',
          description: '`aria-hidden` until the stack is hovered or focused.',
        },
      ],
    },
  },
})
