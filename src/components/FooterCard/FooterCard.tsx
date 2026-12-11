import type { PropsWithChildren, ReactElement } from 'react'

import { Heading } from '../Heading'
import { Link } from '../Link'
import { cx } from '../../utils/cx'

/** One link of a `FooterCard` list. */
export type FooterCardLink = {
  /** Visible label, also used as the list key, so keep names unique within a card.
   *  Ignored when `render` supplies its own children. */
  name: string
  /** Destination for the default `<a>`. Ignored when `render` is set: the
   *  passed element owns its own destination (e.g. a router `to` prop). */
  href?: string
  /** Opens in a new tab with `rel="noopener noreferrer"`. */
  external?: boolean
  /** Escape hatch for a router-aware link, e.g. `<Link to="/categories" />`:
   *  cloned with this link's class and destination. */
  render?: ReactElement
}

export type FooterCardProps = {
  /** The column title. Rendered as an `h2` at the `lg` type size. */
  title: string
  /** Links listed under the title, in order. Empty or omitted, no list is rendered. */
  links?: FooterCardLink[]
  /** Extra class names, merged onto the root element after the component's own. */
  className?: string
}

const FooterCardLinkItem = ({ name, href, external, render }: FooterCardLink) => (
  <li data-part="item" className="droppy-FooterCard-item">
    <Link
      data-part="link"
      href={href}
      render={render}
      className="droppy-FooterCard-link"
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {name}
    </Link>
  </li>
)

/**
 * A titled column of links for a page footer, such as "Discover us" or "Our social media".
 *
 * Text uses the on-inverse colour, so place it on an inverse surface. Renders
 * its links through `Link`, so a router-aware link can be swapped in per item
 * via `render` the same way `Breadcrumb` composes its crumbs. Children render
 * below the list.
 */
export const FooterCard = ({
  title,
  links = [],
  children,
  className,
}: PropsWithChildren<FooterCardProps>) => (
  <div data-part="root" className={cx('droppy-FooterCard', className)}>
    <Heading data-part="title" level={2} className="droppy-FooterCard-title">
      {title}
    </Heading>
    {links.length > 0 && (
      <ul data-part="list" className="droppy-FooterCard-list">
        {links.map((link) => (
          <FooterCardLinkItem key={link.name} {...link} />
        ))}
      </ul>
    )}
    {children}
  </div>
)
