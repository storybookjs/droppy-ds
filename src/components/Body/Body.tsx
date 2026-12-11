import type { ComponentProps, CSSProperties, ElementType, ReactNode } from 'react'

import { cx } from '../../utils/cx'

type BodySize = 'S' | 'XS' | 'XXS'
type BodyWeight = 'regular' | 'medium' | 'bold' | 'black'
type BodyElement = 'span' | 'p' | 'label' | 'figcaption'

type ElementProps<T extends BodyElement> = T extends 'label'
  ? ComponentProps<'label'>
  : T extends 'span'
    ? ComponentProps<'span'>
    : T extends 'p'
      ? ComponentProps<'p'>
      : ComponentProps<'figcaption'>

type DefaultProps = {
  /** Extra class names, merged with the component's own. */
  className?: string
  /** Smaller size step: `S` (`--ds-type-size-sm`), `XS` (`--ds-type-size-xs`) or `XXS`
   *  (`--ds-type-size-2xs`). Unset renders the base body size (`--ds-type-size-md`). */
  size?: BodySize
  /** Font weight. Defaults to `regular`. */
  fontWeight?: BodyWeight
  /** Rendered element. Defaults to `p`. Every element is displayed as a block. */
  type?: BodyElement
  /** Overrides the text colour inline with any CSS colour. Unset, follows `--ds-color-text-primary`. */
  color?: string
  /** The text to render. */
  children: ReactNode
}

export type BodyProps = DefaultProps & ElementProps<BodyElement>

const sizeClassName: Record<BodySize, string> = {
  S: 'droppy-Body--size-s',
  XS: 'droppy-Body--size-xs',
  XXS: 'droppy-Body--size-xxs',
}

const weightClassName: Record<BodyWeight, string> = {
  regular: '',
  medium: 'droppy-Body--weight-medium',
  bold: 'droppy-Body--weight-bold',
  black: 'droppy-Body--weight-black',
}

/**
 * Body copy and small supporting text: paragraphs, captions, labels and short runs.
 *
 * `type` picks the rendered element (`p` by default, or `span`, `label`,
 * `figcaption`); `size` and `fontWeight` pick the type-scale step and weight
 * independently of it, so any of the four elements can land on the same
 * scale. Every other attribute of the element is forwarded, e.g. `htmlFor`.
 */
export const Body = ({
  size,
  fontWeight = 'regular',
  type = 'p',
  color,
  children,
  className,
  style,
  ...rest
}: BodyProps) => {
  const Tag = type as ElementType

  return (
    <Tag
      data-part="root"
      className={cx(
        'droppy-Body',
        size && sizeClassName[size],
        weightClassName[fontWeight],
        className
      )}
      style={color ? ({ color, ...style } as CSSProperties) : style}
      {...rest}
    >
      {children}
    </Tag>
  )
}
