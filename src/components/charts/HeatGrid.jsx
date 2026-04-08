import { motion } from 'framer-motion'

/* ═══════ HEATGRID — calendar-style spending heatmap ═══════ */
export function HeatGrid({ data = [], color = 'var(--orange)', cols = 7, cellSize = 14, gap = 3 }) {
  const vals = data.filter(d => !d.empty && d.value > 0).map(d => d.value)
  const max = vals.length ? Math.max(...vals) : 1
  return (
    <div style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`, gap }}>
      {data.map((d, i) => {
        const t = (d.empty || !d.value) ? 0 : d.value / max
        return (
          <motion.div key={i}
            initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.012, type: 'spring', stiffness: 300, damping: 22 }}
            title={d.label ? `${d.label}: ₹${d.value?.toLocaleString()}` : ''}
            style={{
              width: cellSize, height: cellSize, borderRadius: 3,
              background: (d.empty || !d.value) ? 'var(--card-2)' : color,
              opacity: (d.empty || !d.value) ? 0.12 : (0.2 + t * 0.8),
            }} />
        )
      })}
    </div>
  )
}
