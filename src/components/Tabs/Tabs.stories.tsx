import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Tabs, type TabItem } from './Tabs'

const restaurantTabs: TabItem[] = [
  {
    value: 'menu',
    label: 'Menu',
    content: <Body>Smash burgers, loaded fries and thick milkshakes, made to order.</Body>,
  },
  {
    value: 'reviews',
    label: 'Reviews',
    content: <Body>Rated 4.8 out of 5 from 1,240 orders.</Body>,
  },
  {
    value: 'info',
    label: 'Info',
    content: <Body>Open daily from 11:00 to 23:00. Delivery in 20 to 30 minutes.</Body>,
  },
]

const meta = preview.meta({
  component: Tabs,
  tags: ['ai-generated'],
  args: { tabs: restaurantTabs, defaultValue: 'menu', onValueChange: fn() },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const reviewsTab = canvas.getByRole('tab', { name: 'Reviews' })
    await userEvent.click(reviewsTab)
    await expect(reviewsTab).toHaveAttribute('aria-selected', 'true')
    await expect(args.onValueChange).toHaveBeenCalledWith('reviews', expect.anything())
    await expect(await canvas.findByText('Rated 4.8 out of 5 from 1,240 orders.')).toBeVisible()
  },
})

export const SecondTabSelected = meta.story({
  args: { defaultValue: 'reviews' },
})

export const WithDisabledTab = meta.story({
  args: {
    tabs: restaurantTabs.map((tab) => (tab.value === 'reviews' ? { ...tab, disabled: true } : tab)),
  },
})
