import data from '../data/portfolioData.js'
import Section from './Section.jsx'
import Timeline from './Timeline.jsx'

export default function Leadership() {
  const { leadership } = data
  return (
    <Section id="leadership" title={leadership.title} description={leadership.description} tone="alt">
      <Timeline items={leadership.items} />
    </Section>
  )
}
