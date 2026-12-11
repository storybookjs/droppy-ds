import type { ComponentProps, PropsWithChildren, ReactElement } from 'react'
import { useRender } from '@base-ui/react/use-render'

import { cx } from '../../utils/cx'

type DefaultProps = {
  /** Destination for the default `<a>`. Ignored when `render` is set: the
   *  passed element owns its own destination (e.g. a router `to` prop). */
  href?: string
  /** Escape hatch for a router-aware link, e.g. `<RouterLink to="/categories" />`.
   *  The element is cloned with this link's class, children and other props. */
  render?: ReactElement
  /** Extra class names, merged with the component's own. */
  className?: string
}

export type LinkProps = DefaultProps & Omit<ComponentProps<'a'>, keyof DefaultProps>

/**
 * An inline text link that takes the person to another page or URL.
 *
 * Renders a plain `<a href>` by default and forwards every other anchor
 * attribute (`target`, `rel`). It inherits the surrounding font, uses the
 * primary text colour and is underlined on hover only. Pass `render` to swap in
 * a router-aware link (`react-router`'s `Link`, Next's `Link`, etc.): the
 * design system itself has no router dependency.
 */
export const Link = ({
  children,
  href,
  render,
  className,
  ...rest
}: PropsWithChildren<LinkProps>) =>
  useRender({
    defaultTagName: 'a',
    render,
    props: {
      'data-part': 'root',
      className: cx('droppy-Link', className),
      // `href` is only included when there's no `render` override: a
      // present-but-`undefined` key would still spread onto the cloned
      // element and clobber whatever destination it computes on its own
      // (e.g. a router `Link`'s `to` prop).
      ...(render ? {} : { href }),
      children,
      ...rest,
    },
  })
