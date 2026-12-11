import { expect, test } from '@playwright/experimental-ct-react'

import { Input } from '../../../../src/components/Input/Input'

test('Default', async ({ mount, page }) => {
  await mount(<Input label="Email" type="email" placeholder="you@example.com" />)
  const input = page.getByLabel('Email')
  await input.pressSequentially('jane@example.com')
  await expect(input).toHaveValue('jane@example.com')
})

test('WithError', async ({ mount, page }) => {
  await mount(
    <Input label="Email" type="email" defaultValue="jane@" error="Enter a valid email address" />
  )
  await expect(page.getByLabel('Email')).toHaveAccessibleDescription(
    'Enter a valid email address'
  )
})

test('Disabled', async ({ mount }) => {
  await mount(<Input label="Delivery address" defaultValue="12 Market Street" disabled />)
})

test('Anatomy', async ({ mount }) => {
  await mount(<Input label="Full name" defaultValue="Jane" error="Enter your full name" />)
})
