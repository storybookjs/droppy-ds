import { expect, test } from '@playwright/experimental-ct-react'

import { Review } from '../../../../src/components/Review/Review'

test('VeryGood', async ({ mount, page }) => {
  await mount(<Review rating={4.5} />)
  await expect(page.getByText('★ 4.5 Very good')).toBeVisible()
})

test('Excellent', async ({ mount, page }) => {
  await mount(<Review rating={5} />)
  await expect(page.getByText('★ 5.0 Excellent')).toBeVisible()
})

test('Adequate', async ({ mount }) => {
  await mount(<Review rating={3.2} />)
})

test('VeryPoor', async ({ mount }) => {
  await mount(<Review rating={1.5} />)
})

test('NoReviews', async ({ mount, page }) => {
  await mount(<Review />)
  await expect(page.getByText('No reviews yet')).toBeVisible()
})

test('CustomColor', async ({ mount }) => {
  await mount(<Review rating={4.5} color="var(--ds-color-text-primary)" />)
})

test('Anatomy', async ({ mount }) => {
  await mount(<Review rating={4.5} />)
})
