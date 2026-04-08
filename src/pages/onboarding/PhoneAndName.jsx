import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2, Phone, Sparkles, Smartphone } from 'lucide-react'
import { SectionKicker } from '../../components/UI'
import { fade } from './animations'

export default function PhoneAndName({ data, setData, onNext }) {
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [verifying, setVerifying] = useState(false)
  const [verified, setVerified] = useState(false)
  const inputRefs = useRef([])

  const phoneValid = data.phone?.replace(/\D/g, '').length === 10

  const sendOtp = () => setOtpSent(true)

  const verifyOtp = async () => {
    setVerifying(true)
    await new Promise(r => setTimeout(r, 1200))
    setVerified(true)
    setVerifying(false)
  }

  const canProceed = verified && data.name?.trim()

  return (
    <motion.div {...fade} style={{ padding: '72px 20px 44px', minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      <SectionKicker style={{ marginBottom: 10, color: '#71717A' }}>STEP 1 OF 3</SectionKicker>
      <h2 style={{ fontSize: 28, fontWeight: 900, letterSpacing: -1.2, lineHeight: 1.1, marginBottom: 6, color: 'var(--text)' }}>
        Verify your phone<br />to continue
      </h2>
      <p style={{ color: 'var(--text-2)', fontSize: 14, marginBottom: 20, lineHeight: 1.5 }}>
        Account Aggregator uses your mobile number to auto-discover all linked financial accounts. No PAN needed.
      </p>

      {/* Phone card */}
      <div style={{ background: '#FFFFFF', borderRadius: 18, border: `1px solid ${verified ? '#84CC16' : '#A1A1AA'}`,
        padding: 20, marginBottom: 12, boxShadow: 'var(--shadow-card)', transition: 'border-color 0.3s' }}>
        <label style={{ fontSize: 10, fontWeight: 800, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 1.5, display: 'block', marginBottom: 10 }}>
          MOBILE NUMBER
        </label>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-2)', padding: '14px 0 14px 4px' }}>+91</span>
          <input value={data.phone || ''} onChange={e => setData({ ...data, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
            placeholder="98765 43210" inputMode="numeric" disabled={verified}
            style={{ flex: 1, padding: '14px 16px', borderRadius: 999, border: '1px solid #A1A1AA',
              fontSize: 16, fontWeight: 600, outline: 'none', background: verified ? '#F5F277' : '#FFFFFF', color: 'var(--text)',
              boxSizing: 'border-box', transition: 'border 0.2s, box-shadow 0.2s', fontFamily: 'var(--mono)', letterSpacing: 1 }}
            onFocus={e => { if (!verified) { e.target.style.borderColor = '#18181B'; e.target.style.boxShadow = '0 0 0 3px rgba(24,24,27,0.08)' }}}
            onBlur={e => { e.target.style.borderColor = '#A1A1AA'; e.target.style.boxShadow = 'none' }} />
          {verified && <CheckCircle2 size={20} color="#10B981" strokeWidth={2.5} />}
        </div>

        {/* OTP section */}
        {!verified && otpSent && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} transition={{ duration: 0.3 }}>
            <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-3)', marginBottom: 8, letterSpacing: 0.3 }}>
                OTP sent to +91 {data.phone?.slice(0, 5)}•••••
              </div>
              <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
                {[0, 1, 2, 3, 4, 5].map(i => (
                  <input key={i} maxLength={1} inputMode="numeric" value={otp[i] || ''}
                    ref={el => { inputRefs.current[i] = el }}
                    onChange={e => {
                      const v = e.target.value.replace(/\D/g, '')
                      if (!v && i > 0) { inputRefs.current[i - 1]?.focus(); return }
                      const newOtp = (otp || '').split(''); newOtp[i] = v; setOtp(newOtp.join(''))
                      if (v && i < 5) inputRefs.current[i + 1]?.focus()
                    }}
                    onKeyDown={e => { if (e.key === 'Backspace' && !otp[i] && i > 0) inputRefs.current[i - 1]?.focus() }}
                    style={{ width: 0, flex: 1, height: 46, borderRadius: 999,
                      border: otp[i] ? '2px solid #09090B' : '1px solid #A1A1AA',
                      textAlign: 'center', fontSize: 18, fontWeight: 700, fontFamily: 'var(--mono)', outline: 'none',
                      background: otp[i] ? '#F5F277' : '#FFFFFF', color: 'var(--text)',
                      transition: 'all 0.15s', boxShadow: otp[i] ? '0 0 0 3px rgba(24,24,27,0.08)' : 'none' }} />
                ))}
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <motion.button whileTap={{ scale: 0.95 }} onClick={() => setOtp('847295')}
                  style={{ flex: 1, padding: '10px 0', borderRadius: 999, border: '1px solid #A1A1AA',
                    background: '#FFFFFF', fontSize: 11, fontWeight: 700, cursor: 'pointer', color: 'var(--text)' }}>
                  Auto-fill (Demo)
                </motion.button>
                <motion.button whileTap={{ scale: 0.95 }} onClick={verifyOtp}
                  disabled={otp.length < 6 || verifying}
                  style={{ flex: 2, padding: '10px 0', borderRadius: 999, border: 'none',
                    background: otp.length >= 6 ? '#09090B' : '#D4D4D8',
                    color: otp.length >= 6 ? '#fff' : 'var(--text-3)',
                    fontSize: 12, fontWeight: 700, cursor: otp.length >= 6 ? 'pointer' : 'default',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                  {verifying ? (
                    <>
                      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                        style={{ width: 12, height: 12, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.2)', borderTopColor: '#fff' }} />
                      Verifying...
                    </>
                  ) : 'Verify'}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Send OTP button */}
        {!otpSent && !verified && (
          <motion.button whileTap={{ scale: 0.97 }} onClick={sendOtp} disabled={!phoneValid}
            style={{ marginTop: 12, width: '100%', padding: '12px 0', borderRadius: 999, border: 'none',
              background: phoneValid ? '#09090B' : '#D4D4D8', color: phoneValid ? '#fff' : 'var(--text-3)',
              fontSize: 13, fontWeight: 700, cursor: phoneValid ? 'pointer' : 'default',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, transition: 'all 0.3s' }}>
            <Phone size={14} /> Send OTP
          </motion.button>
        )}
      </div>

      {/* Name card — appears after phone verified */}
      <AnimatePresence>
        {verified && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div style={{ background: '#FFFFFF', borderRadius: 18, border: '1px solid #A1A1AA',
              padding: 20, marginBottom: 12, boxShadow: 'var(--shadow-card)' }}>
              <label style={{ fontSize: 10, fontWeight: 800, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 1.5, display: 'block', marginBottom: 10 }}>YOUR NAME</label>
              <input value={data.name || ''} onChange={e => setData({ ...data, name: e.target.value })} placeholder="e.g. Ankur"
                style={{ width: '100%', padding: '14px 16px', borderRadius: 999, border: '1px solid #A1A1AA',
                  fontSize: 16, fontWeight: 600, outline: 'none', background: '#FFFFFF', color: 'var(--text)',
                  boxSizing: 'border-box', transition: 'border 0.2s, box-shadow 0.2s', fontFamily: 'var(--font)' }}
                onFocus={e => { e.target.style.borderColor = '#18181B'; e.target.style.boxShadow = '0 0 0 3px rgba(24,24,27,0.08)' }}
                onBlur={e => { e.target.style.borderColor = '#A1A1AA'; e.target.style.boxShadow = 'none' }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AA handle preview */}
      {verified && data.name?.trim() && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: '#F5F277', borderRadius: 16, border: '1px solid #A1A1AA',
            padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: '#FFFFFF',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Smartphone size={16} color="#09090B" />
          </div>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#18181B', letterSpacing: 0.5, marginBottom: 2 }}>YOUR AA HANDLE</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#0F172A', fontFamily: 'var(--mono)' }}>
              {data.phone}@command-aa
            </div>
          </div>
        </motion.div>
      )}

      {/* How it works */}
      <div style={{ background: '#FFFFFF', borderRadius: 16, border: '1px solid #D4D4D8',
        padding: '14px 16px', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ width: 32, height: 32, borderRadius: 10, background: '#F5F277',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Sparkles size={16} color="#09090B" />
        </div>
        <span style={{ fontSize: 13, fontWeight: 500, color: '#27272A', lineHeight: 1.5 }}>
          Your phone number auto-discovers all linked banks, investments, insurance & tax accounts via RBI's Account Aggregator framework. Just like UPI.
        </span>
      </div>

      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: i === 1 ? '#0F172A' : '#D4D4D8' }} />
        ))}
      </div>
      <motion.button whileTap={{ scale: 0.97 }} onClick={onNext} disabled={!canProceed}
        style={{ width: '100%', padding: '16px 0', borderRadius: 999,
          background: canProceed ? '#09090B' : '#D4D4D8',
          color: canProceed ? '#fff' : 'var(--text-3)',
          fontSize: 15, fontWeight: 700, border: 'none', cursor: canProceed ? 'pointer' : 'default',
          transition: 'all 0.3s', boxShadow: canProceed ? '0 4px 14px -3px rgba(15,23,42,0.35)' : 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        Next <ArrowRight size={16} strokeWidth={2.5} />
      </motion.button>
    </motion.div>
  )
}
