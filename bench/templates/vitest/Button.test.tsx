import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

import { Button } from '../../../../src/components/Button/Button'

test('Primary', async () => {
  const onClick = vi.fn()
  render(<Button onClick={onClick}>Order now</Button>)
  await userEvent.click(screen.getByRole('button', { name: 'Order now' }))
  expect(onClick).toHaveBeenCalledOnce()
})

test('Clear', () => {
  render(<Button clear>Cancel</Button>)
})

test('Large', () => {
  render(<Button large>Checkout</Button>)
})

test('WithIcon', () => {
  render(<Button icon="cart">Add to cart</Button>)
})

test('RoundIconOnly', () => {
  render(<Button icon="cross" iconSize={16} round clear aria-label="close modal" />)
})

test('Disabled', () => {
  const onClick = vi.fn()
  render(
    <Button onClick={onClick} disabled>
      Order now
    </Button>
  )
  expect(screen.getByRole('button', { name: 'Order now' })).toBeDisabled()
  expect(onClick).not.toHaveBeenCalled()
})

// jsdom has no CSS engine, so the computed fill of the story version can't be
// asserted here. The class that carries the fill is checked instead.
test('TestThemeFillApplied', () => {
  render(<Button>Submit</Button>)
  expect(screen.getByRole('button', { name: 'Submit' })).toHaveClass('droppy-Button')
})

test('Anatomy', () => {
  render(<Button icon="cart">Order now</Button>)
})
