import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

import { Accordion } from '../../../../src/components/Accordion/Accordion'
import { faqItems } from '../faqItems'

test('Default', async () => {
  const onValueChange = vi.fn()
  render(<Accordion items={faqItems} onValueChange={onValueChange} />)
  const trigger = screen.getByRole('button', { name: 'How long does delivery take?' })
  expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await userEvent.click(trigger)
  expect(trigger).toHaveAttribute('aria-expanded', 'true')
  expect(onValueChange).toHaveBeenCalledWith(['delivery-time'], expect.anything())
  expect(
    await screen.findByText(
      'Most orders arrive within 30 minutes of the restaurant accepting them.'
    )
  ).toBeVisible()
})

test('OpenMultiple', () => {
  render(<Accordion items={faqItems} openMultiple defaultValue={['delivery-time', 'change-order']} />)
})

test('WithDisabledItem', () => {
  render(
    <Accordion
      items={faqItems.map((item) =>
        item.value === 'change-order' ? { ...item, disabled: true } : item
      )}
    />
  )
})

test('Anatomy', () => {
  render(<Accordion items={faqItems} defaultValue={['delivery-time']} />)
})
