import type { ReactNode } from 'react'

import { Button } from '../Button'
import { Heading } from '../Heading'
import { cx } from '../../utils/cx'

export type PageSectionProps = {
  /** The section title. Rendered as an `h2`. */
  title: string
  /** Label of the optional action at the end of the title row, e.g. "View all restaurants".
   *  Omitted, no button is rendered. */
  topButtonLabel?: string
  /** Called when the top action is activated. Only used when `topButtonLabel` is set. */
  onTopButtonClick?: () => void
  /** Extra class names, merged onto the root element after the component's own. */
  className?: string
  /** The section content, rendered below the title row. */
  children: ReactNode
}

/**
 * A titled slice of a page, with an optional action at the end of its title row.
 *
 * Renders a `<div>` with an `h2` title, a `clear` `Button` when
 * `topButtonLabel` is set, then its children. From 1024px it centres itself
 * with a 1600px max-width.
 */
export const PageSection = ({
  title,
  topButtonLabel,
  onTopButtonClick,
  className,
  children,
}: PageSectionProps) => (
  <div data-part="root" className={cx('droppy-PageSection', className)}>
    <div data-part="top" className="droppy-PageSection__top">
      <Heading data-part="title" level={2}>
        {title}
      </Heading>
      {topButtonLabel && (
        <Button data-part="action" clear onClick={onTopButtonClick}>
          {topButtonLabel}
        </Button>
      )}
    </div>
    {children}
  </div>
)
