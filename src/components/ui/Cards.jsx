import { motion } from 'framer-motion'

/* ═══════ GREY CARD ═══════ */
export function Card({ children, style, onClick }) {
  return (
    <motion.div whileTap={onClick ? { scale: 0.99 } : undefined} onClick={onClick}
      style={{
        background: 'var(--surface-elevated)', borderRadius: '24px',
        padding: 24, color: 'var(--text-on-dark)',
        border: '1px solid rgba(15, 23, 42, 0.05)', boxShadow: 'var(--shadow-card)',
        ...style,
      }}>
      {children}
    </motion.div>
  )
}

/* ═══════ ORANGE CARD ═══════ */
export function OrangeCard({ children, style }) {
  return (
    <div style={{ background: 'var(--orange)', borderRadius: 'var(--radius)', padding: 24, color: '#fff', border: '1px solid rgba(0,0,0,0.1)', ...style }}>
      {children}
    </div>
  )
}

/* ═══════ BLUE CARD ═══════ */
export function BlueCard({ children, style }) {
  return (
    <div style={{ background: 'var(--blue)', borderRadius: 'var(--radius)', padding: 24, color: '#fff', border: '1px solid rgba(0,0,0,0.1)', ...style }}>
      {children}
    </div>
  )
}

/* ═══════ WHITE CARD ═══════ */
export function WhiteCard({ children, style, onClick }) {
  return (
    <motion.div whileTap={onClick ? { scale: 0.99 } : undefined} onClick={onClick}
      style={{
        background: 'var(--surface-elevated)', borderRadius: '24px',
        padding: 24, border: '1px solid rgba(15, 23, 42, 0.05)', boxShadow: 'var(--shadow-card)', ...style,
      }}>
      {children}
    </motion.div>
  )
}
