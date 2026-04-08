import { motion } from 'framer-motion'

/* ═══════ RADAR / SPIDER CHART ═══════ */
export function RadarChart({ axes = [], size = 160, color = 'var(--orange)', trackColor = 'rgba(0,0,0,0.06)' }) {
  const cx = size / 2, cy = size / 2, maxR = size / 2 - 26
  const n = axes.length, step = (2 * Math.PI) / n
  const pt = (i, r) => ({ x: cx + r * Math.cos(i * step - Math.PI / 2), y: cy + r * Math.sin(i * step - Math.PI / 2) })
  const rings = [0.25, 0.5, 0.75, 1]
  const dataPts = axes.map((a, i) => pt(i, (a.value / 100) * maxR))
  const dataPoly = dataPts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
  return (
    <svg width={size} height={size} style={{ display: 'block', margin: '0 auto' }}>
      {/* Grid rings */}
      {rings.map(r => (
        <polygon key={r}
          points={Array.from({ length: n }, (_, i) => { const p = pt(i, maxR * r); return `${p.x.toFixed(1)},${p.y.toFixed(1)}` }).join(' ')}
          fill="none" stroke={trackColor} strokeWidth={0.8} />
      ))}
      {/* Axis lines */}
      {axes.map((_, i) => {
        const p = pt(i, maxR)
        return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={trackColor} strokeWidth={0.5} />
      })}
      {/* Data polygon — animated */}
      <motion.polygon points={dataPoly}
        fill={`${color}22`} stroke={color} strokeWidth={2} strokeLinejoin="round"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }} />
      {/* Data dots */}
      {dataPts.map((p, i) => (
        <motion.circle key={i} cx={p.x} cy={p.y} r={3.5} fill={color} stroke="var(--card)" strokeWidth={2}
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 0.8 + i * 0.08, type: 'spring', stiffness: 300 }} />
      ))}
      {/* Labels */}
      {axes.map((a, i) => {
        const p = pt(i, maxR + 18)
        return (
          <text key={i} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle"
            fill="var(--text-on-dark-2)" fontSize={9} fontWeight={600} fontFamily="var(--font)">
            {a.label}
          </text>
        )
      })}
    </svg>
  )
}
