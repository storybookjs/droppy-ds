import { useState } from 'react'
import { expect, fn, waitFor, within } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Button } from '../Button'
import { Heading } from '../Heading'
import { Modal, type ModalProps } from './Modal'

const orderSummary = (
  <>
    <Heading level={2}>Your order</Heading>
    <Body>2 × Classic smash burger</Body>
    <Body>1 × Loaded fries</Body>
    <Button large>Go to checkout</Button>
  </>
)

const meta = preview.meta({
  component: Modal,
  tags: ['ai-generated'],
  args: { isOpen: true, onClose: fn(), 'aria-label': 'Order summary', children: orderSummary },
})

export const Open = meta.story({
  play: async ({ args, canvasElement, userEvent }) => {
    // The dialog portals to document.body, outside the story's canvas.
    const body = within(canvasElement.ownerDocument.body)
    const dialog = await body.findByRole('dialog', { name: 'Order summary' })
    await expect(dialog).toBeVisible()
    await userEvent.click(body.getByRole('button', { name: 'close modal' }))
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

// The way an app uses it: a button owns the open state, and the modal reports
// every way of closing (close button, Escape, outside press) through `onClose`.
const ModalWithTrigger = ({ onClose, ...props }: ModalProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>View order</Button>
      <Modal
        {...props}
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false)
          onClose()
        }}
      />
    </>
  )
}

export const OpenedFromButton = meta.story({
  args: { isOpen: false },
  render: (args) => <ModalWithTrigger {...args} />,
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole('button', { name: 'View order' }))
    const dialog = await body.findByRole('dialog', { name: 'Order summary' })
    // The popup mounts at opacity 0 (`data-starting-style`) and fades in.
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

export const Anatomy = meta.story({
  parameters: {
    anatomy: {
      parts: [
        { id: 'backdrop', name: 'Backdrop', description: 'The dimmed layer behind the dialog.' },
        {
          id: 'root',
          name: 'Popup',
          description: 'The dialog card: `aria-modal`, the focus trap, and the shape.',
        },
        { id: 'topbar', name: 'Top bar', description: 'Holds the close affordance.' },
        { id: 'close', name: 'Close', description: 'The round icon button that dismisses.' },
      ],
    },
  },
})
