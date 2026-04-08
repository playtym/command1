import { motion } from 'framer-motion'

/* ═══════ SEGMENT BAR — horizontal stacked bar ═══════ */
export function SegmentBar({ segments = [], height = 10, rounded = true, gap = 2 }) {
  const total = segments.reduce((s, seg) => s + seg.value, 0)
  return (
    <div style={{ display: 'flex', height, borderRadius: rounded ? 100 : 0, overflow: 'hidden', width: '100%', gap }}>
      {segments.map((seg, i) => (
        <motion.div key={i}
          initial={{ width: 0 }} animate={{ width: `${(seg.value / total) * 100}%` }}
          transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ height: '100%', background: seg.color, borderRadius: rounded ? 100 : 0, minWidth: seg.value > 0 ? 4 : 0 }}
        />
      ))}
    </div>
  )
}
