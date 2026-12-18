import Reveal from './Reveal.jsx'

/** Shared wrapper: consistent vertical rhythm, heading block and alternating background. */
export default function Section({ id, title, description, tone = 'base', children }) {
  return (
    <section id={id} className={`border-t border-line/70 ${tone === 'alt' ? 'bg-charcoal/60' : ''}`}>
      <div className="container-x py-20 md:py-28">
        <Reveal>
          <header className="mb-12 max-w-2xl">
            <h2 className="text-3xl font-semibold text-fg sm:text-4xl">{title}</h2>
            {description && <p className="mt-3 text-base text-mute">{description}</p>}
          </header>
          {children}
        </Reveal>
      </div>
    </section>
  )
}
