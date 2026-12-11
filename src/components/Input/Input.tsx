import type { ComponentProps } from 'react'
import { Field } from '@base-ui/react/field'
import { Input as BaseInput } from '@base-ui/react/input'
import theme from '../../theme'

import { cx } from '../../utils/cx'

type DefaultProps = {
  /** Visible label above the field, and the input's accessible name. Without it, pass `aria-label`. */
  label?: string
  /** Validation message shown under the field and linked to it with `aria-describedby`. The slot
   *  is always reserved, so showing one never shifts the fields below. Does not set
   *  `aria-invalid`: pass that yourself while the value is invalid. */
  error?: string
}

export type InputProps = DefaultProps & Omit<ComponentProps<'input'>, keyof DefaultProps>

/**
 * A labelled single-line text field with a reserved slot for a validation message.
 *
 * Built on Base UI's `Field`, so the label, the control and the error message
 * are wired together (`for`/`id`, `aria-labelledby`, `aria-describedby`)
 * without the caller doing it.
 *
 * Renders a native `<input>` (`type="text"` unless overridden) and forwards
 * every other input attribute to it: `value`, `defaultValue`, `onChange`,
 * `name`, `placeholder`, `required`, `disabled`. `className` lands on the
 * input as well, and `autoComplete` is `off` unless you pass one.
 */
export const Input = ({ label = '', type = 'text', id, error, className, ...rest }: InputProps) => (
  <Field.Root data-part="root" className={cx(theme.FieldRoot, 'droppy-Field')}>
    {label && (
      <Field.Label data-part="label" className={theme.FieldLabel}>
        {label}
      </Field.Label>
    )}
    <BaseInput
      data-part="control"
      id={id}
      type={type}
      className={cx(theme.Input, 'droppy-Input', className)}
      autoComplete="off"
      {...rest}
    />
    {/* `match` keeps the slot mounted whether or not there is an error, so the
        reserved min-height holds the layout steady. The child overrides Field's
        own computed message while keeping the aria-describedby wiring. */}
    <Field.Error data-part="error" className={cx(theme.FieldError, 'droppy-Field-error')} match>
      {error || ' '}
    </Field.Error>
  </Field.Root>
)
