import { motion } from 'framer-motion'

/* ═══════ RING CHART ═══════ */
export function Ring({ percent, value, size = 56, stroke = 4, color = 'var(--orange)', track = 'rgba(0,0,0,0.08)', children }) {
  const pct = percent ?? value ?? 0
  const r = (size - stroke) / 2, circ = 2 * Math.PI * r, off = circ - (pct / 100) * circ
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={track} fill="none" strokeWidth={stroke} />
        <motion.circle cx={size / 2} cy={size / 2} r={r} stroke={color} fill="none" strokeWidth={stroke}
          strokeDasharray={circ} initial={{ strokeDashoffset: circ }} animate={{ strokeDashoffset: off }}
          transition={{ duration: 1, ease: 'easeOut' }} strokeLinecap="round" />
      </svg>
      {children && <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>{children}</div>}
    </div>
  )
}
