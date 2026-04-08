import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Search, ChartPie, ShieldCheck, Brain, ReceiptIndianRupee, Target, Check } from 'lucide-react'
import { MetricTile, SectionKicker } from '../../components/UI'
import { ease, fade } from './animations'

export default function AIAnalysis({ data, discovered, onFinish }) {
  const [step, setStep] = useState(0)
  const [finalizing, setFinalizing] = useState(true)
  const bankCount = discovered.filter(a => a.cat === 'banks').length
  const investCount = discovered.filter(a => ['stocks', 'mf'].includes(a.cat)).length

  const steps = [
    { Icon: Search, label: 'Scanning bank transactions', detail: `${bankCount} account${bankCount !== 1 ? 's' : ''} — 14,200+ transactions analyzed` },
    { Icon: ChartPie, label: 'Mapping investment holdings', detail: `${investCount} source${investCount !== 1 ? 's' : ''} — stocks, ETFs, mutual funds` },
    { Icon: ShieldCheck, label: 'Pulling insurance and pension data', detail: 'Active policies and NPS mapped' },
    { Icon: Brain, label: 'Inferring risk profile', detail: 'Moderate-aggressive — 65% equity allocation detected' },
    { Icon: ReceiptIndianRupee, label: 'Detecting tax-saving gaps', detail: '₹33,600 in unclaimed 80C deductions found' },
    { Icon: Target, label: 'Building your AI model', detail: 'Personalized to your spending and investment behavior' },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(prev => {
        if (prev >= steps.length - 1) { clearInterval(timer); return prev }
        return prev + 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const done = step >= steps.length - 1
  useEffect(() => {
    if (!done) return
    const t = setTimeout(() => setFinalizing(false), 900)
    return () => clearTimeout(t)
  }, [done])
  const canContinue = done && !finalizing

  const metrics = [
    { label: 'Net Worth', value: '₹1.25Cr', bg: '#ECFDF5', border: '#A7F3D0', color: '#065F46' },
    { label: 'Risk Profile', value: 'Moderate', bg: '#FFF7ED', border: '#FED7AA', color: '#9A3412' },
    { label: 'Monthly SIP', value: '₹35K', bg: '#EFF6FF', border: '#BFDBFE', color: '#1E40AF' },
    { label: 'Tax Gap', value: '₹33.6K', bg: '#FEF2F2', border: '#FECACA', color: '#991B1B' },
    { label: 'Goals Found', value: '4', bg: '#F5F3FF', border: '#DDD6FE', color: '#5B21B6' },
    { label: 'Action Items', value: '6', bg: '#FFF7ED', border: '#FED7AA', color: '#C2410C' },
  ]

  return (
    <motion.div {...fade} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      <div style={{ padding: '72px 24px 20px', textAlign: 'center' }}>
        <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
          style={{
            width: 52,
            height: 52,
            margin: '0 auto 12px',
            borderRadius: 14,
            border: '1px solid #A1A1AA',
            background: '#F5F277',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Brain size={24} color="#0F172A" strokeWidth={2.2} />
        </motion.div>
        <h2 style={{ fontSize: 30, fontWeight: 900, letterSpacing: -1.2, lineHeight: 1.1, marginBottom: 6, color: '#0F172A' }}>
          {done ? `Welcome, ${data.name?.split(' ')[0] || 'there'}!` : 'Analyzing your finances'}
        </h2>
        {done && <p style={{ fontSize: 14, color: '#52525B', fontWeight: 500 }}>{finalizing ? 'Finalizing your personalized dashboard...' : 'Your AI advisor is ready'}</p>}
      </div>

      {/* Scanning steps */}
      <div style={{ padding: '18px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ background: '#FFFFFF', borderRadius: 18, border: '1px solid #D4D4D8',
          padding: 14, boxShadow: 'var(--shadow-card)' }}>
          <SectionKicker style={{ marginBottom: 12, paddingLeft: 2, fontSize: 10, color: '#71717A' }}>ANALYSIS</SectionKicker>
          {steps.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: i <= step ? 1 : 0.2, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.35, ease }}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 4px',
                borderBottom: i < steps.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
              <span style={{ width: 24, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                {i < step
                  ? <Check size={16} strokeWidth={2.8} color="#0F172A" />
                  : <s.Icon size={16} strokeWidth={2.2} color={i <= step ? '#18181B' : '#71717A'} />}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{s.label}</div>
                {i <= step && <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 500 }}>{s.detail}</div>}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Metric cards */}
        {done && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ease }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {metrics.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.06, type: 'spring', stiffness: 400, damping: 25 }}
              >
                <MetricTile
                  label={m.label}
                  value={m.value}
                  bg={i % 2 === 0 ? '#F5F277' : '#FFFFFF'}
                  border={i % 2 === 0 ? '1px solid #A1A1AA' : '1px solid #D4D4D8'}
                  labelColor="#3F3F46"
                  valueColor="#0F172A"
                />
              </motion.div>
            ))}
          </motion.div>
        )}

        {done && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, ease }}
            style={{
              borderRadius: 16,
              border: '1px solid #D4D4D8',
              background: '#FFFFFF',
              padding: '12px 14px',
            }}
          >
            <div style={{ fontSize: 10, fontWeight: 800, color: '#52525B', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
              Ready to launch
            </div>
            <div style={{ fontSize: 12, color: '#27272A', lineHeight: 1.5, fontWeight: 500 }}>
              {finalizing ? 'Preparing your first action cards and alerts...' : 'Your dashboard has been prepared with actions, insights, and next steps.'}
            </div>
          </motion.div>
        )}
      </div>

      {/* CTA */}
      <div style={{ padding: '0 20px 44px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: i === 2 ? '#0F172A' : '#D4D4D8' }} />
          ))}
        </div>
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: done ? 1 : 0 }} whileTap={{ scale: 0.97 }}
          onClick={onFinish} disabled={!canContinue}
          style={{ width: '100%', padding: '16px 0', borderRadius: 999, background: canContinue ? '#09090B' : '#D4D4D8', color: canContinue ? '#fff' : '#52525B',
            fontSize: 15, fontWeight: 700, border: 'none', cursor: canContinue ? 'pointer' : 'default',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            boxShadow: canContinue ? '0 4px 14px -3px rgba(15,23,42,0.35)' : 'none' }}>
          {canContinue ? 'Launch My Dashboard' : 'Preparing Dashboard'} <ArrowRight size={16} strokeWidth={2.5} />
        </motion.button>
      </div>
    </motion.div>
  )
}
