import { expect, test } from '@playwright/test'

test('Default', async ({ page }) => {
  await page.goto('/Accordion/Default')
  const trigger = page.getByRole('button', { name: 'How long does delivery take?' })
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await trigger.click()
  await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByTestId('log')).toHaveText('["delivery-time"]')
  await expect(
    page.getByText('Most orders arrive within 30 minutes of the restaurant accepting them.')
  ).toBeVisible()
})

test('OpenMultiple', async ({ page }) => {
  await page.goto('/Accordion/OpenMultiple')
  await expect(page.getByTestId('page')).toBeVisible()
})

test('WithDisabledItem', async ({ page }) => {
  await page.goto('/Accordion/WithDisabledItem')
  await expect(page.getByTestId('page')).toBeVisible()
})

test('Anatomy', async ({ page }) => {
  await page.goto('/Accordion/Anatomy')
  await expect(page.getByTestId('page')).toBeVisible()
})
