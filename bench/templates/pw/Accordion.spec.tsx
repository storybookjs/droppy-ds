import { expect, test } from '@playwright/experimental-ct-react'

import { Accordion } from '../../../../src/components/Accordion/Accordion'
import { faqItems } from '../faqItems'

test('Default', async ({ mount, page }) => {
  const calls: unknown[] = []
  await mount(<Accordion items={faqItems} onValueChange={(value) => calls.push(value)} />)
  const trigger = page.getByRole('button', { name: 'How long does delivery take?' })
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await trigger.click()
  await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  expect(calls).toEqual([['delivery-time']])
  await expect(
    page.getByText('Most orders arrive within 30 minutes of the restaurant accepting them.')
  ).toBeVisible()
})

test('OpenMultiple', async ({ mount }) => {
  await mount(
    <Accordion items={faqItems} openMultiple defaultValue={['delivery-time', 'change-order']} />
  )
})

test('WithDisabledItem', async ({ mount }) => {
  await mount(
    <Accordion
      items={faqItems.map((item) =>
        item.value === 'change-order' ? { ...item, disabled: true } : item
      )}
    />
  )
})

test('Anatomy', async ({ mount }) => {
  await mount(<Accordion items={faqItems} defaultValue={['delivery-time']} />)
})
