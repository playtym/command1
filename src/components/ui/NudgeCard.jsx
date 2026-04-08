import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from './Cards'
import { Num } from './Typography'

/* ═══════ NUDGE CARD ═══════ */
export function NudgeCard({ emoji, icon: Icon, iconColor = 'var(--orange)', title, subtitle, detail, tag, tagColor = 'var(--orange)', action, save, savePeriod, saveSub, borderColor = 'var(--orange)', urgencyDays, impact10yr }) {
  const [expanded, setExpanded] = useState(false)
  
  return (
    <Card onClick={() => setExpanded(!expanded)} 
      style={{ 
        borderLeft: `3px solid ${borderColor}`, marginBottom: 10, padding: '16px 14px',
        cursor: 'pointer', transition: 'background 0.2s'
      }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        {emoji ? <span style={{ fontSize: 22, flexShrink: 0, marginTop: 2 }}>{emoji}</span>
          : Icon ? <Icon size={22} color={iconColor} style={{ flexShrink: 0, marginTop: 2 }} /> : null}
        
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Minimal Header Row */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
            <div>
               <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  {tag && <span style={{ fontSize: 9, fontWeight: 700, color: tagColor, textTransform: 'uppercase' }}>{tag}</span>}
                  {urgencyDays != null && urgencyDays <= 7 && (
                    <span style={{ fontSize: 9, fontWeight: 700, color: urgencyDays <= 3 ? 'var(--red)' : 'var(--orange)' }}>
                      • {urgencyDays}d left
                    </span>
                  )}
               </div>
               <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', lineHeight: 1.3, display: 'block' }}>{title}</span>
               
               {/* Monetary Impact Preview (Collapsed) */}
               {!expanded && save && (
                 <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: borderColor, letterSpacing: -0.5 }}>{save}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-3)' }}>potential gain</span>
                 </div>
               )}
            </div>
            
            <motion.div animate={{ rotate: expanded ? 180 : 0 }} style={{ color: 'var(--text-3)', marginTop: 2 }}>
               <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
               </svg>
            </motion.div>
          </div>

          {/* Expanded Content */}
          <AnimatePresence>
            {expanded && (
              <motion.div 
                initial={{ height: 0, opacity: 0, marginTop: 0 }} 
                animate={{ height: 'auto', opacity: 1, marginTop: 12 }} 
                exit={{ height: 0, opacity: 0, marginTop: 0 }}
                style={{ overflow: 'hidden' }}
              >
                {subtitle && <p style={{ fontSize: 13, color: 'var(--text-on-dark-2)', lineHeight: 1.5, marginBottom: 14 }}>{subtitle}</p>}
                
                {save && (
                  <div style={{
                    background: 'var(--card-2)', borderRadius: 12, padding: '14px', 
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10
                  }}>
                    <div>
                      <span style={{ fontSize: 10, color: 'var(--text-on-dark-3)', display: 'block', marginBottom: 2 }}>Potential Gain</span>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
                        <Num style={{ fontSize: 24, color: borderColor, letterSpacing: -1 }}>{save}</Num>
                        {savePeriod && <span style={{ fontSize: 12, color: 'var(--text-on-dark-3)' }}>{savePeriod}</span>}
                      </div>
                    </div>
                    {action && (
                      <motion.button whileTap={{ scale: 0.95 }} onClick={(e) => { e.stopPropagation() }}
                        style={{ 
                          background: borderColor, color: '#fff', border: 'none', borderRadius: 10, 
                          padding: '10px 18px', fontSize: 12, fontWeight: 700, cursor: 'pointer' 
                        }}>
                        {action}
                      </motion.button>
                    )}
                  </div>
                )}

                {impact10yr && (
                  <div style={{ padding: '10px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, fontSize: 11, color: 'var(--text-2)', lineHeight: 1.4, marginBottom: 8 }}>
                    📈 <strong>Long term:</strong> {impact10yr}
                  </div>
                )}
                
                {detail && (
                  <p style={{ fontSize: 11, color: 'var(--text-3)', lineHeight: 1.5, marginTop: 8, borderTop: '1px solid var(--border)', paddingTop: 8 }}>
                    {detail}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Card>
  )
}
