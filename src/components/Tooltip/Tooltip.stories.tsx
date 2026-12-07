import { expect, waitFor, within } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { IconButton } from '../IconButton'
import { Tooltip, TooltipProvider } from './Tooltip'

const meta = preview.meta({
  component: Tooltip,
  tags: ['ai-generated'],
  args: {
    label: 'Add to cart',
    children: <IconButton name="cart" aria-label="Add to cart" />,
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '4rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <Story />
      </div>
    ),
  ],
})

export const Default = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    // The tip portals to document.body and opens after Base UI's hover delay. The
    // trigger carries the accessible name itself, so the tip's text is the only
    // "Add to cart" text node.
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.hover(canvas.getByRole('button', { name: 'Add to cart' }))
    const tip = await body.findByText('Add to cart', {}, { timeout: 3000 })
    // The popup mounts at opacity 0 (`data-starting-style`) and fades in.
    await waitFor(() => expect(tip).toBeVisible())
  },
})

export const OpenedByFocus = meta.story({
  play: async ({ canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.tab()
    const tip = await body.findByText('Add to cart', {}, { timeout: 3000 })
    await waitFor(() => expect(tip).toBeVisible())
  },
})

export const LargerOffset = meta.story({
  args: { sideOffset: 16 },
})

// Neighbouring controls share one delay, so moving between them does not replay it.
export const Grouped = meta.story({
  render: (args) => (
    <TooltipProvider>
      <Tooltip {...args} label="Previous">
        <IconButton name="arrow-left" aria-label="Previous" />
      </Tooltip>
      <Tooltip {...args} label="Next">
        <IconButton name="arrow-right" aria-label="Next" />
      </Tooltip>
    </TooltipProvider>
  ),
})

export const Anatomy = meta.story({
  parameters: {
    anatomy: {
      parts: [
        {
          id: 'trigger',
          name: 'Trigger',
          description: 'The child element itself — `Tooltip` does not wrap it in anything.',
        },
        {
          id: 'popup',
          name: 'Popup',
          description: 'The tip, portalled to the body and positioned beside the trigger.',
        },
      ],
    },
  },
})
