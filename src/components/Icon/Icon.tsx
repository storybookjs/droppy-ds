import type { ComponentProps } from 'react'

import { cx } from '../../utils/cx'

import { icons, type IconName } from './icons'

export type IconProps = {
  /** Which icon to render: one of the names in `iconNames`. */
  name: IconName
  /** Overrides the stroke colour with any CSS colour. Defaults to `--ds-color-icon-default`. */
  color?: string
  /** Rendered width and height: a number is pixels, a string any CSS length. Defaults to `1.5rem`. */
  size?: number | string
} & Omit<ComponentProps<'svg'>, 'color'>

/**
 * Renders one icon from Droppy's fixed, inlined icon set as a decorative SVG.
 *
 * Icons are drawn with a stroke, not a fill, and follow the theme's icon
 * colour unless `color` is set. The `<svg>` is `aria-hidden` and not
 * focusable by default; every other SVG attribute is forwarded.
 */
export const Icon = ({ name, color, size = '1.5rem', className, style, ...rest }: IconProps) => {
  const icon = icons[name]

  return (
    <svg
      data-part="root"
      className={cx('droppy-Icon', className)}
      viewBox={icon.viewBox}
      fill="none"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      // `minWidth` keeps the icon from being squeezed by a flex parent, and the
      // inline stroke has to beat the class rule when `color` is given.
      style={{
        width: size,
        height: size,
        minWidth: size,
        ...(color && { stroke: color }),
        ...style,
      }}
      {...rest}
    >
      {icon.content}
    </svg>
  )
}

export type { IconName }
export { iconNames } from './icons'
