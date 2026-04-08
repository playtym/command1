/* ═══════ DONUT CHART ═══════ */
export function Donut({ segments = [], size = 100, stroke = 12, track = 'rgba(0,0,0,0.08)', children }) {
  const r = (size - stroke) / 2, circ = 2 * Math.PI * r
  let acc = 0
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={track} fill="none" strokeWidth={stroke} />
        {segments.map((s, i) => {
          const d = (s.value / 100) * circ, o = -(acc / 100) * circ
          acc += s.value
          return <circle key={i} cx={size / 2} cy={size / 2} r={r} stroke={s.color} fill="none"
            strokeWidth={stroke} strokeDasharray={`${d} ${circ - d}`} strokeDashoffset={o} strokeLinecap="round" />
        })}
      </svg>
      {children && <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>{children}</div>}
    </div>
  )
}
