import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

import { QuantityStepper } from '../../../../src/components/QuantityStepper/QuantityStepper'

test('Default', async () => {
  const onChange = vi.fn()
  render(<QuantityStepper value={2} onChange={onChange} />)
  await userEvent.click(screen.getByRole('button', { name: 'increase quantity by one' }))
  expect(onChange).toHaveBeenLastCalledWith(3)
  await userEvent.click(screen.getByRole('button', { name: 'decrease quantity by one' }))
  expect(onChange).toHaveBeenLastCalledWith(1)
})

test('AtMinimum', () => {
  render(<QuantityStepper value={1} onChange={vi.fn()} />)
  expect(screen.getByRole('button', { name: 'decrease quantity by one' })).toBeDisabled()
  expect(screen.getByRole('button', { name: 'increase quantity by one' })).toBeEnabled()
})

test('AtMaximum', () => {
  render(<QuantityStepper value={10} onChange={vi.fn()} />)
  expect(screen.getByRole('button', { name: 'increase quantity by one' })).toBeDisabled()
  expect(screen.getByRole('button', { name: 'decrease quantity by one' })).toBeEnabled()
})

test('CustomRange', () => {
  render(
    <QuantityStepper value={0} min={0} max={3} aria-label="extra toppings" onChange={vi.fn()} />
  )
})

test('Anatomy', () => {
  render(<QuantityStepper value={2} onChange={vi.fn()} />)
})
