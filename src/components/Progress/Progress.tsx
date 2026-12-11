import type { ComponentProps, ReactNode } from 'react'
import { Progress as BaseProgress } from '@base-ui/react/progress'
import theme from '../../theme'

import { cx } from '../../utils/cx'

type DefaultProps = {
  /** Current value. `null` (or omitted) renders an indeterminate bar. */
  value?: number | null
  /** Upper bound `value` is measured against. */
  max?: number
  /** Visible label above the track, and the bar's accessible name. Without it, pass `aria-label`. */
  label?: ReactNode
  /** Renders the formatted value next to the label: a percentage of `max` unless `format` is
   *  passed. Renders nothing while the bar is indeterminate. */
  showValue?: boolean
  /** Extra class for the root element. */
  className?: string
}

export type ProgressProps = DefaultProps &
  Omit<ComponentProps<typeof BaseProgress.Root>, keyof DefaultProps | 'value' | 'render'>

/**
 * A progress bar with a visible label and value; indeterminate when no value is given.
 *
 * Built on Base UI's `Progress`, adding a `Label` and a formatted `Value`
 * part on top of the plain fill `ProgressBar` renders. `value={null}` (or
 * omitting it) puts the bar in indeterminate mode, for a wait whose length or
 * step count isn't known: something `ProgressBar` has no way to express.
 *
 * Every other prop is forwarded to Base UI's `Progress.Root`, e.g. `format`
 * (`Intl.NumberFormat` options for the displayed value) and `aria-label`.
 */
export const Progress = ({
  value = null,
  max = 100,
  label,
  showValue,
  className,
  ...rest
}: ProgressProps) => (
  <BaseProgress.Root
    data-part="root"
    value={value}
    max={max}
    className={cx(theme.ProgressRoot, 'droppy-Progress', className)}
    {...rest}
  >
    {(label || showValue) && (
      <>
        {label && (
          <BaseProgress.Label data-part="label" className={theme.ProgressLabel}>
            {label}
          </BaseProgress.Label>
        )}
        {showValue && <BaseProgress.Value data-part="value" className={theme.ProgressValue} />}
      </>
    )}
    <BaseProgress.Track data-part="track" className={theme.ProgressTrack}>
      <BaseProgress.Indicator data-part="indicator" className={theme.ProgressIndicator} />
    </BaseProgress.Track>
  </BaseProgress.Root>
)
