import { motion } from 'framer-motion'

/* ═══════ BENTO GRID ═══════ */
export function Bento({ cols = 2, gap = 16, children, style }) {
  return <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap, ...style }}>{children}</div>
}

/* ═══════ PRIMARY BUTTON ═══════ */
export function Btn({ children, color = 'var(--orange)', style, onClick, full }) {
  return (
    <motion.button whileTap={{ scale: 0.95 }} onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        background: color, color: '#fff', border: 'none',
        borderRadius: 999, padding: '14px 28px', fontSize: 15, fontWeight: 600, cursor: 'pointer',
        width: full ? '100%' : 'auto', transition: 'all 0.2s', ...style,
      }}>{children}</motion.button>
  )
}

/* ═══════ SECTION LABEL ═══════ */
export function SectionLabel({ children, right, color = '#F97316' }) {
  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      marginBottom: 8, 
      marginTop: 18,
      paddingLeft: 4,
      borderBottom: '1px solid rgba(15,23,42,0.06)',
      paddingBottom: 8
    }}>
      <h3 style={{ fontSize: 16, fontWeight: 800, color: '#0F172A', letterSpacing: -0.3, display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 6, height: 16, borderRadius: 3, background: color }} />
        {children}
      </h3>
      {right && <span style={{ fontSize: 12, fontWeight: 700, color: '#64748B', background: '#F1F5F9', borderRadius: 999, padding: '4px 10px' }}>{right}</span>}
    </div>
  )
}

/* ═══════ LIST ROW ═══════ */
export function ListRow({ icon: Icon, iconColor, title, subtitle, rightLabel, rightColor, last, onClick, children }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        padding: '14px 16px',
        borderBottom: last ? 'none' : '1px solid rgba(0,0,0,0.06)',
        cursor: onClick ? 'pointer' : 'default',
        background: 'rgba(255,255,255,0.9)',
      }}
    >
      {Icon && (
        <div style={{ width: 38, height: 38, borderRadius: 11, background: `${iconColor}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 14, marginTop: 2 }}>
          <Icon size={20} color={iconColor} strokeWidth={2.5} />
        </div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A', marginBottom: subtitle ? 4 : 0, lineHeight: 1.35 }}>
          {title}
        </div>
        {subtitle && (
          <div style={{ fontSize: 12, color: '#64748B', lineHeight: 1.4, maxWidth: '95%' }}>
            {subtitle}
          </div>
        )}
      </div>
      {(rightLabel || children) && (
        <div style={{ display: 'flex', alignItems: 'center', marginLeft: 16 }}>
          {rightLabel && (
            <div style={{ fontSize: 15, fontWeight: 600, color: rightColor || '#1a1a1a' }}>
              {rightLabel}
            </div>
          )}
          {children}
        </div>
      )}
    </div>
  )
}
