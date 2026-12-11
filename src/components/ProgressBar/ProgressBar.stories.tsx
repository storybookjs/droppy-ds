import { useState } from 'react'
import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { Button } from '../Button'
import { Heading } from '../Heading'
import { ProgressBar } from './ProgressBar'

const meta = preview.meta({
  component: ProgressBar,
  tags: ['ai-generated'],
})

/** Step 2 of a 3-step checkout: `value` is the step, `max` the step count, the copy is the caller's. */
export const CheckoutStepProgress = meta.story({
  args: { value: 2, max: 3, label: 'Checkout progress' },
  render: (args) => (
    <div style={{ maxWidth: 420 }}>
      <Body size="S">Step 2 of 3: Delivery details</Body>
      <ProgressBar {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Checkout progress' })
    await expect(bar).toHaveAttribute('aria-valuenow', '2')
    await expect(bar).toHaveAttribute('aria-valuemax', '3')
  },
})

/** The fill follows `value` as the person moves forward and back through the steps. */
export const AdvancesWithCheckoutSteps = meta.story({
  args: { value: 1, max: 3, label: 'Checkout progress' },
  render: function Render(args) {
    const steps = ['Contact details', 'Delivery details', 'Payment']
    const [step, setStep] = useState(1)
    return (
      <div style={{ maxWidth: 420 }}>
        <Body size="S">
          Step {step} of {steps.length}: {steps[step - 1]}
        </Body>
        <ProgressBar {...args} value={step} max={steps.length} />
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <Button clear disabled={step === 1} onClick={() => setStep(step - 1)}>
            Back
          </Button>
          <Button disabled={step === steps.length} onClick={() => setStep(step + 1)}>
            Continue
          </Button>
        </div>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Checkout progress' })
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }))
    await expect(bar).toHaveAttribute('aria-valuenow', '2')
    await expect(canvas.getByText('Step 2 of 3: Delivery details')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Back' }))
    await expect(bar).toHaveAttribute('aria-valuenow', '1')
  },
})

/** `aria-labelledby` is forwarded, so a visible heading can name the bar instead of `label`. */
export const LabelledByVisibleHeading = meta.story({
  args: { value: 1, max: 4, 'aria-labelledby': 'order-tracking-title' },
  render: (args) => (
    <div style={{ maxWidth: 420 }}>
      <Heading id="order-tracking-title" level={2} size={4}>
        Order tracking
      </Heading>
      <Body size="S">Order received. The kitchen starts cooking next.</Body>
      <ProgressBar {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar', { name: 'Order tracking' })).toHaveAttribute(
      'aria-valuenow',
      '1'
    )
  },
})

/** `value={0}`: only the empty track shows, before the first step is complete. */
export const EmptyTrackAtZero = meta.story({
  args: { value: 0, max: 3, label: 'Checkout progress' },
})

/** `value` equal to `max` fills the whole track. */
export const FullTrackAtMax = meta.story({
  args: { value: 3, max: 3, label: 'Checkout progress' },
})

/** Without `max` the value is read against 100, i.e. as a percentage. */
export const PercentageOfDefaultMax = meta.story({
  args: { value: 40, label: 'Menu photo upload' },
})

/**
 * Regression test, hidden from agents: a value outside the range is clamped
 * before it reaches `aria-valuenow` and the fill width.
 */
export const TestClampsValueToRange = meta.story({
  tags: ['!manifest'],
  args: { value: 7, max: 5, label: 'Checkout progress' },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('progressbar', { name: 'Checkout progress' })
    await expect(bar).toHaveAttribute('aria-valuenow', '5')
    await expect((bar.firstElementChild as HTMLElement).style.width).toBe('100%')
  },
})
