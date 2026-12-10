import { expect, fn } from 'storybook/test'

import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Card } from '../Card'
import { Heading } from '../Heading'
import { PageSection } from './PageSection'

const categories = ['Burgers', 'Pizza', 'Sushi', 'Desserts']

const categoryRow = (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
    {categories.map((name) => (
      <Card key={name} padded>
        <Heading level={3} size={5}>
          {name}
        </Heading>
        <Body size="S">12 restaurants</Body>
      </Card>
    ))}
  </div>
)

const meta = preview.meta({
  component: PageSection,
  tags: ['ai-generated'],
  args: { title: 'Categories', children: categoryRow, onTopButtonClick: fn() },
})

export const Default = meta.story({
  args: { topButtonLabel: 'View all categories' },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { level: 2, name: 'Categories' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'View all categories' }))
    await expect(args.onTopButtonClick).toHaveBeenCalledOnce()
  },
})

export const WithoutAction = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument()
  },
})

export const Anatomy = meta.story({
  args: { topButtonLabel: 'View all categories' },
  parameters: {
    anatomy: {
      parts: [
        { id: 'root', name: 'Root', description: 'The section: title row above, content below.' },
        {
          id: 'top',
          name: 'Top',
          description: 'The title row — heading on one side, optional action on the other.',
        },
        { id: 'title', name: 'Title', description: 'The `h2`.' },
        {
          id: 'action',
          name: 'Action',
          description: 'The `clear` Button, rendered only when `topButtonLabel` is set.',
        },
      ],
    },
  },
})
