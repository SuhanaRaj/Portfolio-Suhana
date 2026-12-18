import LinkButton from './LinkButton.jsx'

/** Vertical timeline reused by Experience and Leadership. */
export default function Timeline({ items }) {
  return (
    <ol className="relative space-y-10 border-l border-line pl-8 sm:pl-10">
      {items.map((it) => (
        <li key={`${it.role}-${it.org}`} className="relative">
          <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-ink sm:-left-[45px]" />
          <div className="card p-6 sm:p-7">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <div>
                <h3 className="text-lg font-semibold text-fg">{it.role}</h3>
                <p className="mt-1 text-[15px] text-accent">{it.org}</p>
              </div>
              <p className="text-sm text-mute sm:pt-1.5">{it.period}</p>
            </div>
            <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-mute">
              {it.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-mute" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            {(it.tags?.length > 0 || it.links?.length > 0) && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <ul className="flex flex-wrap gap-2">
                  {it.tags?.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {it.links?.map((l) => <LinkButton key={l.label} {...l} />)}
                </div>
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
