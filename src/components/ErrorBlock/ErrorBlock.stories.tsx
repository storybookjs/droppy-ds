import { Lottie } from 'lottie-react'
import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Container } from '../Container'
import { TopBanner } from '../TopBanner'
import errorAnimation from './animations/Error.json'
import notFoundAnimation from './animations/NotFound.json'
import { ErrorBlock } from './ErrorBlock'

// A plate drawn inline, so the static-image story never hits the network.
const meta = preview.meta({
  component: ErrorBlock,
  tags: ['ai-generated'],
  args: { onButtonClick: fn() },
})

/** A 404 page. The Lottie animation is the app's own asset, passed through `illustration`. */
export const PageNotFoundWithAnimation = meta.story({
  args: {
    title: "We couldn't find this page",
    illustration: <Lottie src={notFoundAnimation} aria-hidden="true" style={{ width: 280 }} />,
    body: 'It may have moved, or the address may be mistyped.',
    buttonText: 'Back to home',
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Back to home' }))
    await expect(args.onButtonClick).toHaveBeenCalledOnce()
  },
})

/** A failed request: the button retries the same request instead of leaving the page. */
export const RequestFailedWithRetry = meta.story({
  args: {
    title: 'Something went wrong',
    illustration: <Lottie src={errorAnimation} aria-hidden="true" style={{ width: 280 }} />,
    body: "We couldn't load the restaurants near you. Check your connection and try again.",
    buttonText: 'Try again',
  },
})

/** `illustration` is optional: an empty category needs only the title, body and action. */
export const WithoutIllustration = meta.story({
  args: {
    title: 'No restaurants here yet',
    body: 'We are still signing up vegan restaurants in your area. Other categories deliver today.',
    buttonText: 'Browse all categories',
  },
})

/** The illustration slot takes any node; a decorative `<img>` gets an empty `alt`. */
export const WithStaticImageIllustration = meta.story({
  args: {
    title: 'Your cart is empty',
    illustration: (
      <img
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 160'%3E%3Ccircle cx='80' cy='80' r='70' fill='%23e6e6e6'/%3E%3Ccircle cx='80' cy='80' r='46' fill='%23fff' stroke='%23bdbdbd' stroke-width='3'/%3E%3C/svg%3E"
        alt=""
        width={160}
        height={160}
      />
    ),
    body: 'Add a dish from any restaurant and it will show up here.',
    buttonText: 'Find something to eat',
  },
})

/** In a page: the block sits in a `Container` under the banner, replacing the missing list. */
export const EmptyCategoryBelowTopBanner = meta.story({
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'No restaurants here yet',
    body: 'We are still signing up vegan restaurants in your area. Other categories deliver today.',
    buttonText: 'Browse all categories',
  },
  render: (args) => (
    <>
      <TopBanner title="Vegan" />
      <Container>
        <ErrorBlock {...args} />
      </Container>
    </>
  ),
})
