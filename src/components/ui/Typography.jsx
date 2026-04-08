/* ═══════ ● DOT LABEL (Boxy Square) ═══════ */
export function Dot({ color = 'var(--text)', children, light, pulse, style }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 7,
      fontSize: 13, fontWeight: 600,
      color: light ? 'var(--text-on-dark-2)' : 'var(--text)',
      ...style,
    }}>
      <span className={pulse ? 'pulse-dot' : ''} style={{ width: 6, height: 6, borderRadius: 0, background: color, flexShrink: 0 }} />
      {children}
    </span>
  )
}

/* ═══════ SECTION HEADER ═══════ */
export function SH({ title, sub, action, onAction }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', margin: '32px 0 16px', borderBottom: '1px solid rgba(15, 23, 42, 0.04)', paddingBottom: 10 }}>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', color: '#0F172A' }}>{title}</h2>
        {sub && <p style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 4, fontWeight: 500 }}>{sub}</p>}
      </div>
      {action && <span onClick={onAction} style={{ fontSize: 13, fontWeight: 600, color: 'var(--blue)', cursor: 'pointer' }}>{action}</span>}
    </div>
  )
}

/* ═══════ BIG NUMBER (mono) ═══════ */
export function Num({ children, style }) {
  return <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, letterSpacing: -1, ...style }}>{children}</span>
}
