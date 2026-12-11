import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'

import { Icon, iconNames } from './Icon'

const meta = preview.meta({
  component: Icon,
  tags: ['ai-generated'],
})

/** A decorative icon beside a visible label: the text names the thing, the icon is hidden from AT. */
export const DecorativeBesideLabel = meta.story({
  args: { name: 'cart' },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <Icon {...args} />
      <Body type="span" fontWeight="medium">
        Your cart
      </Body>
    </div>
  ),
})

/** The whole set, mapped from the exported `iconNames`, each icon captioned with its `name`. */
export const AllIconsByName = meta.story({
  render: () => (
    <ul
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(7rem, 1fr))',
        gap: '1.5rem',
        margin: 0,
        padding: 0,
        listStyle: 'none',
      }}
    >
      {iconNames.map((name) => (
        <li key={name} style={{ display: 'grid', justifyItems: 'center', gap: '0.5rem' }}>
          <Icon name={name} />
          <Body type="span" size="XS">
            {name}
          </Body>
        </li>
      ))}
    </ul>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('listitem')).toHaveLength(iconNames.length)
  },
})

/** `size` takes pixels as a number or any CSS length as a string; the default is `1.5rem`. */
export const SizedInPixelsOrCssLength = meta.story({
  args: { name: 'star' },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      <Icon {...args} size={16} />
      <Icon {...args} />
      <Icon {...args} size="2.5rem" />
    </div>
  ),
})

/** `color` sets the stroke; pass a colour token so the icon still flips with the theme. */
export const ColouredWithToken = meta.story({
  args: { name: 'moon', color: 'var(--ds-color-text-secondary)' },
})

/** A meaningful icon with no text beside it, re-exposed with `role` and `aria-label`. */
export const LabelledWhenStandalone = meta.story({
  args: { name: 'star', role: 'img', 'aria-label': 'Top rated', 'aria-hidden': false },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Top rated' })).toBeVisible()
  },
})

/** With no `color` the stroke follows the theme's icon token: white in the dark theme. */
export const FollowsDarkTheme = meta.story({
  globals: { theme: 'dark' },
  args: { name: 'sun' },
  play: async ({ canvasElement }) => {
    const icon = canvasElement.querySelector('svg')!
    await expect(getComputedStyle(icon).stroke).toBe('rgb(255, 255, 255)')
  },
})
