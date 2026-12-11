import { useState } from 'react'
import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Button } from '../Button'
import { Input } from './Input'

const meta = preview.meta({
  component: Input,
  tags: ['ai-generated'],
})

/** Uncontrolled fields in a checkout form: each has a label, a `name`, and submits with the form. */
export const DeliveryAddressForm = meta.story({
  render: (args) => (
    <form
      aria-label="Delivery address"
      style={{ maxWidth: 360 }}
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        event.currentTarget.dataset.submitted = String(data.get('street'))
      }}
    >
      <Input {...args} label="Street address" name="street" autoComplete="street-address" />
      <Input {...args} label="Flat or floor (optional)" name="flat" />
      <Input {...args} label="Postcode" name="postcode" autoComplete="postal-code" />
      <Button type="submit">Save address</Button>
    </form>
  ),
  play: async ({ canvas, userEvent }) => {
    const street = canvas.getByRole('textbox', { name: 'Street address' })
    await userEvent.type(street, '12 Baker Street')
    await expect(street).toHaveValue('12 Baker Street')
    await userEvent.click(canvas.getByRole('button', { name: 'Save address' }))
    await expect(canvas.getByRole('form', { name: 'Delivery address' })).toHaveAttribute(
      'data-submitted',
      '12 Baker Street'
    )
  },
})

/** `error` fills the reserved slot under the field and becomes the input's description. */
export const WithError = meta.story({
  args: {
    label: 'Postcode',
    defaultValue: 'NW1',
    error: 'Enter a full postcode, e.g. NW1 6XE',
    'aria-invalid': true,
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Postcode' })
    await expect(input).toHaveAccessibleDescription('Enter a full postcode, e.g. NW1 6XE')
  },
})

/** Controlled: `value` comes from state and `onChange` updates it, here to upper-case a promo code. */
export const ControlledValue = meta.story({
  args: { label: 'Promo code', onChange: fn() },
  render: function Render(args) {
    const [code, setCode] = useState('')
    return (
      <Input
        {...args}
        value={code}
        onChange={(event) => {
          setCode(event.target.value.toUpperCase())
          args.onChange?.(event)
        }}
      />
    )
  },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Promo code' })
    await userEvent.type(input, 'mealdrop10')
    await expect(input).toHaveValue('MEALDROP10')
    await expect(args.onChange).toHaveBeenCalledTimes(10)
  },
})

/** Validation wired by the caller: leaving a required field empty shows the error on blur. */
export const ErrorShownOnBlur = meta.story({
  args: { label: 'Phone number', type: 'tel', required: true },
  render: function Render(args) {
    const [error, setError] = useState<string>()
    return (
      <Input
        {...args}
        error={error}
        aria-invalid={error ? true : undefined}
        onBlur={(event) =>
          setError(event.target.value.trim() ? undefined : 'Enter a phone number for the courier')
        }
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Phone number' })
    await expect(input).toHaveAccessibleDescription('')
    await userEvent.click(input)
    await userEvent.tab()
    await expect(input).toHaveAccessibleDescription('Enter a phone number for the courier')
    await userEvent.type(input, '07700 900123')
    await userEvent.tab()
    await expect(input).toHaveAccessibleDescription('')
  },
})

/** A placeholder shows the expected format; the label still names the field. */
export const WithPlaceholder = meta.story({
  args: { label: 'Note for the courier', placeholder: 'e.g. Ring the top bell' },
})

/** `disabled` is forwarded to the input, which cannot be focused or edited. */
export const Disabled = meta.story({
  args: { label: 'Email', type: 'email', defaultValue: 'ada@example.com', disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Email' })).toBeDisabled()
  },
})

/** Without `label`, `aria-label` is forwarded to the input and names it, e.g. for a search box. */
export const AriaLabelWithoutVisibleLabel = meta.story({
  args: {
    type: 'search',
    'aria-label': 'Search restaurants',
    placeholder: 'Search restaurants or dishes',
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('searchbox', { name: 'Search restaurants' })
    await userEvent.type(input, 'ramen')
    await expect(input).toHaveValue('ramen')
  },
})

/**
 * Regression test, hidden from agents: the error slot is reserved, so a field
 * with a message is exactly as tall as one without.
 */
export const TestErrorSlotReservesHeight = meta.story({
  tags: ['!manifest'],
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
      <Input label="First name" />
      <Input label="Last name" error="Enter your last name" aria-invalid />
    </div>
  ),
  play: async ({ canvas }) => {
    const heightOf = (name: string) =>
      canvas.getByRole('textbox', { name }).parentElement?.getBoundingClientRect().height
    await expect(heightOf('Last name')).toBe(heightOf('First name'))
  },
})
