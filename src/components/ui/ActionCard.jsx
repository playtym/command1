import { motion } from 'framer-motion'

/* ═══════ ACTION CARD — consistent neutral shell with accent rail ═══════ */
export function ActionCard({ iconColor = '#64748B', title, subtitle, impact, rightLabel, rightColor, onClick, visual }) {
  const [pref, ...rest] = title.includes(':') ? title.split(':') : ['', title]
  const finalTitle = rest.length > 0 ? rest.join(':').trim() : title
  const accent = rightColor || iconColor

  return (
    <motion.div
      whileTap={onClick ? { scale: 0.98 } : undefined}
      onClick={onClick}
      style={{
        flex: '0 0 260px',
        width: 260,
        borderRadius: 20,
        margin: '6px 0 12px', // Tighter margins to save vertical space
        overflow: 'hidden',
        border: '1px solid rgba(15,23,42,0.06)',
        boxShadow: '0 8px 20px -8px rgba(15,23,42,0.08)',
        background: '#FFFFFF',
        cursor: onClick ? 'pointer' : 'default',
        display: 'flex',
        flexDirection: 'column',
        scrollSnapAlign: 'center',
        position: 'relative',
      }}
    >
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, height: 5,
        background: `linear-gradient(90deg, ${accent}, ${accent}99)`
      }} />

      <div style={{
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        gap: 8
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, justifyContent: 'flex-start' }}>
          <div style={{
            fontSize: 16,
            fontWeight: 800,
            color: '#0F172A',
            letterSpacing: -0.3,
            lineHeight: 1.3,
            fontFamily: 'var(--font-display)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {finalTitle}
          </div>

          {visual && (
            <div style={{ marginTop: 8, marginBottom: 8, display: 'flex', justifyContent: 'center', width: '100%' }}>
              {visual}
            </div>
          )}

          {subtitle && !visual && (
            <div style={{
              fontSize: 13,
              color: '#64748B',
              fontWeight: 500,
              lineHeight: 1.4,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}>
              {subtitle}
            </div>
          )}
          
        </div>
        
        {/* Explicit Action CTA - Uses impact string directly to save space */}
        <div style={{ 
          marginTop: 'auto',
          paddingTop: 12,
          borderTop: '1px solid rgba(15,23,42,0.06)',
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          gap: 12
        }}>
          <span style={{
            fontSize: 13,
            fontWeight: 800,
            color: accent,
            letterSpacing: -0.2,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>
            {impact || 'Tap to explore'}
          </span>
          <div style={{
            width: 24,
            height: 24,
            borderRadius: '50%',
            background: accent,
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M3.33334 8H12.6667M12.6667 8L8.00001 3.33333M12.6667 8L8.00001 12.6667" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
