import type { PropsWithChildren, ReactNode } from 'react'
import { Drawer } from '@base-ui/react/drawer'
import theme from '../../theme'

import { Button } from '../Button'
import { Heading } from '../Heading'
import { cx } from '../../utils/cx'
import { useContainer } from '../../utils/useContainer'

export type SidebarProps = {
  /** Whether the panel is shown. Controlled only: there is no trigger or internal open state. */
  isOpen: boolean
  /** Heading shown in the top bar. Also names the dialog. */
  title: string
  /** Called on the close button, Escape, a swipe or a press outside. Set `isOpen` to `false` here. */
  onClose: () => void
  /** Pinned to the bottom of the panel, for totals and primary actions. Omit to render no footer. */
  footer?: ReactNode
  /** Where to portal. Accepts an element or a selector; defaults to the body. */
  container?: HTMLElement | string | null
  /** Extra class names for the panel, merged with the component's own. */
  className?: string
  /** The panel content. Padded, and scrolls on its own between the top bar and the footer. */
  children?: ReactNode
}

/**
 * A titled panel that slides in from the trailing edge: carts, filters.
 *
 * Renders a full-height dialog with a top bar (title and close button), a
 * scrolling content area and an optional pinned footer. Base UI's `Drawer`
 * supplies Escape-to-close, swipe-to-dismiss, the focus trap and the scroll
 * lock.
 */
export const Sidebar = ({
  children,
  footer,
  isOpen,
  title,
  onClose,
  container,
  className,
}: PropsWithChildren<SidebarProps>) => {
  const resolvedContainer = useContainer(container)

  return (
    <Drawer.Root
      open={isOpen}
      swipeDirection="right"
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <Drawer.Portal container={resolvedContainer}>
        <Drawer.Backdrop
          data-part="backdrop"
          className={cx(theme.DrawerBackdrop, 'droppy-Sidebar-backdrop')}
          data-testid="sidebar-backdrop"
        />
        <Drawer.Viewport className="droppy-Sidebar-viewport">
          <Drawer.Popup
            data-part="root"
            className={cx(theme.DrawerPopup, 'droppy-Sidebar', className)}
            data-testid="sidebar"
          >
            <div data-part="topbar" className="droppy-Sidebar-topBar">
              <Drawer.Title
                data-part="title"
                className={theme.DrawerTitle}
                render={<Heading level={4}>{title}</Heading>}
              />
              <Button
                data-part="close"
                aria-label="close sidebar"
                data-testid="sidebar-close-btn"
                onClick={onClose}
                clear
                round
                icon="cross"
                iconSize={16}
              />
            </div>
            <div
              data-part="content"
              className="droppy-Sidebar-content"
              data-testid="sidebar-content"
            >
              {children}
            </div>
            {footer && (
              <div
                data-part="footer"
                className="droppy-Sidebar-footer"
                data-testid="sidebar-footer"
              >
                {footer}
              </div>
            )}
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
