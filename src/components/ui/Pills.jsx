import { motion } from 'framer-motion'

/* ═══════ DARK PILL ═══════ */
export function DarkPill({ active, children, onClick, icon }) {
  return (
    <motion.button whileTap={{ scale: 0.95 }} onClick={onClick}
      style={{
        padding: '8px 18px', borderRadius: 'var(--radius-pill)',
        fontSize: 12, fontWeight: 700, border: active ? '1px solid var(--text)' : '1px solid var(--border)', cursor: 'pointer',
        display: 'inline-flex', alignItems: 'center', gap: 6,
        background: active ? 'var(--text)' : 'transparent',
        color: active ? '#fff' : 'var(--text-2)',
        textTransform: 'uppercase', letterSpacing: 0.5
      }}>
      {icon && <span style={{ fontSize: 14 }}>{icon}</span>}
      {children}
    </motion.button>
  )
}

/* ═══════ Y/M TOGGLE ═══════ */
export function YMToggle({ active, onChange }) {
  return (
    <div style={{ display: 'flex', background: 'transparent', border: '1px solid var(--border)', borderRadius: 'var(--radius-pill)', padding: 2, gap: 0 }}>
      {['Y', 'M'].map(v => (
        <button key={v} onClick={() => onChange(v)}
          style={{
            width: 32, height: 32, borderRadius: '50%', border: 'none', fontSize: 12, fontWeight: 700,
            background: active === v ? 'var(--text)' : 'transparent',
            color: active === v ? '#fff' : 'var(--text-2)', cursor: 'pointer',
          }}>{v}</button>
      ))}
    </div>
  )
}

/* ═══════ BADGE ═══════ */
export function Badge({ color = 'var(--orange)', children, style }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      fontSize: 9, fontWeight: 800, padding: '4px 8px', borderRadius: 2,
      background: 'transparent', color: color, border: `1px solid ${color}`,
      textTransform: 'uppercase', letterSpacing: 0.5,
      ...style,
    }}>{children}</span>
  )
}

/* ═══════ PILL GROUP ═══════ */
export function PillGroup({ tabs, active, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 6, marginBottom: 14, overflowX: 'auto', paddingBottom: 2 }} className="hide-scroll">
      {tabs.map(t => (
        <motion.button key={t} whileTap={{ scale: 0.95 }} onClick={() => onChange(t)}
          style={{
            padding: '8px 18px', borderRadius: 'var(--radius-pill)', fontSize: 12, fontWeight: 600,
            border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
            background: active === t ? 'var(--dark)' : 'var(--white-card)',
            color: active === t ? '#fff' : 'var(--text-2)',
            boxShadow: active === t ? 'none' : 'var(--shadow)',
          }}>
          {t}
        </motion.button>
      ))}
    </div>
  )
}

/* ═══════ URGENCY PILL ═══════ */
export function UrgencyPill({ days, label }) {
  const isUrgent = days <= 3, isWarning = days <= 7 && days > 3
  const color = isUrgent ? 'var(--red)' : isWarning ? 'var(--orange)' : 'var(--text-2)'
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 3,
      fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 100,
      background: `${color}15`, color, border: `1px solid ${color}30`,
    }}>
      {isUrgent ? '🔴' : isWarning ? '🟡' : '⏳'} {label || `${days}d left`}
    </span>
  )
}
