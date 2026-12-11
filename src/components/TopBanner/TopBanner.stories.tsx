import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { Breadcrumb } from '../Breadcrumb'
import { Container } from '../Container'
import { TopBanner } from './TopBanner'

// A dark stand-in for a food photograph, inlined so stories never hit the network.
const bannerPhoto =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 3'%3E%3Crect width='8' height='3' fill='%23402a1e'/%3E%3Ccircle cx='6' cy='1' r='2' fill='%23332117'/%3E%3C/svg%3E"

const meta = preview.meta({
  component: TopBanner,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
})

/** A restaurant page banner: the name is the page's `h1`, in white over a dark photo. */
export const RestaurantTitleOverPhoto = meta.story({
  args: { title: 'Burger Kingdom', photoUrl: bannerPhoto },
})

/** Without `photoUrl` the band fills with the highlight surface and the title turns dark. */
export const TitleOnHighlightSurface = meta.story({
  args: { title: 'Categories' },
})

/** The banner spans the page edge to edge; the breadcrumb and content below sit in a `Container`. */
export const FullBleedAboveContainedContent = meta.story({
  args: { title: 'Burgers', photoUrl: bannerPhoto },
  render: (args) => (
    <>
      <TopBanner {...args} />
      <Container>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Categories', href: '/categories' },
            { label: 'Burgers' },
          ]}
        />
        <Body>12 restaurants deliver burgers to your address.</Body>
      </Container>
    </>
  ),
})

/** `level={2}` keeps the outline correct when the page's `h1` sits outside the banner. */
export const SecondLevelTitle = meta.story({
  args: { title: 'Free delivery on sushi this week', level: 2 },
})

/** With `photoUrl` and no `title`, no heading is rendered: a purely decorative photo band. */
export const PhotoWithoutTitle = meta.story({
  args: { photoUrl: bannerPhoto },
})

/** With neither prop the banner is an empty highlight band, e.g. while the page loads. */
export const EmptyBandWithoutTitleOrPhoto = meta.story({})
