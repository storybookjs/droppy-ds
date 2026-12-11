import { expect, test } from '@playwright/test'

test('Default', async ({ page }) => {
  await page.goto('/QuantityStepper/Default')
  await page.getByRole('button', { name: 'increase quantity by one' }).click()
  await expect(page.getByTestId('log')).toHaveText('3')
  await page.getByRole('button', { name: 'decrease quantity by one' }).click()
  await expect(page.getByTestId('log')).toHaveText('3 1')
})

test('AtMinimum', async ({ page }) => {
  await page.goto('/QuantityStepper/AtMinimum')
  await expect(page.getByRole('button', { name: 'decrease quantity by one' })).toBeDisabled()
  await expect(page.getByRole('button', { name: 'increase quantity by one' })).toBeEnabled()
})

test('AtMaximum', async ({ page }) => {
  await page.goto('/QuantityStepper/AtMaximum')
  await expect(page.getByRole('button', { name: 'increase quantity by one' })).toBeDisabled()
  await expect(page.getByRole('button', { name: 'decrease quantity by one' })).toBeEnabled()
})

test('CustomRange', async ({ page }) => {
  await page.goto('/QuantityStepper/CustomRange')
  await expect(page.getByTestId('page')).toBeVisible()
})

test('Anatomy', async ({ page }) => {
  await page.goto('/QuantityStepper/Anatomy')
  await expect(page.getByTestId('page')).toBeVisible()
})
