import { motion } from 'framer-motion'

/* ─── Horizontal Comparison Bars ─── */
export function StoryBars({ data, label }) {
  const maxVal = Math.max(...data.map(d => d.value))
  return (
    <div style={{ width: '100%', maxWidth: 300, margin: '0 auto' }}>
      {label && <div style={{ fontSize: 9, opacity: 0.5, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 700 }}>{label}</div>}
      {data.map((d, i) => (
        <div key={i} style={{ marginBottom: i < data.length - 1 ? 9 : 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 3 }}>
            <span style={{ fontSize: 11, fontWeight: d.highlight ? 700 : 500, opacity: d.highlight ? 1 : 0.6 }}>
              {d.label}
              {d.flag && <span style={{ fontSize: 8, padding: '1px 5px', background: 'rgba(255,255,255,0.2)', borderRadius: 4, marginLeft: 5, fontWeight: 700 }}>{d.flag}</span>}
            </span>
            <span style={{ fontSize: 12, fontWeight: 800, fontFamily: 'var(--mono)', letterSpacing: -0.5 }}>
              {d.prefix || ''}{typeof d.value === 'number' ? d.value.toLocaleString('en-IN') : d.value}{d.suffix || ''}
            </span>
          </div>
          <div style={{ height: 8, background: 'rgba(255,255,255,0.12)', borderRadius: 100, overflow: 'hidden' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(d.value / maxVal) * 100}%` }}
              transition={{ duration: 0.8, delay: 0.5 + i * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
              style={{ height: '100%', borderRadius: 100, background: d.highlight ? '#fff' : 'rgba(255,255,255,0.3)' }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

/* ─── Big Number Callout Row ─── */
export function StoryMetrics({ data }) {
  return (
    <div style={{ display: 'flex', gap: 6, justifyContent: 'center', maxWidth: 320, margin: '0 auto' }}>
      {data.map((d, i) => (
        <motion.div key={i}
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + i * 0.1 }}
          style={{
            flex: 1, padding: '10px 6px',
            background: d.highlight ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.08)',
            borderRadius: 12, textAlign: 'center',
            border: d.highlight ? '1px solid rgba(255,255,255,0.25)' : '1px solid rgba(255,255,255,0.06)',
          }}>
          <div style={{ fontSize: 8, opacity: 0.5, marginBottom: 3, textTransform: 'uppercase', letterSpacing: 0.3, fontWeight: 600 }}>{d.label}</div>
          <div style={{ fontSize: 16, fontWeight: 800, fontFamily: 'var(--mono)', letterSpacing: -0.5 }}>{d.value}</div>
          {d.sub && <div style={{ fontSize: 8, opacity: 0.45, marginTop: 2 }}>{d.sub}</div>}
        </motion.div>
      ))}
    </div>
  )
}

/* ─── Comparison Table (e.g., Current vs Recommended) ─── */
export function StoryTable({ headers, rows }) {
  return (
    <div style={{ width: '100%', maxWidth: 300, margin: '0 auto', background: 'rgba(255,255,255,0.08)', borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
      {headers && (
        <div style={{ display: 'flex', padding: '7px 12px', background: 'rgba(255,255,255,0.06)', fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, opacity: 0.6 }}>
          {headers.map((h, i) => <span key={i} style={{ flex: 1, textAlign: i > 0 ? 'center' : 'left' }}>{h}</span>)}
        </div>
      )}
      {rows.map((row, i) => (
        <motion.div key={i}
          initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + i * 0.06 }}
          style={{ display: 'flex', padding: '7px 12px', borderTop: i > 0 ? '1px solid rgba(255,255,255,0.06)' : 'none', fontSize: 11, alignItems: 'center' }}>
          <span style={{ flex: 1, fontWeight: 500, opacity: 0.75 }}>{row.label}</span>
          {row.values.map((v, j) => (
            <span key={j} style={{
              flex: 1, textAlign: 'center', fontWeight: 700, fontFamily: 'var(--mono)', fontSize: 11,
              color: row.highlight === j ? '#4ADE80' : 'inherit',
            }}>{v}</span>
          ))}
        </motion.div>
      ))}
    </div>
  )
}

/* ─── Progress Bar with Labels ─── */
export function StoryProgressBar({ percent, label, leftLabel, rightLabel, color, note }) {
  return (
    <div style={{ width: '100%', maxWidth: 300, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 12, fontWeight: 600 }}>
        <span style={{ opacity: 0.8 }}>{label}</span>
        <span style={{ fontFamily: 'var(--mono)', fontWeight: 800 }}>{percent}%</span>
      </div>
      <div style={{ height: 12, background: 'rgba(255,255,255,0.12)', borderRadius: 100, overflow: 'hidden', position: 'relative' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ height: '100%', borderRadius: 100, background: color || '#fff' }}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 10, fontFamily: 'var(--mono)', opacity: 0.6 }}>
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
      {note && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}
          style={{ textAlign: 'center', marginTop: 8, fontSize: 10, opacity: 0.55, fontStyle: 'italic', lineHeight: 1.4 }}>
          {note}
        </motion.div>
      )}
    </div>
  )
}

/* ─── Stacked Segment Bar with Target Comparison ─── */
export function StoryBreakdown({ data, label, showTarget }) {
  const total = data.reduce((s, d) => s + d.value, 0)
  const tTotal = showTarget ? data.reduce((s, d) => s + (d.target || d.value), 0) : total
  return (
    <div style={{ width: '100%', maxWidth: 300, margin: '0 auto' }}>
      {label && <div style={{ fontSize: 9, opacity: 0.5, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 700 }}>{label}</div>}
      <div style={{ fontSize: 8, opacity: 0.4, marginBottom: 3, fontWeight: 600 }}>CURRENT</div>
      <div style={{ display: 'flex', height: 12, borderRadius: 100, overflow: 'hidden', gap: 2 }}>
        {data.map((d, i) => (
          <motion.div key={i}
            initial={{ width: 0 }}
            animate={{ width: `${(d.value / total) * 100}%` }}
            transition={{ duration: 0.8, delay: 0.4 + i * 0.1 }}
            style={{ height: '100%', background: d.color || 'rgba(255,255,255,0.4)', borderRadius: 100 }}
          />
        ))}
      </div>
      {showTarget && (
        <>
          <div style={{ fontSize: 8, opacity: 0.4, marginTop: 8, marginBottom: 3, fontWeight: 600 }}>TARGET</div>
          <div style={{ display: 'flex', height: 8, borderRadius: 100, overflow: 'hidden', gap: 2, opacity: 0.4 }}>
            {data.map((d, i) => (
              <div key={i} style={{ width: `${((d.target || d.value) / tTotal) * 100}%`, height: '100%', background: d.color, borderRadius: 100 }} />
            ))}
          </div>
        </>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px 12px', marginTop: 10 }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 7, height: 7, borderRadius: 2, background: d.color || 'rgba(255,255,255,0.4)' }} />
            <span style={{ fontSize: 10, opacity: 0.75 }}>{d.label}</span>
            <span style={{ fontSize: 10, fontWeight: 700, fontFamily: 'var(--mono)' }}>{d.value}%</span>
            {d.target != null && d.target !== d.value && (
              <span style={{ fontSize: 9, opacity: 0.4 }}>→{d.target}%</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Visual Dispatcher ─── */
export function StoryVisual({ visual }) {
  if (!visual) return null
  const { type, ...props } = visual
  switch (type) {
    case 'bars': return <StoryBars {...props} />
    case 'metrics': return <StoryMetrics {...props} />
    case 'table': return <StoryTable {...props} />
    case 'progress': return <StoryProgressBar {...props} />
    case 'breakdown': return <StoryBreakdown {...props} />
    default: return null
  }
}
