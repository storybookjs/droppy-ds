import type { ReactNode } from 'react'
import { ScrollArea as BaseScrollArea } from '@base-ui/react/scroll-area'
import theme from '../../theme'

import { cx } from '../../utils/cx'

export type ScrollAreaProps = {
  /** The content to scroll. Stacked in a column inside the padded viewport. */
  children?: ReactNode
  /** Which axes get a scrollbar. `'vertical'` (the default) and `'horizontal'` render one
   *  scrollbar; `'both'` renders one of each plus the corner where they meet. */
  orientation?: 'vertical' | 'horizontal' | 'both'
  /** Extra class names for the root element, merged with the component's own. Use to resize the panel. */
  className?: string
}

/**
 * A fixed-size scrollable panel with a themed, hover-revealed scrollbar.
 *
 * The scrollbar replaces the platform's own. Base UI's `ScrollArea` supplies
 * the scroll mechanics (overflow detection, thumb drag, hover/scroll
 * visibility state), so this only adds the shape and which axes get a
 * scrollbar. Sizing is fixed by the theme layer, matching every other Droppy
 * overlay; use `className` for one-off layout changes.
 */
export const ScrollArea = ({ children, orientation = 'vertical', className }: ScrollAreaProps) => (
  <BaseScrollArea.Root
    data-part="root"
    className={cx(theme.ScrollAreaRoot, 'droppy-ScrollArea', className)}
  >
    <BaseScrollArea.Viewport data-part="viewport" className={theme.ScrollAreaViewport}>
      <BaseScrollArea.Content data-part="content" className={theme.ScrollAreaContent}>
        {children}
      </BaseScrollArea.Content>
    </BaseScrollArea.Viewport>
    {orientation !== 'horizontal' && (
      <BaseScrollArea.Scrollbar data-part="scrollbar" className={theme.ScrollAreaScrollbar}>
        <BaseScrollArea.Thumb data-part="thumb" className={theme.ScrollAreaThumb} />
      </BaseScrollArea.Scrollbar>
    )}
    {orientation !== 'vertical' && (
      <BaseScrollArea.Scrollbar
        data-part="scrollbar"
        className={theme.ScrollAreaScrollbar}
        orientation="horizontal"
      >
        <BaseScrollArea.Thumb data-part="thumb" className={theme.ScrollAreaThumb} />
      </BaseScrollArea.Scrollbar>
    )}
    {orientation === 'both' && (
      <BaseScrollArea.Corner data-part="corner" className={theme.ScrollAreaCorner} />
    )}
  </BaseScrollArea.Root>
)
