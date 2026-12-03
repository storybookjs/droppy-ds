import { expect } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Breadcrumb } from '../Breadcrumb'
import { Container } from '../Container'
import { FooterCard } from '../FooterCard'
import { Heading } from '../Heading'
import { TopBanner } from '../TopBanner'
import { PageTemplate } from './PageTemplate'

const pageContent = (
  <Container>
    <Breadcrumb
      items={[
        { label: 'Home', href: '/' },
        { label: 'Burgers', href: '/categories/burgers' },
        { label: 'Burger Palace' },
      ]}
    />
    <Heading level={2}>Menu</Heading>
    <Body>Smash burgers, loaded fries and thick milkshakes, made to order.</Body>
  </Container>
)

const meta = preview.meta({
  component: PageTemplate,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  args: { children: pageContent },
})

export const FullPageTemplate = meta.story({
  args: {
    header: <TopBanner title="Burger Palace" />,
    footer: (
      <Container>
        <FooterCard
          title="Droppy"
          links={[
            { name: 'About us', href: '/about' },
            { name: 'Careers', href: '/careers' },
            { name: 'Help centre', href: '/help' },
          ]}
        />
      </Container>
    ),
  },
  play: async ({ canvas }) => {
    // Only the children sit inside the <main> landmark; header and footer frame it.
    const main = canvas.getByRole('main')
    await expect(main).toContainElement(canvas.getByRole('heading', { name: 'Menu' }))
    await expect(main).not.toContainElement(
      canvas.getByRole('heading', { name: 'Burger Palace' })
    )
    await expect(main).not.toContainElement(canvas.getByRole('heading', { name: 'Droppy' }))
  },
})

export const ContentOnly = meta.story({})
