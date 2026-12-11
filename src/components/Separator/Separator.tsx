import type { ComponentProps } from 'react'
import { Separator as BaseSeparator } from '@base-ui/react/separator'
import theme from '../../theme'

import { cx } from '../../utils/cx'

export type SeparatorProps = Omit<ComponentProps<typeof BaseSeparator>, 'render' | 'className'> & {
  /** Extra class names, merged onto the root element after the component's own. */
  className?: string
}

/**
 * A thin line that divides two blocks of content, visually and for assistive technology.
 *
 * Renders `role="separator"` with a matching `aria-orientation`, via Base
 * UI's `Separator`. `orientation` is `'horizontal'` by default (a full-width
 * 1px rule); `'vertical'` draws a 1px by 1.25rem bar for inline rows.
 */
export const Separator = ({ orientation = 'horizontal', className, ...rest }: SeparatorProps) => (
  <BaseSeparator
    data-part="root"
    orientation={orientation}
    className={cx(theme.SeparatorRoot, 'droppy-Separator', className)}
    {...rest}
  />
)
