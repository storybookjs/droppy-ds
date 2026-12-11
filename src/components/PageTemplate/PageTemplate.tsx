import type { PropsWithChildren, ReactNode } from 'react'

import { cx } from '../../utils/cx'

export type PageTemplateProps = {
  /** Rendered above the content area, outside the `<main>` landmark. */
  header?: ReactNode
  /** Rendered below the content area, outside the `<main>` landmark. */
  footer?: ReactNode
  /** Extra class names, merged onto the root element after the component's own. */
  className?: string
}

/**
 * The page shell every routed page sits inside: header, `<main>` content area, footer.
 *
 * Children render inside the `<main>` landmark. The content area carries a
 * minimum height of the viewport minus 200px, so a short page's footer still
 * lands near the bottom of the viewport instead of riding up under the fold.
 */
export const PageTemplate = ({
  header,
  footer,
  children,
  className,
}: PropsWithChildren<PageTemplateProps>) => (
  <div data-part="root" className={cx('droppy-PageTemplate', className)}>
    {header}
    <main data-part="content" className="droppy-PageTemplate-content">
      {children}
    </main>
    {footer}
  </div>
)
