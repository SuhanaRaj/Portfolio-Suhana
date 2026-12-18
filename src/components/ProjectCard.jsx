import { useState } from 'react'
import PreviewArt from './PreviewArt.jsx'
import LinkButton from './LinkButton.jsx'
import Icon from './Icon.jsx'

export default function ProjectCard({ project }) {
  const [open, setOpen] = useState(false)
  const panelId = `details-${project.title.replace(/\s+/g, '-').toLowerCase()}`

  return (
    <article className="group card flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
      <PreviewArt variant={project.preview} />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-semibold text-fg">{project.title}</h3>
          <span className="shrink-0 text-sm text-mute">{project.period}</span>
        </div>
        {project.badge && (
          <p className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-md bg-accent/10 px-2.5 py-1 text-[13px] text-accent">
            <Icon name="Trophy" size={14} /> {project.badge}
          </p>
        )}
        <p className="mt-4 text-[15px] leading-relaxed text-mute">{project.summary}</p>

        {project.highlights?.length > 0 && (
          <>
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls={panelId}
              className="mt-4 w-fit text-sm text-accent hover:underline"
            >
              {open ? 'Hide details' : 'Show details'}
            </button>
            {open && (
              <ul id={panelId} className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-mute">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-mute" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {project.links.map((l) => <LinkButton key={l.label} {...l} />)}
        </div>
      </div>
    </article>
  )
}
