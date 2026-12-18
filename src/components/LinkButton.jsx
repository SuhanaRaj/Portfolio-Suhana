import Icon from './Icon.jsx'

/** Small outbound link used on cards. */
export default function LinkButton({ label, href, icon }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3.5 py-2 text-sm text-fg transition-colors hover:border-accent/60 hover:text-accent"
    >
      {icon && <Icon name={icon} size={16} />}
      {label}
    </a>
  )
}
