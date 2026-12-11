import type { ReactNode } from 'react'
import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import theme from '../../theme'

import { cx } from '../../utils/cx'

export type TabItem = {
  /** Identifies this tab in `value`/`defaultValue`/`onValueChange` and links it to its panel. */
  value: string
  /** Rendered inside the tab button. */
  label: ReactNode
  /** Rendered inside the panel when this tab is active. */
  content: ReactNode
  /** Blocks selecting this tab by pointer or keyboard. */
  disabled?: boolean
}

export type TabsProps = {
  /** The tabs, in display order. Each renders a tab button and the panel it switches to. */
  tabs: TabItem[]
  /** Value of the tab active on first render, when uncontrolled. Defaults to the first tab. */
  defaultValue?: string
  /** Value of the active tab, when controlled. Pair with `onValueChange`. */
  value?: string
  /** Called with the tab's value when the person activates a different tab. */
  onValueChange?: (value: string) => void
  /** Extra class names for the root element, merged with the component's own. */
  className?: string
}

/**
 * A set of panels shown one at a time, switched by a row of tab buttons.
 *
 * For a restaurant's menu sections, a profile's sub-views, anything reviewed
 * one part at a time rather than all at once. Base UI's `Tabs` supplies the
 * roving focus, activation timing, and the animated `Indicator`; this covers
 * the common case of a static list of tabs with a label and panel content
 * each.
 */
export const Tabs = ({ tabs, defaultValue, value, onValueChange, className }: TabsProps) => (
  <BaseTabs.Root
    data-part="root"
    className={cx(theme.TabsRoot, 'droppy-Tabs', className)}
    defaultValue={defaultValue}
    value={value}
    onValueChange={onValueChange}
  >
    <BaseTabs.List data-part="list" className={theme.TabsList}>
      {tabs.map((tab) => (
        <BaseTabs.Tab
          key={tab.value}
          data-part="tab"
          value={tab.value}
          disabled={tab.disabled}
          className={theme.TabsTab}
        >
          {tab.label}
        </BaseTabs.Tab>
      ))}
      <BaseTabs.Indicator data-part="indicator" className={theme.TabsIndicator} />
    </BaseTabs.List>
    <div data-part="viewport" className={theme.TabsPanelViewport}>
      {tabs.map((tab) => (
        <BaseTabs.Panel
          key={tab.value}
          data-part="panel"
          value={tab.value}
          className={theme.TabsPanel}
        >
          {tab.content}
        </BaseTabs.Panel>
      ))}
    </div>
  </BaseTabs.Root>
)
