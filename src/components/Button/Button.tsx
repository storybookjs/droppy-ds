import type { ComponentProps, PropsWithChildren, ReactNode } from 'react'
import { Button as BaseButton } from '@base-ui/react/button'
import theme from '../../theme'

import { Icon, type IconName } from '../Icon'
import { Spinner } from '../Spinner'
import { cx } from '../../utils/cx'

type DefaultProps = {
  /** Strips the fill, leaving just the label — for secondary actions. */
  clear?: boolean
  /** Fully rounded, for icon-only affordances like a close button. */
  round?: boolean
  /** Taller padding, for primary calls to action. */
  large?: boolean
  /** Renders an icon before the label. */
  icon?: IconName
  /** Overrides the icon's rendered size. */
  iconSize?: number
  disabled?: boolean
  /** Shows a spinner and blocks clicks while the action is pending. The
   *  button keeps its label and stays focusable. */
  loading?: boolean
  children?: ReactNode
  onClick?: () => void
}

export type ButtonProps = DefaultProps & Omit<ComponentProps<'button'>, keyof DefaultProps>

/**
 * The primary action control.
 *
 * Chrome (fill, radius, focus ring, typeface, disabled state) comes from
 * the theme layer; Droppy layers the variants and the icon slot on top.
 */
export const Button = ({
  children,
  large = false,
  clear = false,
  round = false,
  icon,
  iconSize,
  loading = false,
  disabled,
  className,
  ...rest
}: PropsWithChildren<ButtonProps>) => (
  <BaseButton
    data-part="root"
    type="button"
    disabled={disabled || loading}
    focusableWhenDisabled={loading}
    aria-busy={loading || undefined}
    className={cx(
      theme.Button,
      'droppy-Button',
      clear && 'droppy-Button--clear',
      large && 'droppy-Button--large',
      round && 'droppy-Button--round',
      icon && 'droppy-Button--withIcon',
      loading && 'droppy-Button--loading',
      className
    )}
    {...rest}
  >
    {loading ? (
      // `aria-busy` on the button carries the state. Hidden here so the
      // spinner's own label doesn't change the button's accessible name.
      <Spinner data-part="spinner" aria-hidden />
    ) : (
      icon && <Icon data-part="icon" name={icon} size={iconSize} />
    )}
    {children}
  </BaseButton>
)
