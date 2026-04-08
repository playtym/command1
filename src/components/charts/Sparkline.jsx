import { motion } from 'framer-motion'

/* ═══════ SPARKLINE — animated mini trend chart ═══════ */
export function Sparkline({ data = [], width = 100, height = 28, color = 'var(--orange)', gradient = true, strokeW = 1.5, dotEnd = true }) {
  if (data.length < 2) return null
  const max = Math.max(...data), min = Math.min(...data), range = max - min || 1
  const pad = height * 0.12
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * width,
    y: pad + (1 - (v - min) / range) * (height - 2 * pad)
  }))
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
  const area = `${line} L${width},${height} L0,${height} Z`
  const id = `sp${Math.random().toString(36).slice(2, 7)}`
  const last = pts[pts.length - 1]
  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ display: 'block', width: '100%', maxWidth: width, height: 'auto' }}>
      {gradient && <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={color} stopOpacity={0.3} />
        <stop offset="100%" stopColor={color} stopOpacity={0.02} />
      </linearGradient></defs>}
      {gradient && <path d={area} fill={`url(#${id})`} />}
      <motion.path d={line} fill="none" stroke={color} strokeWidth={strokeW}
        strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }} />
      {dotEnd && <motion.circle cx={last.x} cy={last.y} r={2.5} fill={color}
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ delay: 1.3, type: 'spring', stiffness: 400 }} />}
    </svg>
  )
}
