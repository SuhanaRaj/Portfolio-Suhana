import data from '../data/portfolioData.js'
import Section from './Section.jsx'

export default function Education() {
  const { education } = data
  return (
    <Section id="education" title={education.title} description={education.description} tone="alt">
      <div className="space-y-5">
        {education.items.map((e) => (
          <div key={e.degree + e.school} className="card grid gap-3 p-6 sm:p-7 md:grid-cols-[1fr_auto] md:gap-10">
            <div>
              <h3 className="text-lg font-semibold text-fg">{e.degree}</h3>
              <p className="mt-1 text-[15px] text-accent">{e.school}</p>
              <p className="mt-1 text-sm text-mute">{e.location}</p>
            </div>
            <div className="md:text-right">
              <p className="text-sm text-mute">{e.period}</p>
              <p className="mt-1 text-[15px] font-medium text-fg">{e.score}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
