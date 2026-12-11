import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from './Body'

/** Inline stand-in for a dish photo, so the stories never hit the network. */
const dishPhoto =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 240'%3E%3Crect width='400' height='240' fill='%23b5651d'/%3E%3Ccircle cx='200' cy='120' r='84' fill='%23f3d9a4'/%3E%3Ccircle cx='200' cy='120' r='52' fill='%23d9482b'/%3E%3C/svg%3E"

const meta = preview.meta({
  component: Body,
  tags: ['ai-generated'],
})

/** The defaults: a `<p>` at the base size and regular weight, for a dish description. */
export const DishDescriptionParagraph = meta.story({
  args: {
    children:
      'Crispy fried chicken thigh with pickled slaw and chipotle mayo on a toasted brioche bun.',
  },
})

/** The four sizes, from the base size down through `S`, `XS` and `XXS`. */
export const SizesBaseToXXS = meta.story({
  render: () => (
    <div>
      <Body>Base: delivery in 25 to 35 minutes</Body>
      <Body size="S">S: delivery in 25 to 35 minutes</Body>
      <Body size="XS">XS: delivery in 25 to 35 minutes</Body>
      <Body size="XXS">XXS: delivery in 25 to 35 minutes</Body>
    </div>
  ),
})

/** `type="span"` for short runs laid out by a parent: a cart line with its price in bold. */
export const SpansInCartLine = meta.story({
  args: { type: 'span', children: '2 × Margherita pizza' },
  render: (args) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', maxWidth: 360 }}>
      <Body {...args} />
      <Body type="span" fontWeight="bold">
        €19.00
      </Body>
    </div>
  ),
})

/** The four weights: `regular` (default), `medium`, `bold` and `black`. */
export const WeightsRegularToBlack = meta.story({
  render: () => (
    <div>
      <Body fontWeight="regular">Regular: order total €24.50</Body>
      <Body fontWeight="medium">Medium: order total €24.50</Body>
      <Body fontWeight="bold">Bold: order total €24.50</Body>
      <Body fontWeight="black">Black: order total €24.50</Body>
    </div>
  ),
})

/** `type="label"` forwards `htmlFor`, so the text names a control and clicking it toggles it. */
export const LabelForCheckbox = meta.story({
  args: { type: 'label', htmlFor: 'add-cutlery', size: 'S', children: 'Add cutlery and napkins' },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <input id="add-cutlery" type="checkbox" />
      <Body {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Add cutlery and napkins'))
    await expect(canvas.getByRole('checkbox', { name: 'Add cutlery and napkins' })).toBeChecked()
  },
})

/** `type="figcaption"` captions a photo inside a `<figure>`, at the `XS` size. */
export const FigcaptionUnderPhoto = meta.story({
  args: { type: 'figcaption', size: 'XS', children: 'Margherita, baked in a wood-fired oven' },
  render: (args) => (
    <figure style={{ margin: 0, width: 320, maxWidth: '100%' }}>
      <img src={dishPhoto} alt="Margherita pizza" style={{ display: 'block', width: '100%' }} />
      <Body {...args} />
    </figure>
  ),
})

/** `color` takes a colour token for quieter supporting text that still follows the theme. */
export const SecondaryColourFromToken = meta.story({
  args: {
    size: 'S',
    color: 'var(--ds-color-text-secondary)',
    children: 'Minimum order €15.00. Delivery fee €2.50.',
  },
})
