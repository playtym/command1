import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, TrendingUp, CheckCircle2, Star, ChevronRight, Calendar, Shield, CreditCard, Sparkles, ArrowRight } from 'lucide-react'
import { stagger, FlowShell } from '../components/UI'

const ease = [0.25, 0.1, 0.25, 1]
const fade = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.45, ease } }

const fmt = n => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`

const allFunds = [
  { id: 'ppflex', name: 'Parag Parikh Flexi Cap', cat: 'Equity: Flexi', aum: '₹62,400 Cr', ret1: '+18.4%', ret3: '+16.2%', ret5: '+19.8%', risk: 'High', rating: 5, minSIP: 1000, tag: '🏆 Top Pick' },
  { id: 'mirae', name: 'Mirae Asset Large Cap', cat: 'Equity: Large', aum: '₹38,200 Cr', ret1: '+15.1%', ret3: '+14.1%', ret5: '+16.5%', risk: 'Moderate', rating: 5, minSIP: 1000, tag: '' },
  { id: 'axis', name: 'Axis Growth Opportunities', cat: 'Equity: Multi', aum: '₹18,900 Cr', ret1: '+22.3%', ret3: '+15.2%', ret5: '+17.1%', risk: 'High', rating: 4, minSIP: 500, tag: '' },
  { id: 'quant', name: 'Quant Small Cap', cat: 'Equity: Small', aum: '₹24,100 Cr', ret1: '+28.6%', ret3: '+22.8%', ret5: '+32.4%', risk: 'Very High', rating: 4, minSIP: 1000, tag: '🔥 Trending' },
  { id: 'motilal', name: 'Motilal Oswal Midcap', cat: 'Equity: Mid', aum: '₹12,800 Cr', ret1: '+25.1%', ret3: '+18.3%', ret5: '+21.7%', risk: 'High', rating: 4, minSIP: 500, tag: '' },
  { id: 'hdfc_ba', name: 'HDFC Balanced Advantage', cat: 'Hybrid', aum: '₹71,500 Cr', ret1: '+14.8%', ret3: '+11.2%', ret5: '+12.9%', risk: 'Moderate', rating: 5, minSIP: 500, tag: '🛡️ Stable' },
  { id: 'nifty50', name: 'UTI Nifty 50 Index', cat: 'Index', aum: '₹16,300 Cr', ret1: '+12.8%', ret3: '+12.5%', ret5: '+14.2%', risk: 'Moderate', rating: 5, minSIP: 500, tag: '📊 Index' },
  { id: 'elss', name: 'Mirae Asset Tax Saver', cat: 'ELSS', aum: '₹22,400 Cr', ret1: '+17.2%', ret3: '+13.8%', ret5: '+16.9%', risk: 'High', rating: 5, minSIP: 500, tag: '💰 Tax Saver' },
  { id: 'liquid', name: 'HDFC Liquid Fund', cat: 'Debt: Liquid', aum: '₹55,600 Cr', ret1: '+7.1%', ret3: '+6.5%', ret5: '+6.2%', risk: 'Very Low', rating: 4, minSIP: 500, tag: '' },
  { id: 'sbi_debt', name: 'SBI Magnum Medium Duration', cat: 'Debt', aum: '₹8,400 Cr', ret1: '+8.2%', ret3: '+7.8%', ret5: '+8.1%', risk: 'Low', rating: 4, minSIP: 1000, tag: '' },
]

const categories = ['All', 'Equity', 'Hybrid', 'Debt', 'Index', 'ELSS']
const riskColor = r => ({ 'Very Low': '#10B981', Low: '#10B981', Moderate: '#F59E0B', High: '#EF4444', 'Very High': '#EF4444' }[r] || '#64748B')

/* ═══ Step 0: Fund Browser ═══ */
function FundBrowser({ onSelect }) {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')
  const filtered = allFunds.filter(f => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.cat.toLowerCase().includes(search.toLowerCase())
    const matchCat = cat === 'All' || f.cat.toLowerCase().includes(cat.toLowerCase())
    return matchSearch && matchCat
  })

  return (
    <motion.div {...fade}>
      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 12 }}>
        <Search size={16} color="var(--text-3)" style={{ position: 'absolute', left: 14, top: 13 }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search funds..."
          style={{ width: '100%', padding: '12px 14px 12px 40px', borderRadius: 12, border: '1px solid var(--border)',
            fontSize: 14, outline: 'none', boxSizing: 'border-box', background: 'var(--card)', fontWeight: 500, color: 'var(--text)' }} />
      </div>

      {/* Category pills */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 14, overflowX: 'auto', paddingBottom: 4 }}>
        {categories.map(c => (
          <motion.button key={c} whileTap={{ scale: 0.95 }} onClick={() => setCat(c)}
            style={{ padding: '7px 14px', borderRadius: 10,
              border: cat === c ? '1.5px solid #0F172A' : '1px solid var(--border)',
              background: cat === c ? '#0F172A' : 'var(--card)',
              color: cat === c ? '#fff' : 'var(--text-2)',
              fontSize: 12, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s' }}>
            {c}
          </motion.button>
        ))}
      </div>

      {/* Fund list */}
      <motion.div variants={stagger.container} initial="hidden" animate="show"
        style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.map(f => (
          <motion.button key={f.id} variants={stagger.item} whileTap={{ scale: 0.98 }} onClick={() => onSelect(f)}
            style={{ padding: '14px', borderRadius: 16, border: '1px solid var(--border)', background: 'var(--card)', textAlign: 'left', cursor: 'pointer' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--card-3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <TrendingUp size={16} color="var(--text)" />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{f.name}</span>
                  {f.tag && <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 4, background: '#FEF3C7', fontWeight: 700, letterSpacing: 0.3 }}>{f.tag}</span>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                  <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>{f.cat}</span>
                  <span style={{ fontSize: 11, color: 'var(--border-strong)' }}>•</span>
                  <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>{f.aum}</span>
                  <span style={{ fontSize: 11, color: 'var(--border-strong)' }}>•</span>
                  <span style={{ display: 'flex', gap: 1 }}>{Array(f.rating).fill(0).map((_, i) => <Star key={i} size={9} fill="#F59E0B" color="#F59E0B" />)}</span>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#10B981', fontFamily: 'var(--mono)' }}>1Y {f.ret1}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--mono)' }}>3Y {f.ret3}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-2)', fontFamily: 'var(--mono)' }}>5Y {f.ret5}</span>
                </div>
              </div>
              <ChevronRight size={16} color="var(--text-3)" style={{ marginTop: 8, flexShrink: 0 }} />
            </div>
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  )
}

/* ═══ Step 1: Configure SIP ═══ */
function ConfigureSIP({ fund, config, setConfig, onNext }) {
  const amounts = [500, 1000, 2000, 5000, 10000, 25000, 50000]
  const dates = [1, 5, 10, 15, 20, 25]

  return (
    <motion.div {...fade}>
      {/* Fund card */}
      <div style={{ padding: '16px', borderRadius: 16, background: '#0F172A', color: '#fff', marginBottom: 20 }}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{fund.name}</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, background: 'rgba(255,255,255,0.1)', fontWeight: 600 }}>{fund.cat}</span>
          <span style={{ display: 'flex', gap: 1, alignItems: 'center' }}>{Array(fund.rating).fill(0).map((_, i) => <Star key={i} size={9} fill="#F59E0B" color="#F59E0B" />)}</span>
          <span style={{ fontSize: 9, padding: '2px 8px', borderRadius: 4, background: `${riskColor(fund.risk)}30`,
            color: riskColor(fund.risk), fontWeight: 800, letterSpacing: 0.5, textTransform: 'uppercase' }}>{fund.risk}</span>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          {[{ l: '1Y', v: fund.ret1, c: '#10B981' }, { l: '3Y', v: fund.ret3, c: '#3B82F6' }, { l: '5Y', v: fund.ret5, c: '#8B5CF6' }].map(r => (
            <div key={r.l}>
              <div style={{ fontSize: 10, opacity: 0.4, fontWeight: 600, marginBottom: 2 }}>{r.l}</div>
              <div style={{ fontSize: 16, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -0.5, color: r.c }}>{r.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Amount */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8, paddingLeft: 2 }}>
        <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>MONTHLY SIP AMOUNT</span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
        {amounts.map(a => (
          <motion.button key={a} whileTap={{ scale: 0.95 }} onClick={() => setConfig({ ...config, amount: a })}
            style={{ padding: '8px 14px', borderRadius: 10,
              border: config.amount === a ? '1.5px solid #0F172A' : '1px solid var(--border)',
              background: config.amount === a ? '#0F172A' : 'var(--card)',
              fontSize: 13, fontWeight: 700, cursor: 'pointer',
              color: config.amount === a ? '#fff' : 'var(--text)', transition: 'all 0.2s' }}>
            {fmt(a)}
          </motion.button>
        ))}
      </div>
      <div style={{ position: 'relative', marginBottom: 22 }}>
        <span style={{ position: 'absolute', left: 14, top: 12, fontSize: 14, fontWeight: 700, color: 'var(--text-3)' }}>₹</span>
        <input type="number" value={config.amount} onChange={e => setConfig({ ...config, amount: Math.max(fund.minSIP, +e.target.value) })}
          style={{ width: '100%', padding: '12px 14px 12px 30px', borderRadius: 12, border: '1px solid var(--border)',
            fontSize: 18, fontWeight: 800, outline: 'none', boxSizing: 'border-box', fontFamily: 'var(--mono)',
            background: 'var(--card)', color: 'var(--text)' }} />
        <span style={{ position: 'absolute', right: 14, top: 15, fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>Min: {fmt(fund.minSIP)}</span>
      </div>

      {/* SIP Date */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8, paddingLeft: 2 }}>
        <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>SIP DATE</span>
      </div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 22 }}>
        {dates.map(d => (
          <motion.button key={d} whileTap={{ scale: 0.95 }} onClick={() => setConfig({ ...config, date: d })}
            style={{ flex: 1, padding: '10px 0', borderRadius: 10, textAlign: 'center',
              border: config.date === d ? '1.5px solid #0F172A' : '1px solid var(--border)',
              background: config.date === d ? '#0F172A' : 'var(--card)',
              fontSize: 13, fontWeight: 700, cursor: 'pointer',
              color: config.date === d ? '#fff' : 'var(--text)', transition: 'all 0.2s' }}>
            {d}
          </motion.button>
        ))}
      </div>

      {/* Bank */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8, paddingLeft: 2 }}>
        <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>DEBIT FROM</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '13px 14px', borderRadius: 14,
        border: '1.5px solid #0F172A', background: 'var(--card)', marginBottom: 22 }}>
        <span style={{ fontSize: 18 }}>🏦</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>HDFC Bank</div>
          <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>Savings — XXXX-4521</div>
        </div>
        <CheckCircle2 size={16} color="#0F172A" />
      </div>

      {/* Projection */}
      {config.amount > 0 && (
        <div style={{ padding: '14px 16px', borderRadius: 14, background: 'var(--card-3)', border: '1px solid var(--border)', marginBottom: 20 }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--text-3)', letterSpacing: 1, marginBottom: 10, textTransform: 'uppercase' }}>WEALTH PROJECTION</div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {[3, 5, 10].map(y => {
              const r = parseFloat(fund.ret3) / 100 / 12
              const n = y * 12
              const fv = Math.round(config.amount * ((Math.pow(1 + r, n) - 1) / r) * (1 + r))
              return (
                <div key={y} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 10, color: 'var(--text-3)', marginBottom: 3, fontWeight: 600 }}>{y} Years</div>
                  <div style={{ fontSize: 16, fontWeight: 900, fontFamily: 'var(--mono)', color: '#10B981', letterSpacing: -0.5 }}>{fmt(fv)}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 500 }}>Invest: {fmt(config.amount * y * 12)}</div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <motion.button whileTap={{ scale: 0.97 }} onClick={onNext}
        style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
          fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        Review & Start SIP <ArrowRight size={16} />
      </motion.button>
    </motion.div>
  )
}

/* ═══ Step 2: Mandate + Confirm ═══ */
function MandateConfirm({ fund, config, onDone }) {
  const [mandateStep, setMandateStep] = useState(0)
  const [otp, setOtp] = useState('')

  const startMandate = async () => {
    setMandateStep(1)
    await new Promise(r => setTimeout(r, 2000))
    setMandateStep(2)
  }

  const verifyOtp = async () => {
    setMandateStep(3)
    await new Promise(r => setTimeout(r, 1500))
    onDone()
  }

  return (
    <motion.div {...fade}>
      <AnimatePresence mode="wait">
        {mandateStep === 0 && (
          <motion.div key="review" {...fade}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 14, paddingLeft: 2 }}>
              <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />
              <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>CONFIRM SIP SETUP</span>
            </div>
            <div style={{ padding: '16px', borderRadius: 16, background: 'var(--card)', border: '1px solid var(--border)', marginBottom: 16 }}>
              {[
                { label: 'Fund', value: fund.name },
                { label: 'SIP Amount', value: fmt(config.amount) + '/mo' },
                { label: 'SIP Date', value: `${config.date}th of every month` },
                { label: 'Bank Account', value: 'HDFC Bank XXXX-4521' },
                { label: 'First Debit', value: `${config.date} ${new Date().toLocaleString('en', { month: 'short', year: 'numeric' })}` },
                { label: 'Mandate', value: 'e-NACH (auto-debit)' },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0',
                  borderBottom: i < 5 ? '1px solid var(--border-light)' : 'none' }}>
                  <span style={{ fontSize: 13, color: 'var(--text-2)', fontWeight: 500 }}>{r.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, textAlign: 'right', maxWidth: '60%', color: 'var(--text)', fontFamily: r.label === 'SIP Amount' ? 'var(--mono)' : 'inherit' }}>{r.value}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 10,
              background: 'var(--card-3)', marginBottom: 18 }}>
              <Shield size={14} color="var(--text-2)" />
              <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-2)' }}>SEBI-registered BSE StAR MF platform • Mandate auto-renews annually</span>
            </div>

            <motion.button whileTap={{ scale: 0.97 }} onClick={startMandate}
              style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
                fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <CreditCard size={16} /> Setup e-NACH Mandate
            </motion.button>
          </motion.div>
        )}

        {mandateStep === 1 && (
          <motion.div key="nach" {...fade} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '40vh', gap: 20 }}>
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
              style={{ width: 56, height: 56, borderRadius: '50%', border: '3px solid var(--border)', borderTopColor: '#0F172A' }} />
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 4, color: 'var(--text)' }}>Setting up e-NACH...</h3>
              <p style={{ color: 'var(--text-3)', fontSize: 13, fontWeight: 500 }}>Connecting to HDFC Bank for mandate registration</p>
            </div>
          </motion.div>
        )}

        {mandateStep === 2 && (
          <motion.div key="otp" {...fade} style={{ textAlign: 'center' }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--card-3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
              <Shield size={24} color="var(--text)" />
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 900, marginBottom: 6, letterSpacing: -0.8, color: 'var(--text)' }}>Verify OTP</h3>
            <p style={{ color: 'var(--text-3)', fontSize: 13, marginBottom: 22, fontWeight: 500 }}>Enter OTP sent to XXXX-XX89 linked to HDFC Bank</p>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 22 }}>
              {[0, 1, 2, 3, 4, 5].map(i => (
                <input key={i} maxLength={1} value={otp[i] || ''} readOnly
                  style={{ width: 42, height: 50, borderRadius: 12, border: '1px solid var(--border)', textAlign: 'center',
                    fontSize: 20, fontWeight: 700, fontFamily: 'var(--mono)', outline: 'none', background: 'var(--card)', color: 'var(--text)' }} />
              ))}
            </div>
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => setOtp('847295')}
              style={{ padding: '10px 20px', borderRadius: 10, border: '1px solid var(--border)',
                background: 'var(--card)', fontSize: 13, fontWeight: 700, cursor: 'pointer', marginBottom: 22, color: 'var(--text)' }}>
              Auto-fill OTP (Demo)
            </motion.button>
            <motion.button whileTap={{ scale: 0.97 }} onClick={verifyOtp} disabled={otp.length < 6}
              style={{ width: '100%', padding: '16px 0', borderRadius: 14,
                background: otp.length >= 6 ? '#0F172A' : 'var(--border-strong)',
                color: '#fff', fontSize: 15, fontWeight: 700, border: 'none', cursor: otp.length >= 6 ? 'pointer' : 'default' }}>
              Verify & Activate SIP
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ═══ Step 3: Success ═══ */
function SIPSuccess({ fund, config, onDone }) {
  return (
    <motion.div {...fade} style={{ textAlign: 'center', paddingTop: 40 }}>
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        style={{ fontSize: 56, marginBottom: 16 }}>🚀</motion.div>
      <h2 style={{ fontSize: 28, fontWeight: 900, letterSpacing: -1.2, marginBottom: 6, color: 'var(--text)' }}>
        SIP Activated<span style={{ color: '#F97316' }}>!</span>
      </h2>
      <p style={{ color: 'var(--text-3)', fontSize: 14, marginBottom: 24, lineHeight: 1.5, fontWeight: 500 }}>
        {fmt(config.amount)}/mo in {fund.name}<br />
        First debit: {config.date}th {new Date().toLocaleString('en', { month: 'short' })}
      </p>

      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 28, flexWrap: 'wrap' }}>
        <span style={{ padding: '5px 10px', borderRadius: 6, background: '#10B981', color: '#fff', fontSize: 11, fontWeight: 800, letterSpacing: 0.5 }}>+200 PTS</span>
        <span style={{ padding: '5px 10px', borderRadius: 6, background: '#0F172A', color: '#fff', fontSize: 11, fontWeight: 800, letterSpacing: 0.5 }}>🏅 SIP STARTER</span>
        <span style={{ padding: '5px 10px', borderRadius: 6, background: '#F59E0B', color: '#fff', fontSize: 11, fontWeight: 800, letterSpacing: 0.5 }}>📊 e-NACH</span>
      </div>

      {/* What's next */}
      <div style={{ textAlign: 'left', padding: '14px 16px', borderRadius: 14, background: 'var(--card)', border: '1px solid var(--border)', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10, paddingLeft: 2 }}>
          <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />
          <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>WHAT'S NEXT</span>
        </div>
        {[
          { emoji: '📈', text: 'Track performance on your Money dashboard' },
          { emoji: '🔄', text: 'SIP will auto-debit every month' },
          { emoji: '🎯', text: 'Link this SIP to a goal for tracking' },
          { emoji: '⬆️', text: 'Step-up SIP annually for better wealth creation' },
        ].map((t, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, padding: '7px 0', alignItems: 'center' }}>
            <span style={{ fontSize: 15 }}>{t.emoji}</span>
            <span style={{ fontSize: 12, color: 'var(--text)', fontWeight: 500 }}>{t.text}</span>
          </div>
        ))}
      </div>

      <motion.button whileTap={{ scale: 0.97 }} onClick={onDone}
        style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
          fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer' }}>
        Back to Dashboard
      </motion.button>
    </motion.div>
  )
}

/* ═══ MAIN ═══ */
export default function SIPSetup() {
  const navigate = useNavigate()
  const location = useLocation()
  const [step, setStep] = useState(0)
  const [fund, setFund] = useState(location.state?.fund || null)
  const [config, setConfig] = useState({ amount: 5000, date: 5 })
  const [done, setDone] = useState(false)

  const selectFund = (f) => {
    setFund(f)
    setConfig({ ...config, amount: Math.max(f.minSIP, config.amount) })
    setStep(1)
  }

  const steps = ['Select Fund', 'Configure', 'Mandate']

  return (
    <FlowShell
      title={done ? 'SIP Active' : 'Start SIP'}
      subtitle="BSE StAR MF Platform"
      icon={TrendingUp}
      steps={!done && step < 3 ? steps : []}
      step={step}
      showSteps={!done && step < 3}
      onBack={() => {
        if (done) navigate('/overview')
        else if (step > 0) setStep(step - 1)
        else navigate(-1)
      }}
    >
        <AnimatePresence mode="wait">
          {step === 0 && !fund && <FundBrowser key="browse" onSelect={selectFund} />}
          {step === 1 && fund && <ConfigureSIP key="config" fund={fund} config={config} setConfig={setConfig} onNext={() => setStep(2)} />}
          {step === 2 && !done && <MandateConfirm key="mandate" fund={fund} config={config} onDone={() => setDone(true)} />}
          {done && <SIPSuccess key="success" fund={fund} config={config} onDone={() => navigate('/overview')} />}
        </AnimatePresence>
    </FlowShell>
  )
}