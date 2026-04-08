import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'

export function FlowShell({
  title,
  subtitle,
  icon: Icon,
  onBack,
  steps,
  step = 0,
  showHeader = true,
  showSteps = true,
  topSlot,
  children,
  contentPadding = '14px 18px 108px',
  background = 'var(--bg)',
}) {
  return (
    <div style={{ maxWidth: 430, margin: '0 auto', minHeight: '100vh', background, backgroundImage: 'radial-gradient(circle at top right, rgba(148,163,184,0.12), transparent 40%)' }}>
      {showHeader && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 18px', background: 'rgba(255,255,255,0.92)', borderBottom: '1px solid var(--surface-border)', backdropFilter: 'blur(8px)' }}>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              border: '1px solid var(--surface-border)',
              background: 'var(--card)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}
          >
            <ArrowLeft size={18} strokeWidth={2.5} color="var(--text)" />
          </motion.button>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)', letterSpacing: -0.3 }}>{title}</div>
            {subtitle && <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>{subtitle}</div>}
          </div>
          {Icon && <Icon size={18} color="var(--text-2)" />}
        </div>
      )}

      {topSlot}

      {showSteps && Array.isArray(steps) && steps.length > 0 && (
        <div style={{ display: 'flex', gap: 5, padding: '10px 18px' }}>
          {steps.map((label, i) => (
            <div key={label || i} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ height: 3, borderRadius: 2, background: i <= step ? '#0F172A' : 'var(--border)', marginBottom: 5, transition: 'background 0.3s' }} />
              <span style={{ fontSize: 10, fontWeight: i <= step ? 700 : 600, color: i <= step ? 'var(--text)' : 'var(--text-3)', letterSpacing: 0.3 }}>{label}</span>
            </div>
          ))}
        </div>
      )}

      <div style={{ padding: contentPadding }}>{children}</div>
    </div>
  )
}
