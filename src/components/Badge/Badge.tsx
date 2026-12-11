import type { ComponentProps } from 'react'

import { cx } from '../../utils/cx'

type DefaultProps = {
  /** The label. CSS capitalises the first letter of each word; the DOM text keeps the casing passed in. */
  text: string
  /** `neutral` (default) is a quiet grey tag; `positive` is a bold green flag for
   *  affirmative states, e.g. "new". */
  variant?: 'neutral' | 'positive'
  /** Extra class names, merged with the component's own. */
  className?: string
}

export type BadgeProps = DefaultProps &
  Omit<ComponentProps<'span'>, keyof DefaultProps | 'children'>

/**
 * A short, non-interactive label for a category or status, e.g. "burgers" or "new".
 *
 * Renders an inline `<span>` holding `text` and forwards every other span
 * attribute. It takes no `children`.
 */
export const Badge = ({ text, variant = 'neutral', className, ...rest }: BadgeProps) => (
  <span
    data-part="root"
    className={cx('droppy-Badge', variant === 'positive' && 'droppy-Badge--positive', className)}
    {...rest}
  >
    {text}
  </span>
)
