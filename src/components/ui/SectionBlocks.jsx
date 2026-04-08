/* ═══════ SECTION KICKER ═══════ */
export function SectionKicker({ children, color = 'var(--text-3)', dot = false, style }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        fontSize: 11,
        fontWeight: 800,
        color,
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        ...style,
      }}
    >
      {dot && <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />}
      <span>{children}</span>
    </div>
  )
}

/* ═══════ METRIC TILE ═══════ */
export function MetricTile({
  label,
  value,
  bg = '#FFFFFF',
  border = '1px solid rgba(0,0,0,0.06)',
  valueColor = '#0F172A',
  labelColor = '#64748B',
  center = true,
  style,
}) {
  return (
    <div
      style={{
        background: bg,
        border,
        borderRadius: 16,
        padding: '14px 12px',
        textAlign: center ? 'center' : 'left',
        ...style,
      }}
    >
      <div
        style={{
          fontSize: 9,
          fontWeight: 800,
          color: labelColor,
          textTransform: 'uppercase',
          letterSpacing: 0.8,
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 20, fontWeight: 900, color: valueColor, fontFamily: 'var(--mono)', letterSpacing: -1 }}>
        {value}
      </div>
    </div>
  )
}
