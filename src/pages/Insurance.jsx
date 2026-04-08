import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, CheckCircle2, ChevronRight, ArrowRight, Sparkles } from 'lucide-react'
import { stagger, FlowShell } from '../components/UI'

const ease = [0.25, 0.1, 0.25, 1]
const fade = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.45, ease } }

/* ═══ Step 0: Coverage Analysis ═══ */
function CoverageAnalysis({ onNext }) {
  return (
    <motion.div {...fade}>
      {/* Score */}
      <div style={{ padding: '22px 20px', borderRadius: 16, background: '#0F172A', color: '#fff', marginBottom: 18, textAlign: 'center' }}>
        <div style={{ fontSize: 10, fontWeight: 800, opacity: 0.35, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10 }}>INSURANCE HEALTH SCORE</div>
        <div style={{ position: 'relative', width: 110, height: 110, margin: '0 auto 14px' }}>
          <svg viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="60" cy="60" r="50" stroke="rgba(255,255,255,0.08)" strokeWidth="10" fill="none" />
            <motion.circle cx="60" cy="60" r="50" stroke="#F59E0B" strokeWidth="10" fill="none" strokeLinecap="round"
              initial={{ strokeDasharray: '0 314' }} animate={{ strokeDasharray: `${0.45 * 314} 314` }}
              transition={{ duration: 1.5, ease: 'easeOut' }} />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 32, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -1.5 }}>45</span>
            <span style={{ fontSize: 10, opacity: 0.35, fontWeight: 600 }}>/100</span>
          </div>
        </div>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#F59E0B' }}>⚠️ Under-insured — Critical gaps found</div>
      </div>

      {/* Current policies */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10, paddingLeft: 2 }}>
        <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>CURRENT POLICIES</span>
      </div>
      <motion.div variants={stagger.container} initial="hidden" animate="show"
        style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
        {[
          { icon: '🛡️', name: 'Term Life — HDFC Click2Protect', cover: '₹1 Cr', premium: '₹12,400/yr', status: 'active', color: '#10B981' },
          { icon: '🏥', name: 'Health — Star Family Floater', cover: '₹5L', premium: '₹18,500/yr', status: 'inadequate', color: '#F59E0B' },
          { icon: '🚗', name: 'Motor — Bajaj Allianz', cover: 'IDV ₹6.2L', premium: '₹8,200/yr', status: 'expiring', color: '#EF4444' },
        ].map((p, i) => (
          <motion.div key={i} variants={stagger.item}
            style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 14,
              background: 'var(--card)', border: '1px solid var(--border)' }}>
            <span style={{ fontSize: 20 }}>{p.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{p.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>Cover: {p.cover} • {p.premium}</div>
            </div>
            <span style={{ fontSize: 9, padding: '3px 8px', borderRadius: 6, background: `${p.color}12`, color: p.color,
              fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5, border: `1px solid ${p.color}25` }}>{p.status}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Gaps */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10, paddingLeft: 2 }}>
        <span style={{ width: 6, height: 6, background: '#EF4444', flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>GAPS IDENTIFIED</span>
      </div>
      {[
        { emoji: '⚠️', title: 'Health cover too low', desc: 'Need ₹15-20L cover. Current ₹5L won\'t cover a hospital stay.', severity: 'High', color: '#EF4444' },
        { emoji: '🚨', title: 'No super top-up', desc: '₹10L super top-up costs just ₹3,500/yr. Huge value.', severity: 'High', color: '#EF4444' },
        { emoji: '📋', title: 'No critical illness cover', desc: 'Lump-sum payout on cancer/heart attack/stroke diagnosis.', severity: 'Medium', color: '#F59E0B' },
        { emoji: '🏠', title: 'No home insurance', desc: 'Structure + contents cover for ₹50L property.', severity: 'Low', color: 'var(--text-3)' },
      ].map((g, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.08 }}
          style={{ display: 'flex', gap: 10, padding: '10px 12px', borderRadius: 12, background: `${g.color === 'var(--text-3)' ? '#64748B' : g.color}06`, marginBottom: 6 }}>
          <span style={{ fontSize: 15 }}>{g.emoji}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: g.color }}>{g.title}</div>
            <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500, lineHeight: 1.4 }}>{g.desc}</div>
          </div>
          <span style={{ fontSize: 9, padding: '2px 8px', borderRadius: 4, background: `${g.color === 'var(--text-3)' ? '#64748B' : g.color}12`,
            color: g.color, fontWeight: 800, height: 'fit-content', letterSpacing: 0.5 }}>{g.severity}</span>
        </motion.div>
      ))}

      <motion.button whileTap={{ scale: 0.97 }} onClick={onNext}
        style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
          fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer', marginTop: 16,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        Fix My Coverage <ArrowRight size={16} />
      </motion.button>
    </motion.div>
  )
}

