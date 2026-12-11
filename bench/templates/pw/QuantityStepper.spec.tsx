import { expect, test } from '@playwright/experimental-ct-react'

import { QuantityStepper } from '../../../../src/components/QuantityStepper/QuantityStepper'

test('Default', async ({ mount, page }) => {
  const calls: number[] = []
  await mount(<QuantityStepper value={2} onChange={(value) => calls.push(value)} />)
  await page.getByRole('button', { name: 'increase quantity by one' }).click()
  expect(calls.at(-1)).toBe(3)
  await page.getByRole('button', { name: 'decrease quantity by one' }).click()
  expect(calls.at(-1)).toBe(1)
})

test('AtMinimum', async ({ mount, page }) => {
  await mount(<QuantityStepper value={1} onChange={() => {}} />)
  await expect(page.getByRole('button', { name: 'decrease quantity by one' })).toBeDisabled()
  await expect(page.getByRole('button', { name: 'increase quantity by one' })).toBeEnabled()
})

test('AtMaximum', async ({ mount, page }) => {
  await mount(<QuantityStepper value={10} onChange={() => {}} />)
  await expect(page.getByRole('button', { name: 'increase quantity by one' })).toBeDisabled()
  await expect(page.getByRole('button', { name: 'decrease quantity by one' })).toBeEnabled()
})

test('CustomRange', async ({ mount }) => {
  await mount(
    <QuantityStepper value={0} min={0} max={3} aria-label="extra toppings" onChange={() => {}} />
  )
})

test('Anatomy', async ({ mount }) => {
  await mount(<QuantityStepper value={2} onChange={() => {}} />)
})
