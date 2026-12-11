import { expect, test } from '@playwright/test'

test('Neutral', async ({ page }) => {
  await page.goto('/Badge/Neutral')
  await expect(page.getByText('vegan')).toBeVisible()
})

test('Positive', async ({ page }) => {
  await page.goto('/Badge/Positive')
  await expect(page.getByTestId('page')).toBeVisible()
})

test('Anatomy', async ({ page }) => {
  await page.goto('/Badge/Anatomy')
  await expect(page.getByTestId('page')).toBeVisible()
})
