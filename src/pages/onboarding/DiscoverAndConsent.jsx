import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Shield, CheckCircle2, Lock, Search, Building2, LineChart, ShieldCheck, Check } from 'lucide-react'
import { SectionKicker } from '../../components/UI'
import { fade } from './animations'

export default function DiscoverAndConsent({ data, discovered, onDone }) {
  const [scanning, setScanning] = useState(true)
  const [scanStep, setScanStep] = useState(0)
  const [agreed, setAgreed] = useState(false)
  const [selected, setSelected] = useState([])

  const scanSteps = [
    { label: 'Querying 130+ FIPs via Sahamati network...', Icon: Search },
    { label: 'Discovering bank accounts...', Icon: Building2 },
    { label: 'Finding investment and demat accounts...', Icon: LineChart },
    { label: 'Checking insurance and pension...', Icon: ShieldCheck },
    { label: 'Accounts found!', Icon: CheckCircle2 },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setScanStep(prev => {
        if (prev >= scanSteps.length - 1) {
          clearInterval(timer)
          setTimeout(() => {
            setScanning(false)
            setSelected(discovered.map(a => a.id))
          }, 600)
          return prev
        }
        return prev + 1
      })
    }, 700)
    return () => clearInterval(timer)
  }, [])

  const toggleAccount = (id) => setSelected(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id])

  const canProceed = !scanning && agreed && selected.length > 0
  const chipLabel = (ac) => `${ac.fip} ${ac.type}`.replace(/\s+/g, ' ').trim().slice(0, 28)

  return (
    <motion.div {...fade} style={{ padding: '72px 20px 44px', minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      <SectionKicker style={{ marginBottom: 10, color: '#71717A' }}>STEP 2 OF 3</SectionKicker>
      <h2 style={{ fontSize: 26, fontWeight: 900, letterSpacing: -1.2, lineHeight: 1.1, marginBottom: 4, color: 'var(--text)' }}>
        {scanning ? 'Discovering accounts' : 'Now, pick your accounts'}
      </h2>
      <p style={{ color: 'var(--text-2)', fontSize: 13, marginBottom: 14, lineHeight: 1.5, fontWeight: 500 }}>
        {scanning
          ? `Searching across 130+ financial institutions for +91 ${data.phone}...`
          : 'Select multiple accounts to continue with secure Account Aggregator linking.'}
      </p>

      {/* Trust badge */}
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 12px', borderRadius: 10,
        background: '#FFFFFF', border: '1px solid #D4D4D8', marginBottom: 14, alignSelf: 'flex-start' }}>
        <Shield size={13} color="#18181B" />
        <span style={{ fontSize: 10, fontWeight: 700, color: '#27272A', letterSpacing: 0.3 }}>
          RBI Account Aggregator  •  Read-only  •  256-bit encrypted
        </span>
      </div>

      {/* Scanning animation */}
      {scanning && (
        <div style={{ background: '#FFFFFF', borderRadius: 18, border: '1px solid #D4D4D8',
          padding: 14, boxShadow: 'var(--shadow-card)', marginBottom: 14 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
            padding: '0 2px',
          }}>
            <span style={{ fontSize: 10, fontWeight: 800, color: '#52525B', letterSpacing: 1, textTransform: 'uppercase' }}>
              Discovery in progress
            </span>
            <span style={{
              fontSize: 10,
              fontWeight: 700,
              color: '#18181B',
              border: '1px solid #A1A1AA',
              borderRadius: 999,
              padding: '3px 8px',
              background: '#F5F277',
            }}>
              live
            </span>
          </div>

          {scanSteps.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: i <= scanStep ? 1 : 0.15, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '9px 10px',
                borderRadius: 999,
                border: '1px solid #D4D4D8',
                background: i <= scanStep ? '#F5F277' : '#FAFAFA',
                marginTop: i > 0 ? 6 : 0,
              }}>
              <span style={{ width: 22, textAlign: 'center', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                {i < scanStep
                  ? <Check size={15} strokeWidth={2.8} color="#18181B" />
                  : <s.Icon size={15} strokeWidth={2.2} color={i <= scanStep ? '#18181B' : '#71717A'} />}
              </span>
              <span style={{ fontSize: 12, fontWeight: i <= scanStep ? 600 : 500,
                color: i <= scanStep ? '#18181B' : '#71717A' }}>{s.label}</span>
              {i === scanStep && i < scanSteps.length - 1 && (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                  style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid #D4D4D8',
                    borderTopColor: '#0F172A', marginLeft: 'auto' }} />
              )}
            </motion.div>
          ))}

          <div style={{ marginTop: 12, height: 6, background: '#E4E4E7', borderRadius: 999, overflow: 'hidden' }}>
            <motion.div
              animate={{ width: `${((scanStep + 1) / scanSteps.length) * 100}%` }}
              transition={{ duration: 0.35 }}
              style={{ height: '100%', background: '#0F172A', borderRadius: 999 }}
            />
          </div>
        </div>
      )}

      {/* Discovered accounts */}
      {!scanning && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 12 }}>
          <div style={{
            borderRadius: 18,
            background: '#FFFFFF',
            border: '1px solid #D4D4D8',
            boxShadow: '0 10px 24px -20px rgba(15,23,42,0.4)',
            padding: '16px 12px 12px',
          }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#334155', marginBottom: 10, paddingLeft: 2 }}>
              Tap to select one or more accounts
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {discovered.map((ac) => {
                const sel = selected.includes(ac.id)
                return (
                  <motion.button
                    key={ac.id}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => toggleAccount(ac.id)}
                    style={{
                      borderRadius: 999,
                      border: sel ? '1px solid #71717A' : '1px solid #A1A1AA',
                      background: sel ? '#F5F277' : '#FFFFFF',
                      color: '#0F172A',
                      padding: '8px 12px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      cursor: 'pointer',
                      fontSize: 13,
                      fontWeight: sel ? 700 : 500,
                      lineHeight: 1,
                      maxWidth: '100%',
                    }}
                  >
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {chipLabel(ac)}
                    </span>
                    <span style={{ fontSize: 16, lineHeight: 1, opacity: 0.85 }}>{sel ? '×' : '+'}</span>
                  </motion.button>
                )
              })}
            </div>

            <div style={{ marginTop: 12, fontSize: 11, color: '#64748B', fontWeight: 500 }}>
              {selected.length} of {discovered.length} selected
            </div>
          </div>

          {/* Permissions */}
          <div style={{ display: 'flex', gap: 6 }}>
            {[
              { label: 'ACCESS', val: 'Read Only', bg: '#FAFAFA', border: '#D4D4D8', color: '#27272A' },
              { label: 'DURATION', val: '12 Months', bg: '#FAFAFA', border: '#D4D4D8', color: '#27272A' },
              { label: 'REFRESH', val: 'Daily', bg: '#FAFAFA', border: '#D4D4D8', color: '#27272A' },
            ].map((p, i) => (
              <div key={i} style={{ flex: 1, padding: '10px 8px', borderRadius: 12, background: p.bg,
                border: `1px solid ${p.border}`, textAlign: 'center' }}>
                <div style={{ fontSize: 8, fontWeight: 800, color: p.color, letterSpacing: 1, marginBottom: 3, textTransform: 'uppercase' }}>{p.label}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: p.color }}>{p.val}</div>
              </div>
            ))}
          </div>

          {/* Security + consent */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 12px', borderRadius: 10,
            background: '#FFFFFF', border: '1px solid #D4D4D8' }}>
            <Lock size={13} color="#18181B" />
            <span style={{ fontSize: 10, fontWeight: 600, color: '#27272A', lineHeight: 1.4 }}>
              End-to-end encrypted  •  Cannot initiate payments  •  Revoke anytime
            </span>
          </div>

          <motion.button whileTap={{ scale: 0.98 }} onClick={() => setAgreed(!agreed)}
            style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 14,
              border: agreed ? '1.5px solid #0F172A' : '1px solid #D4D4D8',
              background: agreed ? '#F5F277' : '#FFFFFF', cursor: 'pointer', width: '100%',
              boxShadow: 'var(--shadow-card)' }}>
            {agreed
              ? <CheckCircle2 size={18} color="#0F172A" strokeWidth={2.5} />
              : <div style={{ width: 18, height: 18, borderRadius: 6, border: '1.5px solid var(--border-strong)', flexShrink: 0 }} />}
            <span style={{ fontSize: 12, fontWeight: 600, textAlign: 'left', color: 'var(--text)', lineHeight: 1.4 }}>
              I consent to share data from {selected.length} account{selected.length !== 1 ? 's' : ''} for portfolio analysis & advisory
            </span>
          </motion.button>
        </motion.div>
      )}

      {!scanning && (
        <>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: i === 2 ? '#0F172A' : '#D4D4D8' }} />
            ))}
          </div>
          <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} whileTap={{ scale: 0.97 }}
          onClick={onDone} disabled={!canProceed}
          style={{ width: '100%', padding: '15px 0', borderRadius: 999,
            background: canProceed ? '#09090B' : '#D4D4D8',
            color: canProceed ? '#fff' : 'var(--text-3)',
            fontSize: 15, fontWeight: 700, border: 'none', cursor: canProceed ? 'pointer' : 'default',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            boxShadow: canProceed ? '0 4px 14px -3px rgba(15,23,42,0.35)' : 'none', transition: 'all 0.3s' }}>
          <Shield size={15} /> Next ({selected.length} selected)
          </motion.button>
        </>
      )}
    </motion.div>
  )
}
