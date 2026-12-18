import data from '../data/portfolioData.js'
import Icon from './Icon.jsx'

export default function Hero() {
  const { hero, meta, socials } = data
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[32rem] w-[32rem] rounded-full bg-accent-deep/15 blur-3xl"
      />
      <div className="container-x relative grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div>
          <p className="text-base text-accent">{hero.role}</p>
          <h1 className="mt-4 text-5xl font-semibold leading-[1.05] text-fg sm:text-6xl lg:text-7xl">
            {meta.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">{hero.tagline}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">View projects</a>
            <a href={meta.resume} download className="btn-ghost">
              <Icon name="Download" size={16} /> Download resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="rounded-lg border border-line p-2.5 text-mute transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Icon name={s.icon} size={20} />
              </a>
            ))}
          </div>
        </div>

        <aside className="card p-6 sm:p-8" aria-label="Quick facts">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-xl bg-gradient-to-br from-accent-deep to-accent font-display text-2xl font-semibold text-ink">
              {hero.initials}
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-fg">{meta.name}</p>
              <p className="text-sm text-mute">{hero.role}</p>
            </div>
          </div>
          <dl className="mt-7 divide-y divide-line/70 border-t border-line/70">
            {hero.facts.map((f) => (
              <div key={f.label} className="flex items-start gap-3.5 py-4">
                <span className="mt-0.5 text-accent"><Icon name={f.icon} size={18} /></span>
                <div>
                  <dt className="text-sm text-mute">{f.label}</dt>
                  <dd className="mt-0.5 text-[15px] text-fg">{f.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}
