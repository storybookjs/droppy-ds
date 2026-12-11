import { expect, test } from '@playwright/experimental-ct-react'

import { TopBanner } from '../../../../src/components/TopBanner/TopBanner'
import { photoDataUri } from '../photo'

test('Default', async ({ mount, page }) => {
  await mount(<TopBanner title="Burger Palace" />)
  await expect(page.getByRole('heading', { level: 1, name: 'Burger Palace' })).toBeVisible()
})

test('WithPhoto', async ({ mount, page }) => {
  await mount(<TopBanner title="Burger Palace" photoUrl={photoDataUri} />)
  await expect(page.getByRole('heading', { name: 'Burger Palace' })).toHaveClass(
    /droppy-TopBanner__heading--onPhoto/
  )
})

test('DeeperLevel', async ({ mount, page }) => {
  await mount(<TopBanner title="Burger Palace" level={2} />)
  await expect(page.getByRole('heading', { level: 2, name: 'Burger Palace' })).toBeVisible()
})

test('WithoutTitle', async ({ mount, page }) => {
  await mount(<TopBanner photoUrl={photoDataUri} />)
  await expect(page.getByRole('heading')).toHaveCount(0)
})

test('Anatomy', async ({ mount }) => {
  await mount(<TopBanner title="Burger Palace" photoUrl={photoDataUri} />)
})
