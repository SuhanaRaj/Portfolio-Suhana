import data from '../data/portfolioData.js'
import Section from './Section.jsx'
import Icon from './Icon.jsx'

export default function Skills() {
  const { skills } = data
  return (
    <Section id="skills" title={skills.title} description={skills.description} tone="alt">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.groups.map((g) => (
          <div key={g.title} className="card p-6">
            <div className="flex items-center gap-3">
              <span className="text-accent"><Icon name={g.icon} size={20} /></span>
              <h3 className="text-base font-semibold text-fg">{g.title}</h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.items.map((s) => <li key={s} className="chip">{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
