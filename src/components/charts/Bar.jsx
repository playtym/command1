import { motion } from 'framer-motion'

/* ═══════ BAR ═══════ */
export function Bar({ value = 0, max = 100, color = 'var(--orange)', h = 5, track, delay = 0 }) {
  const pct = Math.min((value / max) * 100, 100)
  return (
    <div style={{ background: track || 'rgba(0,0,0,0.08)', borderRadius: 100, height: h, width: '100%', overflow: 'hidden' }}>
      <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }}
        transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ height: '100%', background: color, borderRadius: 100 }} />
    </div>
  )
}

export function BarLight(props) {
  return <Bar {...props} track="rgba(0,0,0,0.07)" />
}
