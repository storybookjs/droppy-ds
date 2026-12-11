import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'

import { Input } from '../../../../src/components/Input/Input'

test('Default', async () => {
  render(<Input label="Email" type="email" placeholder="you@example.com" />)
  const input = screen.getByLabelText('Email')
  await userEvent.type(input, 'jane@example.com')
  expect(input).toHaveValue('jane@example.com')
})

test('WithError', () => {
  render(
    <Input label="Email" type="email" defaultValue="jane@" error="Enter a valid email address" />
  )
  expect(screen.getByLabelText('Email')).toHaveAccessibleDescription(
    'Enter a valid email address'
  )
})

test('Disabled', () => {
  render(<Input label="Delivery address" defaultValue="12 Market Street" disabled />)
})

test('Anatomy', () => {
  render(<Input label="Full name" defaultValue="Jane" error="Enter your full name" />)
})
