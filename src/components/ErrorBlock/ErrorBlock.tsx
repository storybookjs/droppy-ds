import type { ReactNode } from 'react'

import { Body } from '../Body'
import { Button } from '../Button'
import { Heading } from '../Heading'
import { cx } from '../../utils/cx'

export type ErrorBlockProps = {
  /** What happened, in a few words. Rendered as an `h2`. */
  title: string
  /** Illustration slot between the title and the body: an inline SVG, an image, or an
   *  animation the caller drives itself. Omitted, the block renders with no illustration. */
  illustration?: ReactNode
  /** One or two sentences saying what the person can do next. Rendered as a paragraph. */
  body: string
  /** Label of the recovery button. Name the outcome, e.g. "Try again" or "Back to home". */
  buttonText: string
  /** Called when the recovery button is activated by pointer or keyboard. */
  onButtonClick: () => void
  /** Extra class names, merged onto the root element after the component's own. */
  className?: string
}

/**
 * A titled message with one recovery action, for a 404, a failed request or an empty list.
 *
 * Renders a centred column: an `h2` title, the optional illustration, the body
 * copy, then a filled `Button`.
 */
export const ErrorBlock = ({
  title,
  illustration,
  body,
  buttonText,
  onButtonClick,
  className,
}: ErrorBlockProps) => (
  <div data-part="root" className={cx('droppy-ErrorBlock', className)}>
    <Heading data-part="title" level={2}>
      {title}
    </Heading>
    {illustration && (
      <div data-part="illustration" className="droppy-ErrorBlock-illustration">
        {illustration}
      </div>
    )}
    <Body data-part="body">{body}</Body>
    <Button data-part="action" onClick={onButtonClick}>
      {buttonText}
    </Button>
  </div>
)
