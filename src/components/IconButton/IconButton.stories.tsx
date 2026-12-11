import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { IconButton } from './IconButton'

/** Inline stand-in for a dish photo, so the stories never hit the network. */
const dishPhoto =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 240'%3E%3Crect width='400' height='240' fill='%23b5651d'/%3E%3Ccircle cx='200' cy='120' r='84' fill='%23f3d9a4'/%3E%3Ccircle cx='200' cy='120' r='52' fill='%23d9482b'/%3E%3C/svg%3E"

const meta = preview.meta({
  component: IconButton,
  tags: ['ai-generated'],
})

/** A next arrow floating over a dish photo: the caller positions it and `aria-label` names it. */
export const FloatingOverPhoto = meta.story({
  args: { name: 'arrow-right', 'aria-label': 'Next photo', onClick: fn() },
  render: (args) => (
    <div style={{ position: 'relative', width: 400, maxWidth: '100%' }}>
      <img src={dishPhoto} alt="Margherita pizza" style={{ display: 'block', width: '100%' }} />
      <IconButton
        {...args}
        style={{ position: 'absolute', top: '50%', right: 16, transform: 'translateY(-50%)' }}
      />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Next photo' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

/** `small` is the 3rem size with a 15px icon, here dismissing a photo from its corner. */
export const SmallDismissOnPhotoCorner = meta.story({
  args: { name: 'cross', small: true, 'aria-label': 'Close photo' },
  render: (args) => (
    <div style={{ position: 'relative', width: 400, maxWidth: '100%' }}>
      <img src={dishPhoto} alt="Margherita pizza" style={{ display: 'block', width: '100%' }} />
      <IconButton {...args} style={{ position: 'absolute', top: 12, right: 12 }} />
    </div>
  ),
})

/** A previous and next pair on the two edges of a photo, each with its own `aria-label`. */
export const PreviousAndNextPair = meta.story({
  args: { name: 'arrow-right', 'aria-label': 'Next photo', onClick: fn() },
  render: (args) => (
    <div style={{ position: 'relative', width: 400, maxWidth: '100%' }}>
      <img src={dishPhoto} alt="Margherita pizza" style={{ display: 'block', width: '100%' }} />
      <IconButton
        {...args}
        name="arrow-left"
        aria-label="Previous photo"
        style={{ position: 'absolute', top: '50%', left: 16, transform: 'translateY(-50%)' }}
      />
      <IconButton
        {...args}
        style={{ position: 'absolute', top: '50%', right: 16, transform: 'translateY(-50%)' }}
      />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Previous photo' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Next photo' }))
    await expect(args.onClick).toHaveBeenCalledTimes(2)
  },
})

/** In the dark theme the fill stays white and the icon dark: it does not follow the theme. */
export const StaysLightInDarkTheme = meta.story({
  globals: { theme: 'dark' },
  args: { name: 'arrow-right', 'aria-label': 'Next photo' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Next photo' })
    await expect(getComputedStyle(button).backgroundColor).toBe('rgb(255, 255, 255)')
  },
})

/** Tab moves focus to the button and Enter activates it, like any native button. */
export const ActivatedFromKeyboard = meta.story({
  args: { name: 'arrow-left', 'aria-label': 'Previous photo', onClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Previous photo' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

/**
 * Test, hidden from agents: `disabled` blocks activation. The component has no
 * disabled styling, so this state is not one to copy.
 */
export const TestDisabledBlocksClick = meta.story({
  tags: ['!manifest'],
  args: { name: 'arrow-right', 'aria-label': 'Next photo', disabled: true, onClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Next photo' })
    await expect(button).toBeDisabled()
    await userEvent.click(button)
    await expect(args.onClick).not.toHaveBeenCalled()
  },
})
