import data from '../data/portfolioData.js'
import Section from './Section.jsx'
import Icon from './Icon.jsx'

export default function Achievements() {
  const { achievements } = data
  return (
    <Section id="achievements" title={achievements.title} description={achievements.description}>
      <div className="grid gap-5 md:grid-cols-3">
        {achievements.items.map((a) => (
          <div key={a.title} className="card p-6">
            <span className="text-accent"><Icon name={a.icon} size={24} /></span>
            <h3 className="mt-5 text-base font-semibold text-fg">{a.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mute">{a.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
