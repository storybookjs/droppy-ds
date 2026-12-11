import { useState } from 'react'
import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { Button } from '../Button'
import { Select } from './Select'

const meta = preview.meta({
  component: Select,
  tags: ['ai-generated'],
})

/** Controlled wiring: `value` lives in state and `onChange` hands back the chosen option. */
export const ControlledDeliveryTime = meta.story({
  args: {
    label: 'Delivery time',
    options: ['As soon as possible', '18:30', '19:00', '19:30'],
    onChange: fn(),
  },
  render: function Render(args) {
    const [time, setTime] = useState<string | number>('As soon as possible')
    return (
      <Select
        {...args}
        value={time}
        onChange={(next) => {
          setTime(next)
          args.onChange?.(next)
        }}
      />
    )
  },
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Delivery time' })
    await userEvent.selectOptions(select, '19:00')
    await expect(select).toHaveValue('19:00')
    await expect(args.onChange).toHaveBeenCalledWith('19:00')
  },
})

/** Numeric options come back from `onChange` as numbers, ready for arithmetic. */
export const NumericOptionsReturnNumbers = meta.story({
  args: { label: 'Servings', options: [1, 2, 3, 4], onChange: fn() },
  render: function Render(args) {
    const [servings, setServings] = useState<string | number>(2)
    return (
      <div style={{ maxWidth: 240 }}>
        <Select
          {...args}
          value={servings}
          onChange={(next) => {
            setServings(next)
            args.onChange?.(next)
          }}
        />
        <Body size="S">Family lasagne: £{(Number(servings) * 9.5).toFixed(2)}</Body>
      </div>
    )
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.selectOptions(canvas.getByRole('combobox', { name: 'Servings' }), '3')
    await expect(args.onChange).toHaveBeenCalledWith(3)
    await expect(canvas.getByText('Family lasagne: £28.50')).toBeVisible()
  },
})

/** Without `label`, `aria-label` is forwarded to the `<select>` and names it. */
export const AriaLabelWithoutVisibleLabel = meta.story({
  args: {
    'aria-label': 'Sort restaurants by',
    options: ['Recommended', 'Fastest delivery', 'Top rated'],
    value: 'Recommended',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Sort restaurants by' })).toHaveValue(
      'Recommended'
    )
  },
})

/** `disabled` is forwarded to the `<select>`: the choice is shown but cannot be changed. */
export const Disabled = meta.story({
  args: {
    label: 'Delivery time',
    options: ['As soon as possible', '18:30'],
    value: 'As soon as possible',
    disabled: true,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Delivery time' })).toBeDisabled()
  },
})

/** The control fills its container, and a long option is clipped before it reaches the chevron. */
export const LongOptionInNarrowContainer = meta.story({
  args: {
    label: 'Drop-off instructions',
    options: ['Leave at the door and ring the bell twice', 'Hand it to me'],
    value: 'Leave at the door and ring the bell twice',
  },
  render: (args) => (
    <div style={{ width: 220 }}>
      <Select {...args} />
    </div>
  ),
})

/** `name` is forwarded, so the selected option is submitted with the enclosing form. */
export const SubmitsWithFormByName = meta.story({
  args: {
    label: 'Cutlery',
    name: 'cutlery',
    options: ['No cutlery', 'One set', 'Two sets'],
    value: 'One set',
  },
  render: (args) => (
    <form
      aria-label="Order options"
      onSubmit={(event) => {
        event.preventDefault()
        event.currentTarget.dataset.cutlery = String(
          new FormData(event.currentTarget).get('cutlery')
        )
      }}
    >
      <Select {...args} />
      <Button type="submit">Save options</Button>
    </form>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save options' }))
    await expect(canvas.getByRole('form', { name: 'Order options' })).toHaveAttribute(
      'data-cutlery',
      'One set'
    )
  },
})

/**
 * Regression test, hidden from agents: Select keeps no state of its own, so
 * without a caller updating `value` the selection snaps back.
 */
export const TestSelectionRevertsWithoutStateUpdate = meta.story({
  tags: ['!manifest'],
  args: { label: 'Delivery time', options: ['As soon as possible', '18:30'], onChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Delivery time' })
    await userEvent.selectOptions(select, '18:30')
    await expect(args.onChange).toHaveBeenCalledWith('18:30')
    await expect(select).toHaveValue('As soon as possible')
  },
})
