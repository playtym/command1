import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, TrendingUp, CheckCircle2, CreditCard, ArrowRight } from 'lucide-react'
import { stagger } from '../components/UI'

const ease = [0.25, 0.1, 0.25, 1]
const fade = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.45, ease } }

/* ═══ Step 0: Score Check ═══ */
function ScoreCheck({ onDone }) {
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => { setChecking(false); onDone() }, 3500)
    return () => clearTimeout(t)
  }, [])

  return (
    <motion.div {...fade} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', gap: 24 }}>
      <motion.div animate={{ rotate: checking ? [0, 360] : 0 }} transition={{ repeat: checking ? Infinity : 0, duration: 2, ease: 'linear' }}
        style={{ width: 72, height: 72, borderRadius: '50%', border: `3px solid ${checking ? 'var(--border)' : '#10B981'}`,
          borderTopColor: checking ? '#0F172A' : '#10B981',
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {!checking && <CheckCircle2 size={32} color="#10B981" />}
      </motion.div>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ fontSize: 20, fontWeight: 900, marginBottom: 6, letterSpacing: -0.8, color: 'var(--text)' }}>
          {checking ? 'Checking your score...' : 'Score fetched!'}
        </h3>
        <p style={{ color: 'var(--text-3)', fontSize: 13, fontWeight: 500 }}>
          {checking ? 'Connecting to CIBIL, Experian & CRIF' : 'All 3 bureaus checked'}
        </p>
      </div>
      {checking && (
        <motion.div variants={stagger.container} initial="hidden" animate="show"
          style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%', maxWidth: 260 }}>
          {['CIBIL TransUnion', 'Experian', 'CRIF Highmark'].map((b, i) => (
            <motion.div key={i} variants={stagger.item}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 12,
                background: 'var(--card)', border: '1px solid var(--border)' }}>
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid var(--border)', borderTopColor: '#0F172A' }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>{b}</span>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  )
}

/* ═══ Step 1: Score Dashboard ═══ */
function ScoreDashboard({ onImprove, onAsk }) {
  const score = 742
  const maxScore = 900
  const pct = score / maxScore

  return (
    <motion.div {...fade}>
      {/* Score card */}
      <div style={{ padding: '24px 20px', borderRadius: 16, background: '#0F172A', color: '#fff', marginBottom: 18, textAlign: 'center' }}>
        <div style={{ position: 'relative', width: 150, height: 150, margin: '0 auto 14px' }}>
          <svg viewBox="0 0 160 160" style={{ transform: 'rotate(-135deg)' }}>
            <circle cx="80" cy="80" r="65" stroke="rgba(255,255,255,0.06)" strokeWidth="14" fill="none" strokeDasharray={`${0.75 * 2 * Math.PI * 65} ${2 * Math.PI * 65}`} />
            <motion.circle cx="80" cy="80" r="65" stroke={score >= 750 ? '#10B981' : score >= 650 ? '#F59E0B' : '#EF4444'} strokeWidth="14" fill="none" strokeLinecap="round"
              initial={{ strokeDasharray: `0 ${2 * Math.PI * 65}` }}
              animate={{ strokeDasharray: `${pct * 0.75 * 2 * Math.PI * 65} ${2 * Math.PI * 65}` }}
              transition={{ duration: 2, ease: 'easeOut' }} />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              style={{ fontSize: 44, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -1.5 }}>{score}</motion.span>
            <span style={{ fontSize: 11, opacity: 0.3, fontWeight: 600 }}>out of {maxScore}</span>
          </div>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 8, background: 'rgba(16,185,129,0.12)' }}>
          <TrendingUp size={13} color="#10B981" />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#10B981' }}>Good — +23 pts in 3 months</span>
        </div>
      </div>

      {/* Bureau breakdown */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 18 }}>
        {[
          { bureau: 'CIBIL', score: 742, change: '+12' },
          { bureau: 'Experian', score: 748, change: '+18' },
          { bureau: 'CRIF', score: 738, change: '+8' },
        ].map((b, i) => (
          <div key={i} style={{ flex: 1, padding: '12px', borderRadius: 14, background: 'var(--card)', border: '1px solid var(--border)', textAlign: 'center' }}>
            <div style={{ fontSize: 9, fontWeight: 800, color: 'var(--text-3)', marginBottom: 3, letterSpacing: 0.5, textTransform: 'uppercase' }}>{b.bureau}</div>
            <div style={{ fontSize: 20, fontWeight: 900, fontFamily: 'var(--mono)', color: 'var(--text)', letterSpacing: -0.5 }}>{b.score}</div>
            <div style={{ fontSize: 10, color: '#10B981', fontWeight: 700 }}>{b.change}</div>
          </div>
        ))}
      </div>

      {/* Factors */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10, paddingLeft: 2 }}>
        <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>SCORE FACTORS</span>
      </div>
      <motion.div variants={stagger.container} initial="hidden" animate="show"
        style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 18 }}>
        {[
          { label: 'Payment History', pct: 95, impact: 'High', color: '#10B981', desc: 'All EMIs & cards paid on time' },
          { label: 'Credit Utilization', pct: 32, impact: 'Medium', color: '#F59E0B', desc: '32% used — aim for <30%' },
          { label: 'Credit Age', pct: 70, impact: 'High', color: '#0F172A', desc: 'Oldest account: 6.2 years' },
          { label: 'Credit Mix', pct: 60, impact: 'Medium', color: '#8B5CF6', desc: '3 types: cards, personal, home' },
          { label: 'Hard Inquiries', pct: 80, impact: 'Low', color: '#0EA5E9', desc: '2 inquiries in last 6 months' },
        ].map((f, i) => (
          <motion.div key={i} variants={stagger.item}
            style={{ padding: '12px 14px', borderRadius: 14, background: 'var(--card)', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{f.label}</span>
              <span style={{ fontSize: 9, padding: '2px 7px', borderRadius: 4, background: `${f.color}10`,
                color: f.color, fontWeight: 800, letterSpacing: 0.5, textTransform: 'uppercase' }}>{f.impact}</span>
            </div>
            <div style={{ height: 5, borderRadius: 3, background: 'var(--card-3)', overflow: 'hidden', marginBottom: 5 }}>
              <motion.div initial={{ width: 0 }} animate={{ width: `${f.pct}%` }} transition={{ delay: 0.3 + i * 0.08, duration: 0.7 }}
                style={{ height: '100%', borderRadius: 3, background: f.color }} />
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>{f.desc}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Credit lines */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10, paddingLeft: 2 }}>
        <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>ACTIVE CREDIT LINES</span>
      </div>
      {[
        { icon: '💳', name: 'HDFC Millennia Credit Card', info: 'Limit: ₹3L • Used: ₹96K', status: 'Good', color: '#10B981' },
        { icon: '💳', name: 'Axis Ace Credit Card', info: 'Limit: ₹2L • Used: ₹42K', status: 'Good', color: '#10B981' },
        { icon: '🏠', name: 'HDFC Home Loan', info: 'EMI: ₹32,400/mo • Left: ₹28.4L', status: 'On Track', color: '#0F172A' },
        { icon: '🚗', name: 'SBI Car Loan', info: 'EMI: ₹15,800/mo • Left: ₹4.2L', status: 'Closing Soon', color: '#F59E0B' },
      ].map((a, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 14,
          background: 'var(--card)', border: '1px solid var(--border)', marginBottom: 6 }}>
          <span style={{ fontSize: 18 }}>{a.icon}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{a.name}</div>
            <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>{a.info}</div>
          </div>
          <span style={{ fontSize: 9, padding: '3px 8px', borderRadius: 6, background: `${a.color}12`,
            color: a.color, fontWeight: 800, letterSpacing: 0.5, border: `1px solid ${a.color}25` }}>{a.status}</span>
        </div>
      ))}

      <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>
        <motion.button whileTap={{ scale: 0.97 }} onClick={onAsk}
          style={{ flex: 1, padding: '14px 0', borderRadius: 14, border: '1px solid var(--border)',
            background: 'var(--card)', fontSize: 13, fontWeight: 700, color: 'var(--text)', cursor: 'pointer' }}>
          Ask Advisor
        </motion.button>
        <motion.button whileTap={{ scale: 0.97 }} onClick={onImprove}
          style={{ flex: 2, padding: '14px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
            fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          Boost My Score <TrendingUp size={16} />
        </motion.button>
      </div>
    </motion.div>
  )
}

/* ═══ Step 2: Improvement Plan ═══ */
function ImprovementPlan({ onDone }) {
  const [accepted, setAccepted] = useState([])

  const actions = [
    { id: 'util', emoji: '💳', title: 'Reduce utilization to <30%', desc: 'Pay ₹24,000 on HDFC card to bring utilization from 32% → 24%', impact: '+15-25 pts', effort: 'Easy', timeframe: '1 month' },
    { id: 'auto', emoji: '🔄', title: 'Set up auto-pay on all cards', desc: 'Ensures 100% on-time payments — the #1 factor', impact: '+10-20 pts', effort: 'One-time', timeframe: 'Immediate' },
    { id: 'limit', emoji: '⬆️', title: 'Request credit limit increase', desc: 'Higher limit = lower utilization. Request on HDFC & Axis', impact: '+10-15 pts', effort: 'Easy', timeframe: '2-4 weeks' },
    { id: 'close', emoji: '🚫', title: 'Don\'t close old accounts', desc: 'Your HDFC card (6.2yr) anchors your credit age. Keep it active.', impact: 'Protects score', effort: 'None', timeframe: 'Ongoing' },
    { id: 'inquiry', emoji: '🔍', title: 'Avoid new credit applications', desc: 'Each hard inquiry drops score 5-10 pts. Wait 6 months.', impact: '+5-10 pts', effort: 'Easy', timeframe: '6 months' },
    { id: 'mix', emoji: '🎯', title: 'Add a secured credit card', desc: 'Improves credit mix diversity without risk', impact: '+5-10 pts', effort: 'Medium', timeframe: '1-2 months' },
  ]

  return (
    <motion.div {...fade}>
      <div style={{ padding: '14px 16px', borderRadius: 14, background: 'linear-gradient(165deg, #ECFDF5 0%, #D1FAE5 100%)', marginBottom: 18 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#065F46' }}>🎯 Potential improvement: +40-80 points</div>
        <div style={{ fontSize: 11, color: '#065F46', opacity: 0.8, marginTop: 3, fontWeight: 500 }}>Follow these steps to push your score above 780</div>
      </div>

      <motion.div variants={stagger.container} initial="hidden" animate="show"
        style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {actions.map((a) => {
          const done = accepted.includes(a.id)
          return (
            <motion.div key={a.id} variants={stagger.item}
              style={{ padding: '14px', borderRadius: 16, background: done ? '#ECFDF508' : 'var(--card)',
                border: done ? '1.5px solid #10B981' : '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <span style={{ fontSize: 22 }}>{a.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 3, color: 'var(--text)' }}>{a.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 8, lineHeight: 1.4, fontWeight: 500 }}>{a.desc}</div>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 4, background: '#10B98112', color: '#10B981', fontWeight: 800, letterSpacing: 0.3 }}>{a.impact}</span>
                    <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 4, background: '#0F172A10', color: 'var(--text)', fontWeight: 700 }}>{a.effort}</span>
                    <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 4, background: 'var(--card-3)', color: 'var(--text-3)', fontWeight: 600 }}>{a.timeframe}</span>
                  </div>
                </div>
              </div>
              {!done && (
                <motion.button whileTap={{ scale: 0.97 }} onClick={() => setAccepted([...accepted, a.id])}
                  style={{ width: '100%', padding: '10px 0', borderRadius: 10, border: '1px solid var(--border)',
                    background: 'var(--card-3)', fontSize: 12, fontWeight: 700, color: 'var(--text)', cursor: 'pointer', marginTop: 10 }}>
                  Accept Action
                </motion.button>
              )}
              {done && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10, justifyContent: 'center' }}>
                  <CheckCircle2 size={14} color="#10B981" />
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#10B981' }}>Accepted — We'll track this</span>
                </div>
              )}
            </motion.div>
          )
        })}
      </motion.div>

      {accepted.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          style={{ marginTop: 16, padding: '12px 14px', borderRadius: 12, background: '#0F172A', textAlign: 'center' }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>✨ {accepted.length} action{accepted.length > 1 ? 's' : ''} accepted — +{accepted.length * 50} points earned!</span>
        </motion.div>
      )}

      <motion.button whileTap={{ scale: 0.97 }} onClick={onDone}
        style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
          fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer', marginTop: 16 }}>
        Done — Track Progress
      </motion.button>
    </motion.div>
  )
}

