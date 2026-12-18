import { useState } from 'react'
import data from '../data/portfolioData.js'
import useActiveSection from '../hooks/useActiveSection.js'
import Icon from './Icon.jsx'

const ids = data.nav.map((n) => n.id)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-ink/80 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="font-display text-lg font-semibold text-fg">
          {data.meta.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 xl:flex">
          {data.nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`text-sm transition-colors hover:text-fg ${active === n.id ? 'text-accent' : 'text-mute'}`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={data.meta.resume} download className="btn-ghost hidden px-4 py-2 sm:inline-flex">
            <Icon name="Download" size={16} /> Resume
          </a>
          <button
            className="rounded-lg border border-line p-2 text-fg xl:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            <Icon name={open ? 'X' : 'Menu'} />
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-line/70 bg-ink xl:hidden">
          <div className="container-x grid grid-cols-2 gap-1 py-4 sm:grid-cols-3">
            {data.nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm ${active === n.id ? 'bg-raised text-accent' : 'text-mute hover:text-fg'}`}
              >
                {n.label}
              </a>
            ))}
            <a href={data.meta.resume} download className="rounded-lg px-3 py-2.5 text-sm text-mute hover:text-fg sm:hidden">
              Download resume
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
