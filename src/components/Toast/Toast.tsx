import { Fragment, type ReactNode } from 'react'
import { Toast as BaseToast } from '@base-ui/react/toast'
import theme from '../../theme'

import { cx } from '../../utils/cx'
import { useContainer } from '../../utils/useContainer'

export type ToastProviderProps = {
  /** The page content that raises toasts via `useToast`. */
  children?: ReactNode
  /** Where to portal the toast stack. Accepts an element or a selector; defaults to the body. */
  container?: HTMLElement | string | null
  /** The default time (ms) before a toast auto-dismisses; 5000 when unset. `0` disables auto-dismiss. */
  timeout?: number
  /** The maximum number of toasts shown at once; older ones are marked limited rather than removed. */
  limit?: number
  /** Extra class names for the toast stack's viewport, merged with the component's own. */
  className?: string
}

function ToastStack() {
  const { toasts } = BaseToast.useToastManager()

  return toasts.map((toast) => (
    <Fragment key={toast.id}>
      <BaseToast.Root data-part="toast" toast={toast} className={theme.ToastRoot}>
        <BaseToast.Content data-part="content" className={theme.ToastContent}>
          <div className={theme.ToastText}>
            <BaseToast.Title data-part="title" className={theme.ToastTitle} />
            <BaseToast.Description data-part="description" className={theme.ToastDescription} />
          </div>
          <BaseToast.Close data-part="close" className={theme.ToastClose}>
            Dismiss
          </BaseToast.Close>
        </BaseToast.Content>
      </BaseToast.Root>
    </Fragment>
  ))
}

/**
 * Hosts the self-dismissing notifications that components raise with the `useToast` hook.
 *
 * Toast has no trigger and no open prop of its own: a consuming app wraps
 * its tree once in this provider, then raises toasts imperatively through
 * `useToast().add(...)`. The stack is portalled to the bottom corner of the
 * page, and each toast renders its title, its description and a "Dismiss"
 * button; there is nothing else to compose by hand.
 */
export const ToastProvider = ({
  children,
  container,
  timeout,
  limit,
  className,
}: ToastProviderProps) => {
  const resolvedContainer = useContainer(container)

  return (
    <BaseToast.Provider timeout={timeout} limit={limit}>
      {children}
      <BaseToast.Portal container={resolvedContainer}>
        <BaseToast.Viewport
          data-part="root"
          className={cx(theme.ToastViewport, 'droppy-Toast', className)}
        >
          <ToastStack />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  )
}

/**
 * Raises and manages toasts from anywhere beneath `ToastProvider`.
 *
 * A thin re-export of Base UI's toast manager hook: `add` queues a toast
 * (`title`, `description`, `type`, `timeout`) and returns its id, and
 * `promise` chains a loading toast through to success or error so async work
 * reports its own outcome.
 */
export const useToast = BaseToast.useToastManager
