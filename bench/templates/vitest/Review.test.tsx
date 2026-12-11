import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

import { Review } from '../../../../src/components/Review/Review'

test('VeryGood', () => {
  render(<Review rating={4.5} />)
  expect(screen.getByText('★ 4.5 Very good')).toBeVisible()
})

test('Excellent', () => {
  render(<Review rating={5} />)
  expect(screen.getByText('★ 5.0 Excellent')).toBeVisible()
})

test('Adequate', () => {
  render(<Review rating={3.2} />)
})

test('VeryPoor', () => {
  render(<Review rating={1.5} />)
})

test('NoReviews', () => {
  render(<Review />)
  expect(screen.getByText('No reviews yet')).toBeVisible()
})

test('CustomColor', () => {
  render(<Review rating={4.5} color="var(--ds-color-text-primary)" />)
})

test('Anatomy', () => {
  render(<Review rating={4.5} />)
})
