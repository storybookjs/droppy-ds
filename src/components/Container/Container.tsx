import type { ComponentProps, PropsWithChildren } from 'react'

import { cx } from '../../utils/cx'

type DefaultProps = {
  /** Applies the max-width and side padding starting at the desktop breakpoint
   *  (1024px) instead of immediately. Below that width the wrapper adds no
   *  constraint of its own, so a caller supplies its own mobile layout and lets
   *  `Container` take over once the page is wide enough to want the bound. Defaults to `false`. */
  desktopOnly?: boolean
  /** Extra class names, merged onto the root element after the component's own. */
  className?: string
}

export type ContainerProps = DefaultProps & Omit<ComponentProps<'div'>, keyof DefaultProps>

/**
 * Centres page content and caps its width at 1600px, with side padding.
 *
 * Renders a `<div>` and forwards every other `div` attribute. The side padding
 * grows from `--ds-space-sm` to 4rem at the 640px breakpoint.
 */
export const Container = ({
  children,
  desktopOnly = false,
  className,
  ...rest
}: PropsWithChildren<ContainerProps>) => (
  <div
    data-part="root"
    className={cx('droppy-Container', desktopOnly && 'droppy-Container--desktopOnly', className)}
    {...rest}
  >
    {children}
  </div>
)
