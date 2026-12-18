import data from '../data/portfolioData.js'
import Section from './Section.jsx'
import Timeline from './Timeline.jsx'

export default function Experience() {
  const { experience } = data
  return (
    <Section id="experience" title={experience.title} description={experience.description}>
      <Timeline items={experience.items} />
    </Section>
  )
}
