import data from '../data/portfolioData.js'
import Section from './Section.jsx'
import Icon from './Icon.jsx'

export default function About() {
  const { about } = data
  return (
    <Section id="about" title={about.title} description={about.description}>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-5 text-[17px] leading-relaxed text-mute">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {about.focus.map((f) => (
            <li key={f.title} className="card p-5">
              <span className="text-accent"><Icon name={f.icon} size={22} /></span>
              <h3 className="mt-4 text-base font-semibold text-fg">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mute">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
