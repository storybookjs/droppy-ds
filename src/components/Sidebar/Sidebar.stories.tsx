import { useState } from 'react'
import { expect, fn, waitFor, within } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Button } from '../Button'
import { Sidebar, type SidebarProps } from './Sidebar'

const order = (
  <ul style={{ margin: 0, paddingLeft: '1rem' }}>
    <li>Margherita — €9.50</li>
    <li>Garlic bread — €4.00</li>
    <li>Sparkling water — €2.50</li>
  </ul>
)

const total = (
  <Body type="span" fontWeight="bold">
    Total — €16.00
  </Body>
)

const meta = preview.meta({
  component: Sidebar,
  tags: ['ai-generated'],
  args: { isOpen: true, title: 'Your order', onClose: fn(), children: order },
})

export const Open = meta.story({
  play: async ({ args, canvasElement, userEvent }) => {
    // The drawer portals to document.body, outside the story's canvas.
    const body = within(canvasElement.ownerDocument.body)
    const dialog = await body.findByRole('dialog', { name: 'Your order' })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.click(body.getByRole('button', { name: 'close sidebar' }))
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

export const WithFooter = meta.story({
  args: { footer: total },
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body)
    await expect(await body.findByText('Total — €16.00')).toBeVisible()
  },
})

// The way an app uses it: a button owns the open state, and the drawer reports
// every way of closing (close button, Escape, swipe, outside press) through `onClose`.
const SidebarWithTrigger = ({ onClose, ...props }: SidebarProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button icon="cart" onClick={() => setIsOpen(true)}>
        View cart
      </Button>
      <Sidebar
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
  args: { isOpen: false, footer: total },
  render: (args) => <SidebarWithTrigger {...args} />,
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole('button', { name: 'View cart' }))
    const dialog = await body.findByRole('dialog', { name: 'Your order' })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

export const Anatomy = meta.story({
  args: { footer: total },
  parameters: {
    anatomy: {
      parts: [
        { id: 'backdrop', name: 'Backdrop', description: 'The dimmed layer behind the panel.' },
        { id: 'root', name: 'Popup', description: 'The sliding panel: focus trap, swipe, shape.' },
        { id: 'topbar', name: 'Top bar', description: 'Holds the title and the close button.' },
        { id: 'title', name: 'Title', description: 'The heading; also names the dialog.' },
        { id: 'close', name: 'Close', description: 'The round icon button that dismisses.' },
        { id: 'content', name: 'Content', description: 'The scrolling region between the two.' },
        { id: 'footer', name: 'Footer', description: 'Pinned to the bottom; absent without one.' },
      ],
    },
  },
})
