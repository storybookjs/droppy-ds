import type { ComponentProps } from 'react'
import { Field } from '@base-ui/react/field'
import { NumberField as BaseNumberField } from '@base-ui/react/number-field'
import theme from '../../theme'

import { Icon } from '../Icon'
import { cx } from '../../utils/cx'

type DefaultProps = {
  /** Visible label and the input's accessible name. Dragging it sideways also scrubs the value.
   *  Always pass one: `aria-label` lands on the wrapper, not the input, so it cannot stand in. */
  label?: string
  /** Disables the input and both buttons. */
  disabled?: boolean
  /** Extra class for the root element that wraps the label and the control group. */
  className?: string
}

export type NumberFieldProps = DefaultProps &
  Omit<ComponentProps<typeof BaseNumberField.Root>, keyof DefaultProps | 'render'>

/**
 * A typeable number input with minus/plus buttons, for amounts entered directly or stepped.
 *
 * The value can be changed by typing, with the arrow keys, with the two
 * buttons, or by dragging the label, which sits inside a scrub area. Use it
 * where typing is the faster route; `QuantityStepper` only supports tapping
 * through a small bounded count.
 *
 * Built on Base UI's `NumberField`, wrapped in `Field` so the label is
 * associated with the input the same way `Input` does it. Every other prop is
 * forwarded to Base UI's `NumberField.Root`: `value` or `defaultValue`,
 * `onValueChange` (receives a number, or `null` when the field is emptied),
 * `onValueCommitted`, `min`, `max`, `step`, `format` and `name`.
 */
export const NumberField = ({ label, disabled, className, ...rest }: NumberFieldProps) => (
  <Field.Root data-part="field" className={cx(theme.FieldRoot, 'droppy-Field')} disabled={disabled}>
    <BaseNumberField.Root
      data-part="root"
      disabled={disabled}
      className={cx(theme.NumberFieldRoot, 'droppy-NumberField', className)}
      {...rest}
    >
      {label && (
        <BaseNumberField.ScrubArea data-part="scrub" className={theme.NumberFieldScrubArea}>
          <Field.Label data-part="label" className={theme.FieldLabel}>
            {label}
          </Field.Label>
          <BaseNumberField.ScrubAreaCursor className={theme.NumberFieldScrubAreaCursor} />
        </BaseNumberField.ScrubArea>
      )}
      <BaseNumberField.Group data-part="group" className={theme.NumberFieldGroup}>
        <BaseNumberField.Decrement data-part="decrement" className={theme.NumberFieldDecrement}>
          <Icon name="minus" />
        </BaseNumberField.Decrement>
        <BaseNumberField.Input data-part="input" className={theme.NumberFieldInput} />
        <BaseNumberField.Increment data-part="increment" className={theme.NumberFieldIncrement}>
          <Icon name="plus" />
        </BaseNumberField.Increment>
      </BaseNumberField.Group>
    </BaseNumberField.Root>
  </Field.Root>
)
