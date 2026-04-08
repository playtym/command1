import { motion } from 'framer-motion'

/* ═══════ PAGE WRAPPER ═══════ */
export function Page({ children, bg = '#FFFFFF', paddingTop }) {
  return (
    <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      style={{
        padding: `${paddingTop || 20}px 16px 126px`,
        minHeight: '100%',
        background: bg,
        backgroundImage: 'radial-gradient(circle at top right, rgba(148,163,184,0.12), transparent 42%)',
        overflowX: 'hidden',
      }}>
      {children}
    </motion.div>
  )
}
