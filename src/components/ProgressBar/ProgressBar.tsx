import type { ComponentProps } from 'react'

import { cx } from '../../utils/cx'

type DefaultProps = {
  /** How far along the track the fill sits, in the same unit as `max` (e.g. the current step).
   *  Clamped to the range 0 to `max` before it reaches the DOM. */
  value: number
  /** Upper bound `value` is measured against, e.g. the number of steps. */
  max?: number
  /** Accessible name, set as `aria-label`. Nothing visible is rendered for it: the title and copy
   *  around the bar live in the caller's own markup. Pass it unless `aria-labelledby` names the bar. */
  label?: string
  /** Extra class for the track element. */
  className?: string
}

export type ProgressBarProps = DefaultProps &
  Omit<ComponentProps<'div'>, keyof DefaultProps | 'role' | 'aria-label'>

/**
 * A bare track-and-fill bar for progress through a known number of steps.
 *
 * Made for a multi-step checkout, an upload, a form with a fixed page count.
 * It is a thin full-width bar with no visible text of its own and no
 * indeterminate mode.
 *
 * Renders `role="progressbar"` with `aria-valuenow`/`-min`/`-max` on the
 * track, with the fill as a plain child element. Other `div` attributes,
 * such as `aria-labelledby`, are forwarded to the track.
 */
export const ProgressBar = ({ value, max = 100, label, className, ...rest }: ProgressBarProps) => {
  const clampedValue = Math.min(Math.max(value, 0), max)
  const percent = max > 0 ? (clampedValue / max) * 100 : 0

  return (
    <div
      data-part="root"
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label}
      className={cx('droppy-ProgressBar', className)}
      {...rest}
    >
      <div data-part="fill" className="droppy-ProgressBar-fill" style={{ width: `${percent}%` }} />
    </div>
  )
}
