/* ═══════ STORY CIRCLE — Boxy Instagram-style ring with emoji ═══════ */
export default function StoryCircle({ emoji, title, subtitle, gradient, image, onClick, seen = false, size = 70 }) {
  return (
    <div onClick={onClick} style={{ cursor: 'pointer', textAlign: 'center', flex: 'none' }}>
      <div style={{
        width: size, height: size, borderRadius: 0, padding: 2,
        background: seen
          ? '#E5E5E5'
          : (gradient || '#000'),
      }}>
        <div style={{
          width: '100%', height: '100%', borderRadius: 0, background: 'var(--card)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.44,
          border: '3px solid var(--card)',
          position: 'relative', overflow: 'hidden'
        }}>
          {image ? (
            <>
              <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center',
                filter: 'grayscale(0.3)'
              }} />
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }} />
              <span style={{ position: 'relative', zIndex: 2, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>{emoji}</span>
            </>
          ) : (
            emoji
          )}
        </div>
      </div>
      <span style={{ 
        fontSize: 10, fontWeight: 700, marginTop: 6, display: 'block', 
        color: 'var(--text)', lineHeight: 1.2, textTransform: 'uppercase', letterSpacing: 0.5 
      }}>
        {title}
      </span>
      {subtitle && (
        <span style={{ fontSize: 9, color: 'var(--text-2)', display: 'block', marginTop: 2, fontFamily: 'var(--mono)' }}>
          {subtitle}
        </span>
      )}
    </div>
  )
}
