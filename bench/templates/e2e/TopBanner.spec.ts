import { expect, test } from '@playwright/test'

test('Default', async ({ page }) => {
  await page.goto('/TopBanner/Default')
  await expect(page.getByRole('heading', { level: 1, name: 'Burger Palace' })).toBeVisible()
})

test('WithPhoto', async ({ page }) => {
  await page.goto('/TopBanner/WithPhoto')
  await expect(page.getByRole('heading', { name: 'Burger Palace' })).toHaveClass(
    /droppy-TopBanner__heading--onPhoto/
  )
})

test('DeeperLevel', async ({ page }) => {
  await page.goto('/TopBanner/DeeperLevel')
  await expect(page.getByRole('heading', { level: 2, name: 'Burger Palace' })).toBeVisible()
})

test('WithoutTitle', async ({ page }) => {
  await page.goto('/TopBanner/WithoutTitle')
  await expect(page.getByRole('heading')).toHaveCount(0)
})

test('Anatomy', async ({ page }) => {
  await page.goto('/TopBanner/Anatomy')
  await expect(page.getByTestId('page')).toBeVisible()
})
