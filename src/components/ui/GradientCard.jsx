/* ═══════ GRADIENT CARD — animated gradient + floating orb ═══════ */
export function GradientCard({ children, from = 'var(--orange)', to = '#E88A3A', angle = 135, style }) {
  return (
    <div style={{
      background: `linear-gradient(${angle}deg, ${from}, ${to})`,
      borderRadius: 'var(--radius)', padding: 20, color: '#fff',
      position: 'relative', overflow: 'hidden', ...style,
    }}>
      <div className="float" style={{
        position: 'absolute', top: -30, right: -30, width: 100, height: 100,
        borderRadius: '50%', background: 'rgba(255,255,255,0.06)', pointerEvents: 'none',
      }} />
      <div className="float" style={{
        position: 'absolute', bottom: -20, left: -20, width: 70, height: 70,
        borderRadius: '50%', background: 'rgba(255,255,255,0.04)', pointerEvents: 'none',
        animationDelay: '2s',
      }} />
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </div>
  )
}
