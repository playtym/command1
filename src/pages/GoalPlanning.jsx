import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Target, TrendingUp, CheckCircle2, Sparkles, ArrowRight, Plus, Minus } from 'lucide-react'
import { stagger } from '../components/UI'

const ease = [0.25, 0.1, 0.25, 1]
const fade = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.45, ease } }

const goals = [
  { id: 'emergency', emoji: '🆘', label: 'Emergency Fund', desc: '6 months expenses buffer', defaultAmount: 300000, defaultYears: 1, color: '#EF4444' },
  { id: 'house', emoji: '🏠', label: 'Dream Home', desc: 'Down payment + registration', defaultAmount: 2500000, defaultYears: 5, color: '#4F46E5' },
  { id: 'retirement', emoji: '🏖️', label: 'Retirement', desc: 'FIRE / comfortable retirement', defaultAmount: 50000000, defaultYears: 25, color: '#10B981' },
  { id: 'education', emoji: '🎓', label: 'Child Education', desc: 'College fund for kids', defaultAmount: 5000000, defaultYears: 15, color: '#8B5CF6' },
  { id: 'car', emoji: '🚗', label: 'New Car', desc: 'Your next ride', defaultAmount: 1200000, defaultYears: 2, color: '#F59E0B' },
  { id: 'travel', emoji: '✈️', label: 'Dream Vacation', desc: 'Annual travel fund', defaultAmount: 500000, defaultYears: 1, color: '#0EA5E9' },
  { id: 'wedding', emoji: '💍', label: 'Wedding', desc: 'The celebration', defaultAmount: 3000000, defaultYears: 3, color: '#EC4899' },
  { id: 'wealth', emoji: '💎', label: 'Wealth Building', desc: 'Long-term compounding', defaultAmount: 10000000, defaultYears: 10, color: '#0F172A' },
]

const fundMap = {
  emergency: [{ name: 'Liquid Fund — HDFC', type: 'Debt: Liquid', ret: '6.5%', risk: 'Very Low' }],
  house: [{ name: 'HDFC Balanced Advantage', type: 'Hybrid', ret: '11.2%', risk: 'Moderate' }, { name: 'SBI Magnum Medium Duration', type: 'Debt', ret: '7.8%', risk: 'Low' }],
  retirement: [{ name: 'Parag Parikh Flexi Cap', type: 'Equity: Flexi', ret: '16.4%', risk: 'High' }, { name: 'Mirae Asset Large Cap', type: 'Equity: Large', ret: '14.1%', risk: 'Moderate' }],
  education: [{ name: 'Axis Growth Opp.', type: 'Equity: Multi', ret: '15.2%', risk: 'High' }, { name: 'ICICI Pru Balanced Adv.', type: 'Hybrid', ret: '12.8%', risk: 'Moderate' }],
  car: [{ name: 'HDFC Short Term Debt', type: 'Debt: Short', ret: '7.2%', risk: 'Low' }],
  travel: [{ name: 'Axis Ultra Short Fund', type: 'Debt: UST', ret: '6.8%', risk: 'Very Low' }],
  wedding: [{ name: 'Kotak Equity Hybrid', type: 'Hybrid', ret: '12.5%', risk: 'Moderate' }],
  wealth: [{ name: 'Quant Small Cap', type: 'Equity: Small', ret: '22.8%', risk: 'Very High' }, { name: 'Motilal Oswal Midcap', type: 'Equity: Mid', ret: '18.3%', risk: 'High' }, { name: 'UTI Nifty 50 Index', type: 'Index', ret: '12.5%', risk: 'Moderate' }],
}

const fmt = n => {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(1)}Cr`
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`
  return `₹${(n / 1000).toFixed(0)}K`
}

const riskColor = r => ({ 'Very Low': '#10B981', Low: '#10B981', Moderate: '#F59E0B', High: '#EF4444', 'Very High': '#EF4444' }[r] || '#64748B')

