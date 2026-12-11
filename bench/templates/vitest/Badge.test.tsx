import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

import { Badge } from '../../../../src/components/Badge/Badge'

test('Neutral', () => {
  render(<Badge text="vegan" />)
  expect(screen.getByText('vegan')).toBeVisible()
})

test('Positive', () => {
  render(<Badge text="new" variant="positive" />)
})

test('Anatomy', () => {
  render(<Badge text="vegan" />)
})