/* ═══ Step 1: Compare Plans ═══ */
function InsuranceCompare({ onSelect }) {
  const [tab, setTab] = useState('health')
  const tabs = [
    { id: 'health', label: '🏥 Health', plans: [
      { name: 'HDFC Optima Secure', cover: '₹20L', premium: '₹22,400/yr', cashless: 654, claim: '97.2%', rating: 5, features: ['No room rent cap', 'Day-1 cover', 'Restoration benefit'], tag: '🏆 Best Value' },
      { name: 'Star Health Comprehensive', cover: '₹15L', premium: '₹18,800/yr', cashless: 512, claim: '94.8%', rating: 4, features: ['No co-pay', 'Maternity cover', 'OPD included'], tag: '' },
      { name: 'ICICI Elevate', cover: '₹25L', premium: '₹28,500/yr', cashless: 580, claim: '95.1%', rating: 4, features: ['Unlimited restoration', 'Global cover', 'Mental health'], tag: '💎 Premium' },
    ]},
    { id: 'super', label: '⬆️ Super Top-up', plans: [
      { name: 'HDFC Super Top-up', cover: '₹50L', premium: '₹3,800/yr', cashless: 654, claim: '96.5%', rating: 5, features: ['Deductible: ₹5L', 'Family floater', 'No sub-limit'], tag: '🏆 Best Deal' },
      { name: 'Star Super Top-up', cover: '₹1Cr', premium: '₹6,200/yr', cashless: 512, claim: '94.2%', rating: 4, features: ['Deductible: ₹5L', 'Auto-restore', 'No co-pay'], tag: '' },
    ]},
    { id: 'critical', label: '💊 Critical', plans: [
      { name: 'HDFC Critical Illness', cover: '₹25L', premium: '₹8,200/yr', cashless: 0, claim: '92.1%', rating: 4, features: ['36 illnesses', 'Lump-sum payout', 'Income replacement'], tag: '🏆 Recommended' },
      { name: 'ICICI CI Protect', cover: '₹50L', premium: '₹14,600/yr', cashless: 0, claim: '93.5%', rating: 4, features: ['64 illnesses', 'Partial payouts', 'Wellness rewards'], tag: '' },
    ]},
  ]

  const currentTab = tabs.find(t => t.id === tab)

  return (
    <motion.div {...fade}>
      {/* Tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 14, overflowX: 'auto', paddingBottom: 4 }}>
        {tabs.map(t => (
          <motion.button key={t.id} whileTap={{ scale: 0.95 }} onClick={() => setTab(t.id)}
            style={{ padding: '8px 14px', borderRadius: 10,
              border: tab === t.id ? '1.5px solid #0F172A' : '1px solid var(--border)',
              background: tab === t.id ? '#0F172A' : 'var(--card)',
              color: tab === t.id ? '#fff' : 'var(--text-2)',
              fontSize: 12, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s' }}>
            {t.label}
          </motion.button>
        ))}
      </div>

      {/* Plans */}
      <motion.div variants={stagger.container} initial="hidden" animate="show"
        style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {currentTab.plans.map((p, i) => (
          <motion.div key={p.name} variants={stagger.item}
            style={{ padding: '16px', borderRadius: 16, background: 'var(--card)',
              border: i === 0 ? '1.5px solid #0F172A' : '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <span style={{ fontSize: 14, fontWeight: 700, flex: 1, color: 'var(--text)' }}>{p.name}</span>
              {p.tag && <span style={{ fontSize: 9, padding: '2px 7px', borderRadius: 4, background: '#FEF3C7', fontWeight: 700, letterSpacing: 0.3 }}>{p.tag}</span>}
            </div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-3)', letterSpacing: 0.5, marginBottom: 2 }}>COVER</div>
                <div style={{ fontSize: 17, fontWeight: 900, fontFamily: 'var(--mono)', color: '#10B981', letterSpacing: -0.5 }}>{p.cover}</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-3)', letterSpacing: 0.5, marginBottom: 2 }}>PREMIUM</div>
                <div style={{ fontSize: 17, fontWeight: 900, fontFamily: 'var(--mono)', color: 'var(--text)', letterSpacing: -0.5 }}>{p.premium}</div>
              </div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-3)', letterSpacing: 0.5, marginBottom: 2 }}>CLAIM</div>
                <div style={{ fontSize: 17, fontWeight: 900, fontFamily: 'var(--mono)', color: '#0F172A', letterSpacing: -0.5 }}>{p.claim}</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 12 }}>
              {p.features.map((f, j) => (
                <span key={j} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, padding: '3px 8px', borderRadius: 6,
                  background: 'var(--card-3)', color: 'var(--text)', fontWeight: 600 }}>
                  <CheckCircle2 size={9} color="#10B981" /> {f}
                </span>
              ))}
            </div>
            <motion.button whileTap={{ scale: 0.97 }} onClick={() => onSelect(p, tab)}
              style={{ width: '100%', padding: '12px 0', borderRadius: 12,
                background: i === 0 ? '#0F172A' : 'var(--card-3)',
                color: i === 0 ? '#fff' : 'var(--text)',
                fontSize: 13, fontWeight: 700, border: i === 0 ? 'none' : '1px solid var(--border)', cursor: 'pointer' }}>
              {i === 0 ? 'Buy Now' : 'Select Plan'}
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