/* ═══ Step 0: Select Goal ═══ */
function SelectGoal({ onSelect }) {
  return (
    <motion.div {...fade}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10, paddingLeft: 2 }}>
        <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>CHOOSE A GOAL</span>
      </div>
      <p style={{ color: 'var(--text-3)', fontSize: 13, marginBottom: 16, fontWeight: 500, lineHeight: 1.5 }}>We'll calculate the SIP, pick the right funds, and track progress.</p>
      <motion.div variants={stagger.container} initial="hidden" animate="show"
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {goals.map(g => (
          <motion.button key={g.id} variants={stagger.item} whileTap={{ scale: 0.95 }} onClick={() => onSelect(g)}
            style={{ padding: '18px 14px', borderRadius: 16, border: '1px solid var(--border)',
              background: 'var(--card)', textAlign: 'left', cursor: 'pointer', transition: 'all 0.2s' }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{g.emoji}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 2 }}>{g.label}</div>
            <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>{g.desc}</div>
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  )
}

/* ═══ Step 1: Configure Goal ═══ */
function ConfigureGoal({ goal, config, setConfig, onNext }) {
  const sip = (() => {
    const r = 0.12 / 12, n = config.years * 12
    if (n <= 0) return 0
    return Math.round(config.amount * r / (Math.pow(1 + r, n) - 1))
  })()
  const totalInvested = sip * config.years * 12
  const wealthGain = config.amount - totalInvested

  return (
    <motion.div {...fade}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div style={{ width: 48, height: 48, borderRadius: 14, background: `${goal.color}12`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{goal.emoji}</div>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 900, letterSpacing: -0.8, margin: 0, color: 'var(--text)' }}>{goal.label}</h2>
          <p style={{ color: 'var(--text-3)', fontSize: 12, margin: 0, fontWeight: 500 }}>{goal.desc}</p>
        </div>
      </div>

      {/* Target Amount */}
      <label style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 1.5, display: 'block', marginBottom: 8 }}>TARGET AMOUNT</label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => setConfig({ ...config, amount: Math.max(50000, config.amount - (config.amount >= 1000000 ? 500000 : 100000)) })}
          style={{ width: 40, height: 40, borderRadius: 12, border: '1px solid var(--border)',
            background: 'var(--card)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Minus size={16} color="var(--text)" />
        </motion.button>
        <div style={{ flex: 1, textAlign: 'center', fontSize: 32, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -1.5, color: goal.color }}>{fmt(config.amount)}</div>
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => setConfig({ ...config, amount: config.amount + (config.amount >= 1000000 ? 500000 : 100000) })}
          style={{ width: 40, height: 40, borderRadius: 12, border: '1px solid var(--border)',
            background: 'var(--card)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Plus size={16} color="var(--text)" />
        </motion.button>
      </div>
      <input type="range" min={50000} max={100000000} step={50000} value={config.amount}
        onChange={e => setConfig({ ...config, amount: +e.target.value })}
        style={{ width: '100%', marginBottom: 24, accentColor: '#0F172A' }} />

      {/* Timeline */}
      <label style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: 1.5, display: 'block', marginBottom: 8 }}>TIMELINE</label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
        {[1, 2, 3, 5, 7, 10, 15, 20, 25].map(y => (
          <motion.button key={y} whileTap={{ scale: 0.95 }} onClick={() => setConfig({ ...config, years: y })}
            style={{ padding: '8px 16px', borderRadius: 10,
              border: config.years === y ? '1.5px solid #0F172A' : '1px solid var(--border)',
              background: config.years === y ? '#0F172A' : 'var(--card)',
              color: config.years === y ? '#fff' : 'var(--text)',
              fontSize: 13, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s' }}>
            {y}y
          </motion.button>
        ))}
      </div>

      {/* SIP Result */}
      <div style={{ padding: '18px 16px', borderRadius: 16, background: '#0F172A', color: '#fff', marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.35, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 3 }}>MONTHLY SIP</div>
            <div style={{ fontSize: 32, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -1.5 }}>{fmt(sip)}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.35, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 3 }}>IN {config.years}Y</div>
            <div style={{ fontSize: 22, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -0.8 }}>{fmt(config.amount)}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ flex: totalInvested / config.amount, height: 6, borderRadius: 3, background: '#3B82F6' }} />
          <div style={{ flex: wealthGain / config.amount, height: 6, borderRadius: 3, background: '#10B981' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, opacity: 0.5, fontWeight: 500 }}>
          <span>Your investment: {fmt(totalInvested)}</span>
          <span>Returns: {fmt(wealthGain)}</span>
        </div>
      </div>

      <motion.button whileTap={{ scale: 0.97 }} onClick={onNext}
        style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
          fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        Pick Funds <ArrowRight size={16} />
      </motion.button>
    </motion.div>
  )
}

