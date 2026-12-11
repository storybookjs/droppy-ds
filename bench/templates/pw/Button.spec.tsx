import { expect, test } from '@playwright/experimental-ct-react'

import { Button } from '../../../../src/components/Button/Button'

test('Primary', async ({ mount, page }) => {
  let clicks = 0
  await mount(<Button onClick={() => clicks++}>Order now</Button>)
  await page.getByRole('button', { name: 'Order now' }).click()
  expect(clicks).toBe(1)
})

test('Clear', async ({ mount }) => {
  await mount(<Button clear>Cancel</Button>)
})

test('Large', async ({ mount }) => {
  await mount(<Button large>Checkout</Button>)
})

test('WithIcon', async ({ mount }) => {
  await mount(<Button icon="cart">Add to cart</Button>)
})

test('RoundIconOnly', async ({ mount }) => {
  await mount(<Button icon="cross" iconSize={16} round clear aria-label="close modal" />)
})

test('Disabled', async ({ mount, page }) => {
  let clicks = 0
  await mount(
    <Button onClick={() => clicks++} disabled>
      Order now
    </Button>
  )
  await expect(page.getByRole('button', { name: 'Order now' })).toBeDisabled()
  expect(clicks).toBe(0)
})

test('TestThemeFillApplied', async ({ mount, page }) => {
  await mount(<Button>Submit</Button>)
  await expect(page.getByRole('button', { name: 'Submit' })).toHaveCSS(
    'background-color',
    'rgb(32, 32, 32)'
  )
})

test('Anatomy', async ({ mount }) => {
  await mount(<Button icon="cart">Order now</Button>)
})
