import { expect, waitFor } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { Heading } from '../Heading'

import { ScrollArea } from './ScrollArea'

const meta = preview.meta({
  component: ScrollArea,
  tags: ['ai-generated'],
})

/** Long text in the default fixed-size panel. It scrolls vertically; the scrollbar shows on hover. */
export const AllergenNotesScrollVertically = meta.story({
  render: (args) => (
    <ScrollArea {...args}>
      <Heading level={3} size={5}>
        Allergen information
      </Heading>
      <Body size="S">
        Margherita pizza contains gluten and milk. The dough is proved for 48 hours in a kitchen
        that also handles nuts and sesame.
      </Body>
      <Body size="S">
        Spaghetti carbonara contains gluten, egg and milk. A gluten-free pasta is available on
        request.
      </Body>
      <Body size="S">
        Tiramisu contains gluten, egg and milk, and is made with coffee liqueur. Ask the restaurant
        before ordering if you have a severe allergy.
      </Body>
    </ScrollArea>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const viewport = canvasElement.querySelector<HTMLElement>('[data-part="viewport"]')!
    const scrollbar = canvasElement.querySelector<HTMLElement>('[data-part="scrollbar"]')!
    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight)

    await userEvent.hover(viewport)
    await waitFor(() => expect(scrollbar).toHaveAttribute('data-hovering'))

    // An overflowing viewport is a tab stop, so the keyboard can scroll it.
    await userEvent.tab()
    await expect(viewport).toHaveFocus()
  },
})

/** `orientation="horizontal"` for content wider than the panel, such as a table that must not wrap. */
export const HorizontalForWideTable = meta.story({
  args: { orientation: 'horizontal' },
  render: (args) => (
    <ScrollArea {...args}>
      <table style={{ whiteSpace: 'nowrap', borderSpacing: '1.5rem 0.5rem', textAlign: 'left' }}>
        <caption style={{ textAlign: 'left' }}>
          <Body type="span" size="S" fontWeight="bold">
            Nutrition per serving
          </Body>
        </caption>
        <thead>
          <tr>
            <th scope="col">Dish</th>
            <th scope="col">Energy</th>
            <th scope="col">Protein</th>
            <th scope="col">Carbohydrate</th>
            <th scope="col">Fat</th>
            <th scope="col">Salt</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Margherita pizza</th>
            <td>820 kcal</td>
            <td>34 g</td>
            <td>102 g</td>
            <td>28 g</td>
            <td>3.1 g</td>
          </tr>
        </tbody>
      </table>
    </ScrollArea>
  ),
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector<HTMLElement>('[data-part="viewport"]')!
    const scrollbars = canvasElement.querySelectorAll('[data-part="scrollbar"]')

    await expect(viewport.scrollWidth).toBeGreaterThan(viewport.clientWidth)
    await expect(scrollbars).toHaveLength(1)
    await expect(scrollbars[0]).toHaveAttribute('data-orientation', 'horizontal')
  },
})

/** `orientation="both"` when content overflows on two axes: two scrollbars and the corner between them. */
export const BothAxesForLargeTable = meta.story({
  args: { orientation: 'both' },
  render: (args) => (
    <ScrollArea {...args}>
      <table style={{ whiteSpace: 'nowrap', borderSpacing: '1.5rem 0.5rem', textAlign: 'left' }}>
        <caption style={{ textAlign: 'left' }}>
          <Body type="span" size="S" fontWeight="bold">
            Nutrition per serving
          </Body>
        </caption>
        <thead>
          <tr>
            <th scope="col">Dish</th>
            <th scope="col">Energy</th>
            <th scope="col">Protein</th>
            <th scope="col">Carbohydrate</th>
            <th scope="col">Fat</th>
            <th scope="col">Salt</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Margherita pizza', '820 kcal', '34 g', '102 g', '28 g', '3.1 g'],
            ['Spaghetti carbonara', '760 kcal', '31 g', '88 g', '30 g', '2.4 g'],
            ['Burrata salad', '410 kcal', '18 g', '12 g', '32 g', '1.2 g'],
            ['Garlic bread', '350 kcal', '8 g', '44 g', '15 g', '1.6 g'],
            ['Tiramisu', '450 kcal', '7 g', '41 g', '27 g', '0.2 g'],
          ].map(([dish, ...values]) => (
            <tr key={dish}>
              <th scope="row">{dish}</th>
              {values.map((value, index) => (
                <td key={index}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollArea>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-part="scrollbar"]')).toHaveLength(2)
    await expect(canvasElement.querySelector('[data-part="corner"]')).toBeInTheDocument()
  },
})

/** Content that fits: the same fixed-size panel, with no scrollbar and no tab stop. */
export const ShortContentWithoutScrollbar = meta.story({
  render: (args) => (
    <ScrollArea {...args}>
      <Heading level={3} size={5}>
        Delivery notes
      </Heading>
      <Body size="S">Ring the bell twice. Leave the order at the door.</Body>
    </ScrollArea>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-part="scrollbar"]')).not.toBeInTheDocument()
    await expect(canvasElement.querySelector('[data-part="viewport"]')).toHaveAttribute(
      'tabindex',
      '-1'
    )
  },
})
