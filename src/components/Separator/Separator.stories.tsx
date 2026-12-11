import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { Card } from '../Card'
import { Heading } from '../Heading'
import { Review } from '../Review'
import { Separator } from './Separator'

const meta = preview.meta({
  component: Separator,
  tags: ['ai-generated'],
})

/** A horizontal rule sets the total apart from the line items; the parent's `gap` spaces it. */
export const BetweenOrderSummaryRows = meta.story({
  render: (args) => (
    <Card
      padded
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--ds-space-xs)',
        width: '20rem',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Body type="span">Subtotal</Body>
        <Body type="span">€24.50</Body>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Body type="span">Delivery fee</Body>
        <Body type="span">€2.50</Body>
      </div>
      <Separator {...args} />
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Body type="span" fontWeight="bold">
          Total
        </Body>
        <Body type="span" fontWeight="bold">
          €27.00
        </Body>
      </div>
    </Card>
  ),
})

/** `orientation="vertical"` draws a 1.25rem bar between inline details in a flex row. */
export const VerticalBetweenInlineDetails = meta.story({
  args: { orientation: 'vertical' },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--ds-space-2xs)' }}>
      <Review rating={4.6} />
      <Separator {...args} />
      <Body type="span" size="S">
        25 to 35 min
      </Body>
      <Separator {...args} />
      <Body type="span" size="S">
        Free delivery
      </Body>
    </div>
  ),
})

/** Between two headed groups of a menu, where the content changes subject. */
export const BetweenMenuSections = meta.story({
  render: (args) => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--ds-space-sm)',
        width: '24rem',
      }}
    >
      <div>
        <Heading level={3}>Starters</Heading>
        <Body>Crispy onion rings, loaded fries, chicken wings</Body>
      </div>
      <Separator {...args} />
      <div>
        <Heading level={3}>Burgers</Heading>
        <Body>Classic cheeseburger, double smoked, spicy veggie</Body>
      </div>
    </div>
  ),
})

/**
 * Regression test, hidden from agents: both orientations expose
 * `role="separator"` with a matching `aria-orientation`.
 */
export const TestExposesRoleAndOrientation = meta.story({
  tags: ['!manifest'],
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '12rem' }}>
      <Separator {...args} />
      <Separator {...args} orientation="vertical" />
    </div>
  ),
  play: async ({ canvas }) => {
    const [horizontal, vertical] = canvas.getAllByRole('separator')
    await expect(horizontal).toHaveAttribute('aria-orientation', 'horizontal')
    await expect(vertical).toHaveAttribute('aria-orientation', 'vertical')
  },
})
