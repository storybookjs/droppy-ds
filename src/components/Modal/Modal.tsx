import { useRef, type PropsWithChildren, type ReactNode } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import theme from '../../theme'

import { Button } from '../Button'
import { cx } from '../../utils/cx'
import { useContainer } from '../../utils/useContainer'

export type ModalProps = {
  /** Whether the dialog is shown. Controlled only: there is no trigger or internal open state. */
  isOpen: boolean
  /** Called on the close button, Escape or a press outside. Set `isOpen` to `false` here. */
  onClose: () => void
  /** Where to portal. Accepts an element or a selector; defaults to the body. */
  container?: HTMLElement | string | null
  /** Accessible name for the dialog. Defaults to `"dialog"`, so pass one that names the content. */
  'aria-label'?: string
  /** Extra class names for the dialog popup, merged with the component's own. */
  className?: string
  /** The dialog content. Rendered edge to edge: the Modal adds no padding around it. */
  children?: ReactNode
}

/**
 * A dialog that blocks the page until the person decides or dismisses it.
 *
 * Renders a centred card on desktop and a bottom sheet on mobile, with a
 * built-in close button. Base UI's `Dialog` supplies the modal behaviour:
 * focus trap, Escape to close, outside-press dismissal and scroll lock.
 */
export const Modal = ({
  children,
  isOpen,
  onClose,
  container,
  className,
  'aria-label': ariaLabel = 'dialog',
}: PropsWithChildren<ModalProps>) => {
  const resolvedContainer = useContainer(container)

  // Focus the popup itself rather than the close button: the dialog's content
  // is what the user asked for, and landing on "close" reads as an invitation
  // to leave. Tab still reaches the close button first.
  const popupRef = useRef<HTMLDivElement>(null)

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <Dialog.Portal container={resolvedContainer}>
        <Dialog.Backdrop
          data-part="backdrop"
          className={cx(theme.DialogBackdrop, 'droppy-Modal-backdrop')}
          data-testid="modal-backdrop"
        />
        <Dialog.Popup
          data-part="root"
          ref={popupRef}
          initialFocus={popupRef}
          className={cx(theme.DialogPopup, 'droppy-Modal', className)}
          data-testid="modal"
          aria-label={ariaLabel}
        >
          <div data-part="topbar" className="droppy-Modal-topBar">
            <Button
              data-part="close"
              data-testid="modal-close-btn"
              onClick={onClose}
              clear
              round
              icon="cross"
              aria-label="close modal"
              iconSize={16}
            />
          </div>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
