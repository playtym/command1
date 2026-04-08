import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { SectionLabel, ListRow } from '../../components/UI'
import { notifications, notifGroups } from '../../data/notifications'

/* ─── Notification Panel ─── */
export default function NotificationPanel({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            style={{
              position: 'fixed', inset: 0, zIndex: 200,
              background: 'rgba(0,0,0,0.4)',
              backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)',
            }}
          />
          {/* Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            style={{
              position: 'fixed',
              bottom: 0, left: '50%', transform: 'translateX(-50%)',
              width: '100%', maxWidth: 430,
              height: '85vh',
              zIndex: 201,
              background: '#F5F5F4',
              borderRadius: '24px 24px 0 0',
              display: 'flex', flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Handle + Header */}
            <div style={{ padding: '12px 20px 0', flexShrink: 0 }}>
              <div style={{ width: 36, height: 4, background: '#CBD5E1', borderRadius: 2, margin: '0 auto 16px' }} />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <div>
                  <h2 style={{ fontSize: 28, fontWeight: 900, letterSpacing: -1.2, color: '#0F172A', lineHeight: 1.1 }}>
                    Notifications<span style={{ color: '#6366F1' }}>.</span>
                  </h2>
                  <p style={{ fontSize: 13, color: '#64748B', fontWeight: 500, marginTop: 4 }}>
                    {notifications.length} updates
                  </p>
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  style={{
                    width: 40, height: 40, borderRadius: 12,
                    background: '#fff', border: '1px solid rgba(0,0,0,0.06)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  <X size={18} color="#0F172A" strokeWidth={2.5} />
                </motion.button>
              </div>
            </div>

            {/* Scrollable notification list */}
            <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '0 20px 100px', WebkitOverflowScrolling: 'touch' }}>
              {notifGroups.map((group, gi) => {
                const items = notifications.filter(n => n.group === group.key)
                if (!items.length) return null
                return (
                  <div key={group.key} style={{ marginBottom: 24 }}>
                    <SectionLabel color={group.color}>{group.label}</SectionLabel>
                    <div style={{ background: '#fff', borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.04)' }}>
                      {items.map((n, i) => (
                        <div key={n.id} style={{ position: 'relative' }}>
                          <ListRow
                            icon={n.icon}
                            iconColor={n.iconColor}
                            title={n.title}
                            subtitle={n.subtitle}
                            rightLabel={n.rightLabel}
                            rightColor={n.rightColor}
                            last={i === items.length - 1}
                          />
                          {/* Time ago label - anchored bottom-right of the row */}
                          <span style={{
                            position: 'absolute', bottom: 10, right: 16,
                            fontSize: 10, fontWeight: 500, color: '#64748B',
                          }}>
                            {n.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
