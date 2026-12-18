/**
 * Decorative card artwork chosen by a project's `preview` key.
 * These are illustrative shapes, not screenshots of the actual apps.
 */
const bars = [
  [4, 70], [14, 46], [24, 30], [30, 52], [40, 26], [52, 34], [60, 20],
]

function Trace() {
  return (
    <svg viewBox="0 0 320 160" className="h-full w-full" role="img" aria-label="Trace timeline illustration">
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={40 + i * 60} y1="14" x2={40 + i * 60} y2="146" stroke="#243047" strokeDasharray="3 5" />
      ))}
      {bars.map(([x, w], i) => (
        <rect key={i} x={40 + x * 3.4} y={20 + i * 17.5} width={w * 3} height="9" rx="4.5"
          className="transition-all duration-500 group-hover:opacity-100"
          fill={i === 0 ? '#6EA6FF' : '#3E72D6'} opacity={i === 0 ? 1 : 0.55 + (i % 3) * 0.1} />
      ))}
    </svg>
  )
}

function Map() {
  const dots = []
  for (let r = 0; r < 8; r++) for (let c = 0; c < 16; c++) dots.push([22 + c * 18.5, 16 + r * 18])
  return (
    <svg viewBox="0 0 320 160" className="h-full w-full" role="img" aria-label="Map and detection illustration">
      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" fill="#243047" />)}
      {[[92, 56, 34], [200, 92, 28], [246, 40, 24]].map(([x, y, s], i) => (
        <g key={i}>
          <rect x={x} y={y} width={s} height={s} rx="3" fill="none" stroke="#6EA6FF" strokeWidth="1.5" />
          <circle cx={x + s / 2} cy={y + s / 2} r="3" fill="#6EA6FF" />
        </g>
      ))}
      <path d="M50 124 C 110 96, 150 130, 210 100 S 280 70, 300 60" fill="none" stroke="#3E72D6" strokeWidth="1.5" strokeDasharray="4 5" />
    </svg>
  )
}

function Default() {
  return (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1="0" y1={i * 32} x2="320" y2={i * 32} stroke="#243047" />)}
      <rect x="110" y="50" width="100" height="60" rx="10" fill="none" stroke="#6EA6FF" strokeWidth="1.5" />
    </svg>
  )
}

export default function PreviewArt({ variant }) {
  const Art = variant === 'trace' ? Trace : variant === 'map' ? Map : Default
  return (
    <div className="h-44 overflow-hidden border-b border-line bg-gradient-to-br from-charcoal to-ink p-4">
      <Art />
    </div>
  )
}
