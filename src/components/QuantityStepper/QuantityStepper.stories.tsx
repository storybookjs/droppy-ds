import { useState } from 'react'
import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { QuantityStepper } from './QuantityStepper'

const meta = preview.meta({
  component: QuantityStepper,
  tags: ['ai-generated'],
})

/** Controlled wiring on a cart line: state holds the count and `onChange` stores the next one. */
export const ControlledCartLineQuantity = meta.story({
  args: { value: 1, onChange: fn(), 'aria-label': 'Margherita pizza quantity' },
  render: function Render(args) {
    const [quantity, setQuantity] = useState(1)
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <Body fontWeight="medium">Margherita pizza</Body>
        <QuantityStepper
          {...args}
          value={quantity}
          onChange={(next) => {
            setQuantity(next)
            args.onChange(next)
          }}
        />
        <Body>£{(quantity * 11.5).toFixed(2)}</Body>
      </div>
    )
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'increase quantity by one' }))
    await expect(args.onChange).toHaveBeenCalledWith(2)
    await expect(canvas.getByText('£23.00')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'decrease quantity by one' }))
    await expect(args.onChange).toHaveBeenLastCalledWith(1)
    await expect(canvas.getByText('£11.50')).toBeVisible()
  },
})

/** At `min` (1 by default) the minus button is disabled, so the count cannot reach zero. */
export const DecrementDisabledAtMin = meta.story({
  args: { value: 1, onChange: fn() },
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('button', { name: 'decrease quantity by one' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'increase quantity by one' })).toBeEnabled()
    await expect(args.onChange).not.toHaveBeenCalled()
  },
})

/** At `max` (10 by default) the plus button is disabled. */
export const IncrementDisabledAtMax = meta.story({
  args: { value: 10, onChange: fn() },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'increase quantity by one' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'decrease quantity by one' })).toBeEnabled()
  },
})

/** `min={0}` lets an optional extra start at none; `max` caps how many can be added. */
export const MinZeroForOptionalExtra = meta.story({
  args: { value: 0, min: 0, max: 3, onChange: fn(), 'aria-label': 'Extra mozzarella quantity' },
  render: function Render(args) {
    const [quantity, setQuantity] = useState(0)
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <Body>Extra mozzarella (+£1.50)</Body>
        <QuantityStepper
          {...args}
          value={quantity}
          onChange={(next) => {
            setQuantity(next)
            args.onChange(next)
          }}
        />
      </div>
    )
  },
  play: async ({ args, canvas, userEvent }) => {
    const increase = canvas.getByRole('button', { name: 'increase quantity by one' })
    await expect(canvas.getByRole('button', { name: 'decrease quantity by one' })).toBeDisabled()
    await userEvent.click(increase)
    await userEvent.click(increase)
    await userEvent.click(increase)
    await expect(args.onChange).toHaveBeenLastCalledWith(3)
    await expect(increase).toBeDisabled()
  },
})

/** Several steppers in one cart: each group gets an `aria-label` naming its dish. */
export const NamedPerItemInCart = meta.story({
  args: { value: 1, onChange: fn() },
  render: function Render(args) {
    const [cart, setCart] = useState([
      { dish: 'Margherita pizza', quantity: 1 },
      { dish: 'Tiramisu', quantity: 2 },
    ])
    return (
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, maxWidth: 360 }}>
        {cart.map((line) => (
          <li
            key={line.dish}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
          >
            <Body>{line.dish}</Body>
            <QuantityStepper
              {...args}
              aria-label={`${line.dish} quantity`}
              value={line.quantity}
              onChange={(next) => {
                setCart(cart.map((l) => (l.dish === line.dish ? { ...l, quantity: next } : l)))
                args.onChange(next)
              }}
            />
          </li>
        ))}
      </ul>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const tiramisu = canvas.getByRole('group', { name: 'Tiramisu quantity' })
    // Every stepper's buttons share the same names; the second pair belongs to the tiramisu line.
    const increaseButtons = canvas.getAllByRole('button', { name: 'increase quantity by one' })
    await userEvent.click(increaseButtons[1]!)
    await expect(tiramisu).toHaveTextContent('3')
    await expect(
      canvas.getByRole('group', { name: 'Margherita pizza quantity' })
    ).toHaveTextContent('1')
  },
})
