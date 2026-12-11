import { Body } from '../Body'
import { cx } from '../../utils/cx'

export type ReviewProps = {
  /** Average rating out of 5, shown to one decimal. Unset or 0 renders "No reviews yet". */
  rating?: number
  /** Overrides the text colour with any CSS colour. Unset, uses the review text
   *  token (`--ds-color-text-review`), the quiet default for review lines. */
  color?: string
  /** Extra class names, merged with the component's own. */
  className?: string
}

const getReviewLabel = (rating?: number) => {
  if (!rating) {
    return 'No reviews yet'
  }

  let label = 'Very poor'

  if (rating >= 2 && rating < 4) {
    label = 'Adequate'
  } else if (rating >= 4 && rating < 5) {
    label = 'Very good'
  } else if (rating >= 5) {
    label = 'Excellent'
  }

  return `★ ${rating.toFixed(1)} ${label}`
}

/**
 * A one-line rating summary: a star, the score and a verdict, e.g. "★ 4.5 Very good".
 *
 * Read-only. Shows "No reviews yet" without a rating. The verdict follows the
 * score: below 2 "Very poor", from 2 "Adequate", from 4 "Very good", 5 and
 * above "Excellent". Suits a restaurant tile, an item card or an order summary.
 */
export const Review = ({ rating, color, className }: ReviewProps) => (
  <div data-part="root" className={cx('droppy-Review', className)}>
    <Body data-part="text" size="S" type="span" color={color} className="droppy-Review-text">
      {getReviewLabel(rating)}
    </Body>
  </div>
)
