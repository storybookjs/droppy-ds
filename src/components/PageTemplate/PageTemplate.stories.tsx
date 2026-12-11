import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'

import { Body } from '../Body'
import { Breadcrumb } from '../Breadcrumb'
import { Button } from '../Button'
import { Card } from '../Card'
import { Container } from '../Container'
import { ErrorBlock } from '../ErrorBlock'
import { FooterCard } from '../FooterCard'
import { Heading } from '../Heading'
import { Link } from '../Link'
import { PageSection } from '../PageSection'
import { Review } from '../Review'
import { TopBanner } from '../TopBanner'
import { PageTemplate } from './PageTemplate'

// A dark stand-in for a food photograph, inlined so stories never hit the network.
// The application's own header and footer. Droppy ships no Header component:
// routing, cart state and the logo belong to the app.
const siteHeader = (
  <header
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 'var(--ds-space-xs) var(--ds-space-sm)',
      borderBottom: '1px solid var(--ds-color-border-subtle)',
    }}
  >
    <Link href="/">Mealdrop</Link>
    <nav aria-label="Main" style={{ display: 'flex', gap: 'var(--ds-space-sm)' }}>
      <Link href="/">Home</Link>
      <Link href="/categories">All restaurants</Link>
    </nav>
    <Button clear icon="cart">
      Cart
    </Button>
  </header>
)

const siteFooter = (
  <footer
    style={{
      backgroundColor: 'var(--ds-color-surface-inverse)',
      padding: 'var(--ds-space-md) 0',
    }}
  >
    <Container
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))',
        gap: 'var(--ds-space-sm)',
      }}
    >
      <FooterCard
        title="Discover Mealdrop"
        links={[
          { name: 'About us', href: '/about' },
          { name: 'Careers', href: '/careers' },
          { name: 'Become a partner restaurant', href: '/partners' },
        ]}
      />
      <FooterCard
        title="Our social media"
        links={[
          { name: 'Instagram', href: 'https://instagram.com/mealdrop', external: true },
          { name: 'Facebook', href: 'https://facebook.com/mealdrop', external: true },
        ]}
      />
    </Container>
  </footer>
)

const meta = preview.meta({
  component: PageTemplate,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
})

/**
 * All three slots filled: the app's header, a category page inside `<main>`
 * (banner, then a `Container` of `PageSection`s), and a footer of `FooterCard`s.
 */
export const FullPageTemplate = meta.story({
  args: {
    header: siteHeader,
    footer: siteFooter,
    children: (
      <>
        <TopBanner
          title="Burgers"
          photoUrl="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 3'%3E%3Crect width='8' height='3' fill='%23402a1e'/%3E%3Ccircle cx='6' cy='1' r='2' fill='%23332117'/%3E%3C/svg%3E"
        />
        <Container>
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Categories', href: '/categories' },
              { label: 'Burgers' },
            ]}
          />
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--ds-space-md)',
              paddingBottom: 'var(--ds-space-lg)',
            }}
          >
            <PageSection title="Popular near you" topButtonLabel="View all burgers">
              <Card padded>
                <Heading level={3} size={4}>
                  Burger Kingdom
                </Heading>
                <Body size="S">Burgers, fries and shakes</Body>
                <Review rating={4.6} />
              </Card>
            </PageSection>
            <PageSection title="New on Mealdrop">
              <Card padded>
                <Heading level={3} size={4}>
                  Smash and Grill
                </Heading>
                <Body size="S">Smash burgers and loaded fries</Body>
                <Review />
              </Card>
            </PageSection>
          </div>
        </Container>
      </>
    ),
  },
})

/** Only children: a focused step such as order confirmation, with no site header or footer. */
export const ContentOnly = meta.story({
  args: {
    children: (
      <Container style={{ paddingBlock: 'var(--ds-space-md)' }}>
        <Heading level={1}>Order confirmed</Heading>
        <Body>Burger Kingdom is preparing your order. It should arrive in 25 to 35 minutes.</Body>
        <Button>Track your order</Button>
      </Container>
    ),
  },
})

/** Header and content with no footer: a checkout step that keeps navigation but drops footer links. */
export const HeaderAndContentWithoutFooter = meta.story({
  args: {
    header: siteHeader,
    children: (
      <Container style={{ paddingBlock: 'var(--ds-space-md)' }}>
        <Heading level={1}>Checkout</Heading>
        <Body>Delivering to Keizersgracht 12, Amsterdam.</Body>
        <Button large>Place order</Button>
      </Container>
    ),
  },
})

/** A 404 page: the content area's minimum height keeps the footer low under short content. */
export const ShortContentKeepsFooterLow = meta.story({
  args: {
    header: siteHeader,
    footer: siteFooter,
    children: (
      <Container>
        <ErrorBlock
          title="We couldn't find this page"
          body="It may have moved, or the address may be mistyped."
          buttonText="Back to home"
          onButtonClick={() => {}}
        />
      </Container>
    ),
  },
})

/**
 * Regression test, hidden from agents: `header` and `footer` render outside
 * the `<main>` landmark, and children render inside it.
 */
export const TestSlotsOutsideMainLandmark = meta.story({
  tags: ['!manifest'],
  args: {
    header: siteHeader,
    footer: siteFooter,
    children: <Heading level={1}>Checkout</Heading>,
  },
  play: async ({ canvas }) => {
    const main = canvas.getByRole('main')
    await expect(main).toContainElement(canvas.getByRole('heading', { name: 'Checkout' }))
    await expect(main).not.toContainElement(canvas.getByRole('banner'))
    await expect(main).not.toContainElement(canvas.getByRole('contentinfo'))
  },
})
