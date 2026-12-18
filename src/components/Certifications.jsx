import data from '../data/portfolioData.js'
import Section from './Section.jsx'
import Icon from './Icon.jsx'

export default function Certifications() {
  const { certifications } = data
  return (
    <Section id="certifications" title={certifications.title} description={certifications.description}>
      <div className="grid gap-5 md:grid-cols-2">
        {certifications.items.map((c) => (
          <a
            key={c.title}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group card flex items-center gap-5 p-6 transition-colors hover:border-accent/50"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
              <Icon name={c.icon} size={22} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-base font-semibold text-fg">{c.title}</span>
              <span className="mt-1 block text-sm text-mute">{c.issuer}</span>
            </span>
            <span className="text-mute transition-colors group-hover:text-accent">
              <Icon name="ArrowUpRight" size={20} />
            </span>
          </a>
        ))}
      </div>
    </Section>
  )
}
