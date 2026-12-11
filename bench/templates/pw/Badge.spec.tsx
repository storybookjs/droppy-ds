import { expect, test } from '@playwright/experimental-ct-react'

import { Badge } from '../../../../src/components/Badge/Badge'

test('Neutral', async ({ mount, page }) => {
  await mount(<Badge text="vegan" />)
  await expect(page.getByText('vegan')).toBeVisible()
})

test('Positive', async ({ mount }) => {
  await mount(<Badge text="new" variant="positive" />)
})

test('Anatomy', async ({ mount }) => {
  await mount(<Badge text="vegan" />)
})
