import type { ComponentProps, PropsWithChildren } from 'react'

import { cx } from '../../utils/cx'

type DefaultProps = {
  /** Adds a pointer cursor and a hover dim. Visual only: callers wire their own
   *  `onClick` and keyboard access. */
  interactive?: boolean
  /** Adds `--ds-space-sm` padding on all sides. Off by default, so media can run
   *  edge to edge and content that owns its padding is not padded twice. */
  padded?: boolean
  /** Extra class names, merged with the component's own. */
  className?: string
}

export type CardProps = DefaultProps & Omit<ComponentProps<'div'>, keyof DefaultProps>

/**
 * A themed surface that groups related content, e.g. a restaurant tile or an order summary.
 *
 * Renders a `<div>` with the card background and corner radius, clips its
 * content to the rounded corners, and forwards every other div attribute.
 */
export const Card = ({
  children,
  interactive = false,
  padded = false,
  className,
  ...rest
}: PropsWithChildren<CardProps>) => (
  <div
    data-part="root"
    className={cx(
      'droppy-Card',
      interactive && 'droppy-Card--interactive',
      padded && 'droppy-Card--padded',
      className
    )}
    {...rest}
  >
    {children}
  </div>
)
