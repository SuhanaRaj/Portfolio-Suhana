import data from '../data/portfolioData.js'
import Section from './Section.jsx'
import Icon from './Icon.jsx'

export default function Contact() {
  const { contact, contactSection, socials, meta } = data
  const rows = [
    { icon: 'Mail', label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: 'Phone', label: 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}` },
    { icon: 'MapPin', label: 'Location', value: contact.location },
  ]
  return (
    <Section id="contact" title={contactSection.title} tone="alt">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="text-2xl font-semibold text-fg sm:text-3xl">{contactSection.heading}</h3>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-mute">{contactSection.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${contact.email}`} className="btn-primary">
              <Icon name="Mail" size={16} /> Send an email
            </a>
            <a href={meta.resume} download className="btn-ghost">
              <Icon name="Download" size={16} /> Resume
            </a>
          </div>
        </div>

        <div className="card divide-y divide-line/70">
          {rows.map((r) => {
            const body = (
              <>
                <span className="text-accent"><Icon name={r.icon} size={20} /></span>
                <span className="min-w-0">
                  <span className="block text-sm text-mute">{r.label}</span>
                  <span className="block break-words text-[15px] text-fg">{r.value}</span>
                </span>
              </>
            )
            return r.href
              ? <a key={r.label} href={r.href} className="flex items-center gap-4 p-5 transition-colors hover:bg-raised">{body}</a>
              : <div key={r.label} className="flex items-center gap-4 p-5">{body}</div>
          })}
          <div className="flex items-center gap-2 p-5">
            {socials.filter((s) => s.href.startsWith('http')).map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-3.5 py-2 text-sm text-fg transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Icon name={s.icon} size={16} /> {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