/* ═══ Step 2: Fund Selection ═══ */
function FundSelection({ goal, sip, onNext }) {
  const funds = fundMap[goal.id] || fundMap.wealth
  const splitSip = Math.round(sip / funds.length)

  return (
    <motion.div {...fade}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10, paddingLeft: 2 }}>
        <span style={{ width: 6, height: 6, background: goal.color, flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>AI-RECOMMENDED FUNDS</span>
      </div>
      <p style={{ color: 'var(--text-3)', fontSize: 13, marginBottom: 16, fontWeight: 500, lineHeight: 1.5 }}>
        Optimized for {goal.label.toLowerCase()} based on your timeline and risk profile.
      </p>

      <motion.div variants={stagger.container} initial="hidden" animate="show"
        style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
        {funds.map((f, i) => (
          <motion.div key={i} variants={stagger.item}
            style={{ padding: '16px', borderRadius: 16, background: 'var(--card)', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 2 }}>{f.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>{f.type}</div>
              </div>
              <span style={{ fontSize: 9, fontWeight: 800, padding: '3px 8px', borderRadius: 6,
                background: `${riskColor(f.risk)}15`, color: riskColor(f.risk), border: `1px solid ${riskColor(f.risk)}30`,
                letterSpacing: 0.5, textTransform: 'uppercase' }}>{f.risk}</span>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-3)', letterSpacing: 0.5, marginBottom: 2 }}>RETURNS</div>
                <div style={{ fontSize: 16, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -0.5, color: '#10B981' }}>{f.ret}</div>
              </div>
              <div style={{ width: 1, background: 'var(--border)' }} />
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-3)', letterSpacing: 0.5, marginBottom: 2 }}>SIP SPLIT</div>
                <div style={{ fontSize: 16, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -0.5, color: 'var(--text)' }}>{fmt(splitSip)}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.button whileTap={{ scale: 0.97 }} onClick={onNext}
        style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
          fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        Confirm & Start SIP <CheckCircle2 size={16} />
      </motion.button>
    </motion.div>
  )
}

/* ═══ Step 3: Confirmation ═══ */
function GoalConfirmation({ goal, config, sip, onDone }) {
  const [starting, setStarting] = useState(false)
  const [done, setDone] = useState(false)

  const startSIP = async () => {
    setStarting(true)
    await new Promise(r => setTimeout(r, 2000))
    setStarting(false)
    setDone(true)
  }

  return (
    <motion.div {...fade}>
      {done ? (
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          style={{ textAlign: 'center', padding: '40px 20px' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🎯</div>
          <h2 style={{ fontSize: 28, fontWeight: 900, letterSpacing: -1.2, color: 'var(--text)', marginBottom: 6 }}>
            Goal Created<span style={{ color: '#F97316' }}>!</span>
          </h2>
          <p style={{ color: 'var(--text-3)', fontSize: 14, fontWeight: 500, marginBottom: 24 }}>
            {fmt(sip)}/mo SIP for {goal.label} is active
          </p>
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 32 }}>
            <span style={{ padding: '5px 10px', borderRadius: 6, background: '#10B981', color: '#fff', fontSize: 11, fontWeight: 800, letterSpacing: 0.5 }}>+300 PTS</span>
            <span style={{ padding: '5px 10px', borderRadius: 6, background: '#0F172A', color: '#fff', fontSize: 11, fontWeight: 800, letterSpacing: 0.5 }}>🎯 GOAL SET</span>
          </div>
          <motion.button whileTap={{ scale: 0.97 }} onClick={onDone}
            style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
              fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer' }}>
            Back to Dashboard
          </motion.button>
        </motion.div>
      ) : (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 14, paddingLeft: 2 }}>
            <span style={{ width: 6, height: 6, background: goal.color, flexShrink: 0 }} />
            <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>REVIEW & CONFIRM</span>
          </div>

          <div style={{ padding: '18px 16px', borderRadius: 16, background: 'var(--card)', border: '1px solid var(--border)', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, paddingBottom: 14, borderBottom: '1px solid var(--border-light)' }}>
              <div style={{ width: 44, height: 44, borderRadius: 14, background: `${goal.color}12`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{goal.emoji}</div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)' }}>{goal.label}</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 500 }}>{config.years} year timeline</div>
              </div>
            </div>
            {[
              { label: 'Target Amount', val: fmt(config.amount) },
              { label: 'Monthly SIP', val: fmt(sip) },
              { label: 'SIP Date', val: '5th of every month' },
              { label: 'Payment', val: 'HDFC Bank ••4521' },
              { label: 'Mandate', val: 'e-NACH Auto-debit' },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0',
                borderBottom: i < 4 ? '1px solid var(--border-light)' : 'none' }}>
                <span style={{ fontSize: 13, color: 'var(--text-2)', fontWeight: 500 }}>{r.label}</span>
                <span style={{ fontSize: 13, fontWeight: 700, fontFamily: 'var(--mono)', color: 'var(--text)', letterSpacing: -0.3 }}>{r.val}</span>
              </div>
            ))}
          </div>

          <motion.button whileTap={{ scale: 0.97 }} onClick={startSIP} disabled={starting}
            style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
              fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            {starting ? (
              <>
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                  style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.2)', borderTopColor: '#fff' }} />
                Setting up...
              </>
            ) : 'Start SIP'}
          </motion.button>
        </>
      )}
    </motion.div>
  )
}

