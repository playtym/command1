/* ═══════ SCROLLROW — horizontal scroll with snap ═══════ */
export function ScrollRow({ children, gap = 10, pad = 18, style: extraStyle }) {
  return (
    <div className="hide-scroll" style={{
      display: 'flex', gap, overflowX: 'auto', padding: `0 ${pad}px`,
      margin: `0 -${pad}px`, scrollSnapType: 'x mandatory',
      ...extraStyle,
    }}>
      {children}
    </div>
  )
}
