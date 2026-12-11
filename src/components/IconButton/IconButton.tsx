import type { ComponentProps } from 'react'
import { Button as BaseButton } from '@base-ui/react/button'

import { Icon, type IconName } from '../Icon'
import { cx } from '../../utils/cx'

type DefaultProps = {
  /** Which icon to render. It is hidden from assistive technology, so pass `aria-label` too. */
  name: IconName
  /** Renders a 3rem button with a 15px icon instead of 4rem with a 24px icon. */
  small?: boolean
  /** Called when the button is activated by pointer or keyboard. Not called while disabled. */
  onClick?: () => void
}

export type IconButtonProps = DefaultProps & Omit<ComponentProps<'button'>, keyof DefaultProps>

/**
 * A circular icon-only button that floats over imagery, e.g. carousel arrows.
 *
 * Renders a native `<button type="button">` holding a single `Icon`, and
 * forwards every other button attribute. It ignores `children` and does not
 * position itself: the caller places it over the content.
 *
 * Deliberately not theme-reactive: it stays a white circle with a drop shadow
 * in dark mode so it reads against arbitrary imagery. Only the radius and
 * focus ring are tokens.
 */
export const IconButton = ({ small = false, name, className, ...rest }: IconButtonProps) => (
  <BaseButton
    data-part="root"
    type="button"
    className={cx('droppy-IconButton', small && 'droppy-IconButton--small', className)}
    {...rest}
  >
    <Icon data-part="icon" name={name} size={small ? 15 : 24} />
  </BaseButton>
)
