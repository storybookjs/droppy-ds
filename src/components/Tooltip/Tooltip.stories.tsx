import { expect, waitFor, within } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Button } from '../Button'

import { Tooltip, TooltipProvider } from './Tooltip'

const meta = preview.meta({
  component: Tooltip,
  tags: ['ai-generated'],
  // Centred so the tip has room to open above its trigger, its default side.
  parameters: { layout: 'centered' },
})

/** An icon-only button with a hint on hover. The button keeps its own `aria-label`. */
export const OnIconOnlyButton = meta.story({
  args: {
    label: 'View cart',
    children: <Button clear round icon="cart" aria-label="View cart" />,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.hover(canvas.getByRole('button', { name: 'View cart' }))
    await waitFor(() => expect(body.getByText('View cart')).toBeVisible())
  },
})

/** Keyboard users get the same hint: it opens when the trigger is focused and closes on Escape. */
export const OpensOnKeyboardFocus = meta.story({
  args: {
    label: 'Switch to dark mode',
    children: <Button clear round icon="moon" aria-label="Switch to dark mode" />,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Switch to dark mode' })).toHaveFocus()
    await waitFor(() => expect(body.getByText('Switch to dark mode')).toBeVisible())

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(body.queryByText('Switch to dark mode')).not.toBeInTheDocument())
  },
})

/** `TooltipProvider` around a toolbar: after the first tip, neighbours open without the delay. */
export const ToolbarSharingDelayWithProvider = meta.story({
  args: {
    label: 'View cart',
    children: <Button clear round icon="cart" aria-label="View cart" />,
  },
  render: (args) => (
    <TooltipProvider>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Tooltip label="Switch to dark mode">
          <Button clear round icon="moon" aria-label="Switch to dark mode" />
        </Tooltip>
        <Tooltip label="Saved restaurants">
          <Button clear round icon="star" aria-label="Saved restaurants" />
        </Tooltip>
        <Tooltip {...args} />
      </div>
    </TooltipProvider>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.hover(canvas.getByRole('button', { name: 'Saved restaurants' }))
    await waitFor(() => expect(body.getByText('Saved restaurants')).toBeVisible())

    await userEvent.hover(canvas.getByRole('button', { name: 'View cart' }))
    await waitFor(() => expect(body.getByText('View cart')).toBeVisible())
    await waitFor(() => expect(body.queryByText('Saved restaurants')).not.toBeInTheDocument())
  },
})

/** `sideOffset` widens the gap between trigger and tip, in pixels (default 8). */
export const WithWiderSideOffset = meta.story({
  args: {
    label: 'Remove from cart',
    sideOffset: 20,
    children: <Button clear round icon="cross" iconSize={16} aria-label="Remove from cart" />,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    const trigger = canvas.getByRole('button', { name: 'Remove from cart' })

    await userEvent.hover(trigger)
    const tip = await body.findByText('Remove from cart')
    await waitFor(() => {
      const triggerBox = trigger.getBoundingClientRect()
      const tipBox = tip.getBoundingClientRect()
      // The tip opens above its trigger, or below when there is no room above.
      const gap = Math.max(triggerBox.top - tipBox.bottom, tipBox.top - triggerBox.bottom)
      expect(Math.round(gap)).toBe(20)
    })
  },
})
