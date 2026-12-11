// A small app with one route per component state, as an end-to-end test needs:
// /Button/Primary renders the Primary state of Button. Callbacks write to a
// visible log, because an end-to-end test can only assert what the page shows.
import { useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'

import '../../src/styles/index.css'
import { Accordion } from '../../src/components/Accordion/Accordion'
import { Badge } from '../../src/components/Badge/Badge'
import { Button } from '../../src/components/Button/Button'
import { Input } from '../../src/components/Input/Input'
import { QuantityStepper } from '../../src/components/QuantityStepper/QuantityStepper'
import { Review } from '../../src/components/Review/Review'
import { TopBanner } from '../../src/components/TopBanner/TopBanner'
import { faqItems } from '../gen/pw/faqItems'
import { photoDataUri } from '../gen/pw/photo'

type Log = (entry: unknown) => void
const routes: Record<string, (log: Log) => ReactNode> = {
  'Button/Primary': (log) => <Button onClick={() => log('click')}>Order now</Button>,
  'Button/Clear': () => <Button clear>Cancel</Button>,
  'Button/Large': () => <Button large>Checkout</Button>,
  'Button/WithIcon': () => <Button icon="cart">Add to cart</Button>,
  'Button/RoundIconOnly': () => (
    <Button icon="cross" iconSize={16} round clear aria-label="close modal" />
  ),
  'Button/Disabled': (log) => (
    <Button onClick={() => log('click')} disabled>
      Order now
    </Button>
  ),
  'Button/TestThemeFillApplied': () => <Button>Submit</Button>,
  'Button/Anatomy': () => <Button icon="cart">Order now</Button>,
  'Input/Default': () => <Input label="Email" type="email" placeholder="you@example.com" />,
  'Input/WithError': () => (
    <Input label="Email" type="email" defaultValue="jane@" error="Enter a valid email address" />
  ),
  'Input/Disabled': () => (
    <Input label="Delivery address" defaultValue="12 Market Street" disabled />
  ),
  'Input/Anatomy': () => (
    <Input label="Full name" defaultValue="Jane" error="Enter your full name" />
  ),
  'QuantityStepper/Default': (log) => <QuantityStepper value={2} onChange={log} />,
  'QuantityStepper/AtMinimum': (log) => <QuantityStepper value={1} onChange={log} />,
  'QuantityStepper/AtMaximum': (log) => <QuantityStepper value={10} onChange={log} />,
  'QuantityStepper/CustomRange': (log) => (
    <QuantityStepper value={0} min={0} max={3} aria-label="extra toppings" onChange={log} />
  ),
  'QuantityStepper/Anatomy': (log) => <QuantityStepper value={2} onChange={log} />,
  'Badge/Neutral': () => <Badge text="vegan" />,
  'Badge/Positive': () => <Badge text="new" variant="positive" />,
  'Badge/Anatomy': () => <Badge text="vegan" />,
  'Accordion/Default': (log) => <Accordion items={faqItems} onValueChange={(v) => log(v)} />,
  'Accordion/OpenMultiple': () => (
    <Accordion items={faqItems} openMultiple defaultValue={['delivery-time', 'change-order']} />
  ),
  'Accordion/WithDisabledItem': () => (
    <Accordion
      items={faqItems.map((item) =>
        item.value === 'change-order' ? { ...item, disabled: true } : item
      )}
    />
  ),
  'Accordion/Anatomy': () => <Accordion items={faqItems} defaultValue={['delivery-time']} />,
  'Review/VeryGood': () => <Review rating={4.5} />,
  'Review/Excellent': () => <Review rating={5} />,
  'Review/Adequate': () => <Review rating={3.2} />,
  'Review/VeryPoor': () => <Review rating={1.5} />,
  'Review/NoReviews': () => <Review />,
  'Review/CustomColor': () => <Review rating={4.5} color="var(--ds-color-text-primary)" />,
  'Review/Anatomy': () => <Review rating={4.5} />,
  'TopBanner/Default': () => <TopBanner title="Burger Palace" />,
  'TopBanner/WithPhoto': () => <TopBanner title="Burger Palace" photoUrl={photoDataUri} />,
  'TopBanner/DeeperLevel': () => <TopBanner title="Burger Palace" level={2} />,
  'TopBanner/WithoutTitle': () => <TopBanner photoUrl={photoDataUri} />,
  'TopBanner/Anatomy': () => <TopBanner title="Burger Palace" photoUrl={photoDataUri} />,
}

function App() {
  const [entries, setEntries] = useState<string[]>([])
  const route = routes[location.pathname.slice(1)]
  if (!route) return <p>Not found</p>
  return (
    <main data-testid="page">
      {route((entry) => setEntries((all) => [...all, JSON.stringify(entry)]))}
      <output data-testid="log">{entries.join(' ')}</output>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
