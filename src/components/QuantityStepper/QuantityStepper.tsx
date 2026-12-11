import { Body } from '../Body'
import { Button } from '../Button'
import { cx } from '../../utils/cx'

export type QuantityStepperProps = {
  /** Current quantity. The stepper is controlled: it shows this number and keeps no state. */
  value: number
  /** Called with `value - 1` or `value + 1` when a button is pressed. Store it and pass it back as `value`. */
  onChange: (value: number) => void
  /** Lowest quantity. The minus button is disabled once `value` reaches it. */
  min?: number
  /** Highest quantity. The plus button is disabled once `value` reaches it. */
  max?: number
  /** Accessible name for the control group. Name the item ("Margherita quantity") when several
   *  steppers share a view. */
  'aria-label'?: string
  /** Extra class for the root group element. */
  className?: string
}

/**
 * A minus/plus button pair around a count, for tapping one item's quantity up or down.
 *
 * Made for the count of a single item: a dish in the order dialog, a cart
 * line. The value is plain text, not an input, so it cannot be typed.
 *
 * The two buttons disable at `min`/`max` rather than wrapping or clamping
 * silently, and the value announces its own changes via `aria-live`, since
 * the group has no other way to signal that a click landed.
 */
export const QuantityStepper = ({
  value,
  onChange,
  min = 1,
  max = 10,
  'aria-label': ariaLabel = 'quantity',
  className,
}: QuantityStepperProps) => (
  <div
    data-part="root"
    role="group"
    aria-label={ariaLabel}
    className={cx('droppy-QuantityStepper', className)}
  >
    <Button
      data-part="decrement"
      aria-label="decrease quantity by one"
      round
      clear
      icon="minus"
      onClick={() => onChange(value - 1)}
      disabled={value <= min}
    />
    <Body data-part="value" type="span" aria-live="polite" className="droppy-QuantityStepper-value">
      {value}
    </Body>
    <Button
      data-part="increment"
      aria-label="increase quantity by one"
      round
      clear
      icon="plus"
      onClick={() => onChange(value + 1)}
      disabled={value >= max}
    />
  </div>
)