/* ═══ MAIN ═══ */
export default function CreditScore() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [loaded, setLoaded] = useState(false)

  const steps = ['Check', 'Dashboard', 'Improve']

  return (
    <div style={{ maxWidth: 430, margin: '0 auto', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 20px',
        background: 'var(--card)', borderBottom: '1px solid var(--border)' }}>
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => step > 0 && !loaded ? null : step > 1 ? setStep(step - 1) : navigate(-1)}
          style={{ width: 40, height: 40, borderRadius: 12, border: '1px solid rgba(0,0,0,0.06)',
            background: 'var(--card)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <ArrowLeft size={18} strokeWidth={2.5} color="var(--text)" />
        </motion.button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)', letterSpacing: -0.3 }}>Credit Score</div>
          <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>CIBIL • Experian • CRIF</div>
        </div>
        <CreditCard size={18} color="var(--text-2)" />
      </div>

      {/* Step indicator */}
      <div style={{ display: 'flex', gap: 4, padding: '10px 20px' }}>
        {steps.map((s, i) => (
          <div key={i} style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ height: 3, borderRadius: 2, background: i <= step ? '#0F172A' : 'var(--border)', marginBottom: 5, transition: 'background 0.3s' }} />
            <span style={{ fontSize: 10, fontWeight: i <= step ? 700 : 600, color: i <= step ? 'var(--text)' : 'var(--text-3)', letterSpacing: 0.3 }}>{s}</span>
          </div>
        ))}
      </div>

      <div style={{ padding: '12px 20px 100px' }}>
        <AnimatePresence mode="wait">
          {step === 0 && !loaded && <ScoreCheck key="check" onDone={() => { setLoaded(true); setStep(1) }} />}
          {step === 1 && <ScoreDashboard key="dashboard" onImprove={() => setStep(2)} onAsk={() => navigate('/advisor', { state: { initialQuery: 'How can I improve my credit score?' } })} />}
          {step === 2 && <ImprovementPlan key="improve" onDone={() => navigate('/overview')} />}
        </AnimatePresence>
      </div>
    </div>
  )
}