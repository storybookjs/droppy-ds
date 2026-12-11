import type { ComponentProps, PropsWithChildren, ReactNode } from 'react'
import { Button as BaseButton } from '@base-ui/react/button'
import theme from '../../theme'

import { Icon, type IconName } from '../Icon'
import { cx } from '../../utils/cx'

type DefaultProps = {
  /** Strips the fill, leaving just the label. For secondary actions next to a filled one. */
  clear?: boolean
  /** Fully rounded, for icon-only affordances like a close button. */
  round?: boolean
  /** Taller padding, for primary calls to action. */
  large?: boolean
  /** Renders an icon before the label. */
  icon?: IconName
  /** Overrides the icon's rendered size, in pixels. */
  iconSize?: number
  /** Blocks activation and dims the button. Say nearby why the action is unavailable. */
  disabled?: boolean
  /** The label. Name the outcome ("Place order"), not the gesture ("Click here"). */
  children?: ReactNode
  /** Called when the button is activated by pointer or keyboard. Not called while disabled. */
  onClick?: () => void
}

export type ButtonProps = DefaultProps & Omit<ComponentProps<'button'>, keyof DefaultProps>

/**
 * Triggers an action on the current page: submitting, confirming, opening an
 * overlay. Filled by default for the main action; `clear` for secondary ones.
 *
 * Renders a native `<button type="button">` and forwards every other button
 * attribute, so `type="submit"` and `aria-label` work as usual.
 */
export const Button = ({
  children,
  large = false,
  clear = false,
  round = false,
  icon,
  iconSize,
  className,
  ...rest
}: PropsWithChildren<ButtonProps>) => (
  <BaseButton
    data-part="root"
    type="button"
    className={cx(
      theme.Button,
      'droppy-Button',
      clear && 'droppy-Button--clear',
      large && 'droppy-Button--large',
      round && 'droppy-Button--round',
      icon && 'droppy-Button--withIcon',
      className
    )}
    {...rest}
  >
    {icon && <Icon data-part="icon" name={icon} size={iconSize} />}
    {children}
  </BaseButton>
)
