import type { CSSProperties } from 'react'

import { cx } from '../../utils/cx'

export type SkeletonProps = {
  /** Width of the placeholder. Numbers are pixels; strings pass through unchanged (`"60%"`,
   *  `"12ch"`). Defaults to `100%`. */
  width?: string | number
  /** Height of the placeholder. Numbers are pixels; strings pass through unchanged. Defaults to
   *  `1em`, one line of the surrounding text. */
  height?: string | number
  /** Extra class for the placeholder `span`. */
  className?: string
  /** Inline styles merged over the computed `width` and `height`, e.g. a `borderRadius` to match
   *  a round image. */
  style?: CSSProperties
}

const toDimension = (value: string | number | undefined): string | undefined =>
  typeof value === 'number' ? `${value}px` : value

/**
 * A shimmering placeholder that holds the shape of content while it loads.
 *
 * Renders a `span` so it can sit inline inside a `Heading` or a line of text
 * and take on the surrounding font size. `aria-hidden` because a placeholder
 * announces nothing: the loading state belongs to whatever container renders
 * it, not to the placeholder itself. The shimmer is switched off under
 * `prefers-reduced-motion`.
 */
export const Skeleton = ({ width, height, className, style }: SkeletonProps) => (
  <span
    data-part="root"
    className={cx('droppy-Skeleton', className)}
    aria-hidden="true"
    style={{
      width: toDimension(width) ?? '100%',
      height: toDimension(height) ?? '1em',
      ...style,
    }}
  />
)
