import { expect, test } from '@playwright/test'

test('VeryGood', async ({ page }) => {
  await page.goto('/Review/VeryGood')
  await expect(page.getByText('★ 4.5 Very good')).toBeVisible()
})

test('Excellent', async ({ page }) => {
  await page.goto('/Review/Excellent')
  await expect(page.getByText('★ 5.0 Excellent')).toBeVisible()
})

test('Adequate', async ({ page }) => {
  await page.goto('/Review/Adequate')
  await expect(page.getByTestId('page')).toBeVisible()
})

test('VeryPoor', async ({ page }) => {
  await page.goto('/Review/VeryPoor')
  await expect(page.getByTestId('page')).toBeVisible()
})

test('NoReviews', async ({ page }) => {
  await page.goto('/Review/NoReviews')
  await expect(page.getByText('No reviews yet')).toBeVisible()
})

test('CustomColor', async ({ page }) => {
  await page.goto('/Review/CustomColor')
  await expect(page.getByTestId('page')).toBeVisible()
})

test('Anatomy', async ({ page }) => {
  await page.goto('/Review/Anatomy')
  await expect(page.getByTestId('page')).toBeVisible()
})
