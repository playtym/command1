import { motion } from 'framer-motion'

/* ═══════ GAUGE ARC — dramatic half-circle gauge ═══════ */
export function GaugeArc({ value = 0, max = 100, size = 140, stroke = 10, color = 'var(--orange)', track = 'rgba(0,0,0,0.06)', children }) {
  const r = (size - stroke) / 2
  const halfCirc = Math.PI * r
  const off = halfCirc - (value / max) * halfCirc
  const d = `M ${stroke / 2},${size / 2} A ${r},${r} 0 0,1 ${size - stroke / 2},${size / 2}`
  return (
    <div style={{ position: 'relative', width: size, height: size / 2 + 20, flexShrink: 0 }}>
      <svg width={size} height={size / 2 + 6} style={{ overflow: 'visible' }}>
        {/* Tick marks */}
        {[0, 0.25, 0.5, 0.75, 1].map(t => {
          const angle = Math.PI * (1 - t)
          const x1 = size / 2 + (r + 6) * Math.cos(angle)
          const y1 = size / 2 - (r + 6) * Math.sin(angle)
          const x2 = size / 2 + (r + 10) * Math.cos(angle)
          const y2 = size / 2 - (r + 10) * Math.sin(angle)
          return <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(0,0,0,0.1)" strokeWidth={1.5} strokeLinecap="round" />
        })}
        <path d={d} fill="none" stroke={track} strokeWidth={stroke} strokeLinecap="round" />
        <motion.path d={d} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={halfCirc}
          initial={{ strokeDashoffset: halfCirc }}
          animate={{ strokeDashoffset: off }}
          transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }} />
      </svg>
      {children && (
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, textAlign: 'center' }}>
          {children}
        </div>
      )}
    </div>
  )
}
