import { expect, test } from '@playwright/test'

test('Default', async ({ page }) => {
  await page.goto('/Input/Default')
  const input = page.getByLabel('Email')
  await input.pressSequentially('jane@example.com')
  await expect(input).toHaveValue('jane@example.com')
})

test('WithError', async ({ page }) => {
  await page.goto('/Input/WithError')
  await expect(page.getByLabel('Email')).toHaveAccessibleDescription(
    'Enter a valid email address'
  )
})

test('Disabled', async ({ page }) => {
  await page.goto('/Input/Disabled')
  await expect(page.getByTestId('page')).toBeVisible()
})

test('Anatomy', async ({ page }) => {
  await page.goto('/Input/Anatomy')
  await expect(page.getByTestId('page')).toBeVisible()
})
