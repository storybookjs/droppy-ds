import { useId, type ComponentProps } from 'react'

import { cx } from '../../utils/cx'

type DefaultProps = {
  /** Visible label above the control, linked to it with `for`/`id`. Without it, pass `aria-label`. */
  label?: string
  /** The choices, in display order. Each one is both the option's value and its visible text, so
   *  they must be unique. */
  options?: Array<string | number>
  /** The selected option. Select is controlled: hold this in state and update it from `onChange`. */
  value?: string | number
  /** Called with the newly selected option. Options that parse as numbers arrive as numbers
   *  (`"2"` becomes `2`); everything else arrives as a string. */
  onChange?: (value: string | number) => void
}

export type SelectProps = DefaultProps & Omit<ComponentProps<'select'>, keyof DefaultProps>

/**
 * A dropdown for picking one option from a short, known list of strings or numbers.
 *
 * Uses the native `<select>`: on touch devices it opens the platform picker,
 * which no scripted listbox matches for accessibility or muscle memory. Droppy
 * restyles the control and supplies its own chevron.
 *
 * Controlled only: without `value` and `onChange` the first option stays
 * selected whatever the person picks. `className` lands on the root wrapper;
 * every other attribute (`id`, `name`, `disabled`, `aria-label`) is forwarded
 * to the `<select>`. `children` are ignored: options come from `options`.
 */
export const Select = ({
  label = '',
  value = '',
  options = [],
  onChange,
  id,
  className,
  ...rest
}: SelectProps) => {
  const generatedId = useId()
  const selectId = id ?? generatedId

  return (
    <div data-part="root" className={cx('droppy-Select', className)}>
      {label && (
        <label data-part="label" className="droppy-Select-label" htmlFor={selectId}>
          {label}
        </label>
      )}
      <div data-part="wrapper" className="droppy-Select-controlWrapper">
        <select
          data-part="control"
          id={selectId}
          className="droppy-Select-control"
          value={value}
          onChange={(event) => {
            const { value: raw } = event.target
            // Numeric options are far and away the common case (quantities,
            // servings), so hand those back as numbers — but never turn a
            // non-numeric option into NaN.
            onChange?.(raw !== '' && !Number.isNaN(Number(raw)) ? Number(raw) : raw)
          }}
          {...rest}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
