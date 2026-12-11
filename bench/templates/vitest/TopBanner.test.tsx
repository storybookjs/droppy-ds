import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

import { TopBanner } from '../../../../src/components/TopBanner/TopBanner'
import { photoDataUri } from '../photo'

test('Default', () => {
  render(<TopBanner title="Burger Palace" />)
  expect(screen.getByRole('heading', { level: 1, name: 'Burger Palace' })).toBeVisible()
})

test('WithPhoto', () => {
  render(<TopBanner title="Burger Palace" photoUrl={photoDataUri} />)
  expect(screen.getByRole('heading', { name: 'Burger Palace' })).toHaveClass(
    'droppy-TopBanner__heading--onPhoto'
  )
})

test('DeeperLevel', () => {
  render(<TopBanner title="Burger Palace" level={2} />)
  expect(screen.getByRole('heading', { level: 2, name: 'Burger Palace' })).toBeVisible()
})

test('WithoutTitle', () => {
  render(<TopBanner photoUrl={photoDataUri} />)
  expect(screen.queryByRole('heading')).not.toBeInTheDocument()
})

test('Anatomy', () => {
  render(<TopBanner title="Burger Palace" photoUrl={photoDataUri} />)
})
