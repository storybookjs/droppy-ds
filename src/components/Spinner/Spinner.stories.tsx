import { useState } from 'react'
import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { Button } from '../Button'
import { Heading } from '../Heading'
import { Spinner } from './Spinner'

const meta = preview.meta({
  component: Spinner,
  tags: ['ai-generated'],
})

/** A page area waiting for its data: the caller centres the spinner, `label` says what is loading. */
export const LoadingRestaurantMenu = meta.story({
  args: { label: 'Loading menu' },
  render: (args) => (
    <div
      style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 320 }}
    >
      <Spinner {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveAccessibleName('Loading menu')
  },
})

/** With no props the status is announced as "Loading". */
export const DefaultLoadingLabel = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveAccessibleName('Loading')
  },
})

/** Rendered only while the request is pending, then swapped for the content it stood in for. */
export const ReplacedByContentOnceLoaded = meta.story({
  render: function Render() {
    const [status, setStatus] = useState<'idle' | 'loading' | 'loaded'>('idle')
    return (
      <div style={{ minHeight: 180 }}>
        <Button
          clear
          onClick={() => {
            setStatus('loading')
            setTimeout(() => setStatus('loaded'), 600)
          }}
        >
          Refresh order status
        </Button>
        {status === 'loading' && <Spinner label="Loading order status" />}
        {status === 'loaded' && <Body>Your courier is 5 minutes away</Body>}
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Refresh order status' }))
    await expect(canvas.getByRole('status')).toHaveAccessibleName('Loading order status')
    await expect(await canvas.findByText('Your courier is 5 minutes away')).toBeVisible()
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument()
  },
})

/** Visible copy next to the spinner is the caller's own markup; `label` repeats it for screen readers. */
export const WithVisibleMessageBelow = meta.story({
  args: { label: 'Finding a courier near you' },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
      <Spinner {...args} />
      <Heading level={2} size={4}>
        Finding a courier near you
      </Heading>
      <Body size="S">This usually takes less than a minute</Body>
    </div>
  ),
})
