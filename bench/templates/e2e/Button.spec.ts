import { expect, test } from '@playwright/test'

test('Primary', async ({ page }) => {
  await page.goto('/Button/Primary')
  await page.getByRole('button', { name: 'Order now' }).click()
  await expect(page.getByTestId('log')).toHaveText('"click"')
})

test('Disabled', async ({ page }) => {
  await page.goto('/Button/Disabled')
  await expect(page.getByRole('button', { name: 'Order now' })).toBeDisabled()
  await expect(page.getByTestId('log')).toBeEmpty()
})

test('TestThemeFillApplied', async ({ page }) => {
  await page.goto('/Button/TestThemeFillApplied')
  await expect(page.getByRole('button', { name: 'Submit' })).toHaveCSS(
    'background-color',
    'rgb(32, 32, 32)'
  )
})

test('Clear', async ({ page }) => {
  await page.goto('/Button/Clear')
  await expect(page.getByTestId('page')).toBeVisible()
})

test('Large', async ({ page }) => {
  await page.goto('/Button/Large')
  await expect(page.getByTestId('page')).toBeVisible()
})

test('WithIcon', async ({ page }) => {
  await page.goto('/Button/WithIcon')
  await expect(page.getByTestId('page')).toBeVisible()
})

test('RoundIconOnly', async ({ page }) => {
  await page.goto('/Button/RoundIconOnly')
  await expect(page.getByTestId('page')).toBeVisible()
})

test('Anatomy', async ({ page }) => {
  await page.goto('/Button/Anatomy')
  await expect(page.getByTestId('page')).toBeVisible()
})
