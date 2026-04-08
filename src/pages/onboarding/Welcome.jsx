import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { stagger, SectionKicker } from '../../components/UI'
import { ease, fade } from './animations'

export default function Welcome({ onNext }) {
  const features = [
    { label: 'AI Advisor', desc: 'Personalized recommendations' },
    { label: 'Portfolio', desc: 'Every asset in one view' },
    { label: 'Tax Optimizer', desc: 'Save up to ₹1.5L/year' },
    { label: 'Smart Nudges', desc: 'Timely financial moves' },
  ]

  return (
    <motion.div {...fade} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      <div style={{ padding: '76px 24px 24px', textAlign: 'center' }}>
        <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 20, delay: 0.1 }}
          style={{
            width: 54,
            height: 54,
            borderRadius: 16,
            border: '1.2px solid #0F172A',
            margin: '0 auto 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 900,
            fontSize: 24,
          }}>
          ⌘
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ease }}
          style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1.5, lineHeight: 1.05, margin: '0 0 10px', color: '#0F172A' }}>
          Your money,<br />one command
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, ease }}
          style={{ fontSize: 14, lineHeight: 1.6, maxWidth: 300, margin: '0 auto', fontWeight: 500, color: '#52525B' }}>
          AI-powered advisor that sees portfolio, spending, taxes, and goals in one place.
        </motion.p>
      </div>

      <div style={{ padding: '12px 20px 0', flex: 1 }}>
        <SectionKicker color="#71717A" style={{ marginBottom: 14, justifyContent: 'center' }}>WHAT YOU GET</SectionKicker>
        <motion.div variants={stagger.container} initial="hidden" animate="show"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {features.map((f, i) => (
            <motion.div key={i} variants={stagger.item}
              style={{
                padding: '14px 12px',
                borderRadius: 20,
                border: '1px solid #A1A1AA',
                background: i % 2 === 0 ? '#F8F8F8' : '#FFFFFF',
              }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A', marginBottom: 2 }}>{f.label}</div>
              <div style={{ fontSize: 11, fontWeight: 500, color: '#52525B', lineHeight: 1.4 }}>{f.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div style={{ padding: '20px 20px 44px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 14 }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: i === 0 ? '#0F172A' : '#D4D4D8' }} />
          ))}
        </div>
        <motion.button initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
          whileTap={{ scale: 0.97 }} onClick={onNext}
          style={{ width: '100%', padding: '16px 0', borderRadius: 999, background: '#09090B', color: '#fff',
            fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            boxShadow: '0 4px 14px -3px rgba(15,23,42,0.35)' }}>
          Next <ArrowRight size={16} strokeWidth={2.5} />
        </motion.button>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
          style={{ textAlign: 'center', fontSize: 11, marginTop: 14, color: 'var(--text-3)', fontWeight: 500 }}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </motion.p>
      </div>
    </motion.div>
  )
}