/* ═══ MAIN ═══ */
export default function GoalPlanning() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [goal, setGoal] = useState(null)
  const [config, setConfig] = useState({ amount: 0, years: 0 })
  const steps = ['Goal', 'Configure', 'Funds', 'Confirm']

  const sip = (() => {
    if (!config.years) return 0
    const r = 0.12 / 12, n = config.years * 12
    return Math.round(config.amount * r / (Math.pow(1 + r, n) - 1))
  })()

  return (
    <div style={{ maxWidth: 430, margin: '0 auto', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 20px',
        background: 'var(--card)', borderBottom: '1px solid var(--border)' }}>
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => step > 0 ? setStep(step - 1) : navigate(-1)}
          style={{ width: 40, height: 40, borderRadius: 12, border: '1px solid rgba(0,0,0,0.06)',
            background: 'var(--card)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <ArrowLeft size={18} strokeWidth={2.5} color="var(--text)" />
        </motion.button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)', letterSpacing: -0.3 }}>Goal Planning</div>
          <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>SIP + Fund mapping</div>
        </div>
        <Target size={18} color="var(--text-2)" />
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
          {step === 0 && <SelectGoal key="select" onSelect={g => { setGoal(g); setConfig({ amount: g.defaultAmount, years: g.defaultYears }); setStep(1) }} />}
          {step === 1 && goal && <ConfigureGoal key="config" goal={goal} config={config} setConfig={setConfig} onNext={() => setStep(2)} />}
          {step === 2 && goal && <FundSelection key="funds" goal={goal} sip={sip} onNext={() => setStep(3)} />}
          {step === 3 && goal && <GoalConfirmation key="confirm" goal={goal} config={config} sip={sip} onDone={() => navigate('/overview')} />}
        </AnimatePresence>
      </div>
    </div>
  )
}