/* ═══ Step 2: Purchase Flow ═══ */
function PurchaseFlow({ plan, type, onDone }) {
  const [step, setStep] = useState(0)
  const [processing, setProcessing] = useState(false)

  const purchase = async () => {
    setProcessing(true)
    await new Promise(r => setTimeout(r, 3000))
    setProcessing(false)
    setStep(3)
  }

  return (
    <motion.div {...fade}>
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="details" {...fade}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 14, paddingLeft: 2 }}>
              <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />
              <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>CONFIRM DETAILS</span>
            </div>
            <div style={{ padding: '14px 16px', borderRadius: 16, background: 'var(--card)', border: '1px solid var(--border)', marginBottom: 14 }}>
              {[
                { label: 'Plan', value: plan.name },
                { label: 'Cover', value: plan.cover },
                { label: 'Premium', value: plan.premium },
                { label: 'Type', value: type === 'health' ? 'Health Insurance' : type === 'super' ? 'Super Top-up' : 'Critical Illness' },
                { label: 'Proposer', value: 'Rahul Sharma, 28' },
                { label: 'Members', value: 'Self + Spouse + 1 Child' },
                { label: 'Policy Term', value: '1 Year (auto-renewal)' },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0',
                  borderBottom: i < 6 ? '1px solid var(--border-light)' : 'none' }}>
                  <span style={{ fontSize: 13, color: 'var(--text-2)', fontWeight: 500 }}>{r.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, textAlign: 'right', maxWidth: '55%', color: 'var(--text)' }}>{r.value}</span>
                </div>
              ))}
            </div>

            <div style={{ padding: '10px 12px', borderRadius: 10, background: 'linear-gradient(165deg, #ECFDF5 0%, #D1FAE5 100%)',
              marginBottom: 14, display: 'flex', gap: 10 }}>
              <span style={{ fontSize: 15 }}>💰</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#065F46' }}>Tax benefit under 80D</div>
                <div style={{ fontSize: 11, color: '#065F46', opacity: 0.8, fontWeight: 500 }}>Save ₹{Math.round(parseInt(plan.premium.replace(/[₹,/yr]/g, '')) * 0.3).toLocaleString('en-IN')} in tax (30% bracket)</div>
              </div>
            </div>

            <motion.button whileTap={{ scale: 0.97 }} onClick={() => setStep(1)}
              style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
                fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer' }}>
              Add Nominee & Pay
            </motion.button>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="nominee" {...fade}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 14, paddingLeft: 2 }}>
              <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />
              <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>NOMINEE DETAILS</span>
            </div>
            <div style={{ padding: '14px 16px', borderRadius: 16, background: 'var(--card)', border: '1px solid var(--border)', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--card-3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>👩</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>Priya Sharma</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>Spouse • 100% share</div>
                </div>
                <CheckCircle2 size={16} color="#0F172A" />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0' }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--card-3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>➕</div>
                <span style={{ fontSize: 13, color: 'var(--text-3)', fontWeight: 500 }}>Add another nominee</span>
              </div>
            </div>

            <motion.button whileTap={{ scale: 0.97 }} onClick={() => setStep(2)}
              style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
                fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer' }}>
              Proceed to Payment
            </motion.button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="payment" {...fade}>
            <div style={{ textAlign: 'center', padding: '20px 0 18px' }}>
              <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--text-3)', letterSpacing: 1.5, marginBottom: 6, textTransform: 'uppercase' }}>TOTAL PAYABLE</div>
              <div style={{ fontSize: 34, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -1.5, color: 'var(--text)' }}>{plan.premium}</div>
              <div style={{ fontSize: 11, color: '#10B981', fontWeight: 700 }}>GST inclusive</div>
            </div>

            {[
              { icon: '🏦', label: 'HDFC Bank — XXXX-4521', type: 'UPI / Net Banking', selected: true },
              { icon: '💳', label: 'HDFC Credit Card', type: 'No-cost EMI available', selected: false },
            ].map((m, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 14,
                border: m.selected ? '1.5px solid #0F172A' : '1px solid var(--border)',
                background: 'var(--card)', marginBottom: 6, cursor: 'pointer' }}>
                <span style={{ fontSize: 18 }}>{m.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{m.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>{m.type}</div>
                </div>
                {m.selected && <CheckCircle2 size={16} color="#0F172A" />}
              </div>
            ))}

            <motion.button whileTap={{ scale: 0.97 }} onClick={purchase} disabled={processing}
              style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
                fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer', marginTop: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              {processing ? (
                <>
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                    style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.2)', borderTopColor: '#fff' }} />
                  Processing...
                </>
              ) : (
                <><Shield size={16} /> Pay {plan.premium}</>
              )}
            </motion.button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="done" {...fade} style={{ textAlign: 'center', paddingTop: 40 }}>
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              style={{ fontSize: 56, marginBottom: 16 }}>🛡️</motion.div>
            <h2 style={{ fontSize: 28, fontWeight: 900, letterSpacing: -1.2, marginBottom: 6, color: 'var(--text)' }}>
              Policy Issued<span style={{ color: '#F97316' }}>!</span>
            </h2>
            <p style={{ color: 'var(--text-2)', fontSize: 14, marginBottom: 4, fontWeight: 600 }}>{plan.name}</p>
            <p style={{ color: 'var(--text-3)', fontSize: 12, marginBottom: 24, fontWeight: 500, fontFamily: 'var(--mono)' }}>Policy No: CMD-2025-XXXX-4892</p>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 28 }}>
              <span style={{ padding: '5px 10px', borderRadius: 6, background: '#10B981', color: '#fff', fontSize: 11, fontWeight: 800, letterSpacing: 0.5 }}>+300 PTS</span>
              <span style={{ padding: '5px 10px', borderRadius: 6, background: '#0F172A', color: '#fff', fontSize: 11, fontWeight: 800, letterSpacing: 0.5 }}>🛡️ INSURED</span>
            </div>
            <motion.button whileTap={{ scale: 0.97 }} onClick={onDone}
              style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
                fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer' }}>
              Back to Dashboard
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ═══ MAIN ═══ */
export default function Insurance() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [selectedType, setSelectedType] = useState(null)

  const selectPlan = (plan, type) => {
    setSelectedPlan(plan)
    setSelectedType(type)
    setStep(2)
  }

  const steps = ['Analysis', 'Compare', 'Purchase']

  return (
    <FlowShell
      title="Insurance"
      subtitle="Coverage analysis & purchase"
      icon={Shield}
      steps={steps}
      step={step}
      onBack={() => (step > 0 ? setStep(step - 1) : navigate(-1))}
    >
        <AnimatePresence mode="wait">
          {step === 0 && <CoverageAnalysis key="analysis" onNext={() => setStep(1)} />}
          {step === 1 && <InsuranceCompare key="compare" onSelect={selectPlan} />}
          {step === 2 && selectedPlan && <PurchaseFlow key="purchase" plan={selectedPlan} type={selectedType} onDone={() => navigate('/overview')} />}
        </AnimatePresence>
    </FlowShell>
  )
}