import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ChevronRight, AlertTriangle, TrendingUp, FileText, Shield, Sparkles, ChevronDown, ChevronUp, Calculator } from 'lucide-react'
import { stagger, FlowShell } from '../components/UI'
import { setString } from '../utils/storage'

const ease = [0.25, 0.1, 0.25, 1]
const fade = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.45, ease } }

/* ═══ Step 0: Tax Overview ═══ */
function TaxOverview({ onNext }) {
  return (
    <motion.div {...fade}>
      {/* Hero card */}
      <div style={{ padding: '22px 20px', borderRadius: 16, background: '#0F172A', color: '#fff', marginBottom: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.35, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10 }}>FY 2024-25 TAX SUMMARY</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 16 }}>
          <span style={{ fontSize: 36, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -1.5 }}>₹2,84,500</span>
          <span style={{ fontSize: 13, opacity: 0.4, fontWeight: 500 }}>estimated tax</span>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {[
            { label: 'Taxable Income', val: '₹14.2L', color: '#F59E0B' },
            { label: 'Deductions', val: '₹1.16L', color: '#10B981' },
            { label: 'Savings Gap', val: '₹33.6K', color: '#EF4444' },
          ].map((m, i) => (
            <div key={i} style={{ flex: 1, padding: '8px 0' }}>
              <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.35, letterSpacing: 0.5, marginBottom: 3 }}>{m.label}</div>
              <div style={{ fontSize: 17, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -0.5, color: m.color }}>{m.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Regime comparison */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10, paddingLeft: 2 }}>
        <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>REGIME COMPARISON</span>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        <div style={{ flex: 1, padding: '14px 12px', borderRadius: 14, border: '1.5px solid #10B981', background: '#ECFDF5' }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: '#065F46', letterSpacing: 1, marginBottom: 4, textTransform: 'uppercase' }}>OLD REGIME</div>
          <div style={{ fontSize: 22, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -0.8, color: '#065F46' }}>₹2,84,500</div>
          <div style={{ fontSize: 11, color: '#065F46', marginTop: 4, display: 'flex', alignItems: 'center', gap: 3, fontWeight: 700 }}>
            <CheckCircle2 size={12} /> Recommended
          </div>
        </div>
        <div style={{ flex: 1, padding: '14px 12px', borderRadius: 14, border: '1px solid var(--border)', background: 'var(--card)' }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--text-3)', letterSpacing: 1, marginBottom: 4, textTransform: 'uppercase' }}>NEW REGIME</div>
          <div style={{ fontSize: 22, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -0.8, color: 'var(--text)' }}>₹3,18,100</div>
          <div style={{ fontSize: 11, color: '#EF4444', marginTop: 4, fontWeight: 700 }}>₹33,600 more tax</div>
        </div>
      </div>

      {/* Issues found */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10, paddingLeft: 2 }}>
        <span style={{ width: 6, height: 6, background: '#EF4444', flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>ISSUES FOUND</span>
      </div>
      <motion.div variants={stagger.container} initial="hidden" animate="show" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {[
          { emoji: '⚠️', title: '80C gap — ₹33,600 unclaimed', desc: 'ELSS or PPF can fill this before March 31', color: '#F59E0B', bg: '#FFFBEB' },
          { emoji: '🏥', title: '80D — Super top-up missing', desc: 'Health premium qualifies for ₹25K deduction', color: '#EF4444', bg: '#FEF2F2' },
          { emoji: '💰', title: 'NPS 80CCD(1B) — ₹50K unused', desc: 'Additional ₹50K deduction for NPS', color: '#8B5CF6', bg: '#EDE9FE' },
        ].map((item, i) => (
          <motion.div key={i} variants={stagger.item}
            style={{ display: 'flex', gap: 10, padding: '12px 14px', borderRadius: 12, background: item.bg, border: `1px solid ${item.color}20` }}>
            <span style={{ fontSize: 18 }}>{item.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: item.color }}>{item.title}</div>
              <div style={{ fontSize: 12, color: item.color, opacity: 0.7, fontWeight: 500 }}>{item.desc}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.button whileTap={{ scale: 0.97 }} onClick={onNext}
        style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
          fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer', marginTop: 20,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        Optimize My Taxes <TrendingUp size={16} />
      </motion.button>
    </motion.div>
  )
}

/* ═══ Step 1: Deductions Checklist ═══ */
function DeductionChecklist({ onNext }) {
  const [expanded, setExpanded] = useState('80c')
  const sections = [
    { id: '80c', label: '80C — Tax Savings Investments', limit: '₹1.5L', used: '₹1,16,400', gap: '₹33,600',
      items: [
        { label: 'EPF (Employer)', amount: '₹46,800', done: true },
        { label: 'ELSS SIP — Mirae Asset Tax Saver', amount: '₹36,000', done: true },
        { label: 'Life Insurance Premium', amount: '₹18,000', done: true },
        { label: 'PPF Contribution', amount: '₹15,600', done: true },
        { label: 'ELSS Lump Sum — Fill gap', amount: '₹33,600', done: false, action: true },
      ] },
    { id: '80d', label: '80D — Health Insurance', limit: '₹75K', used: '₹25,000', gap: '₹50,000',
      items: [
        { label: 'Health Insurance Premium', amount: '₹25,000', done: true },
        { label: 'Super Top-up — ₹25K more', amount: '₹25,000', done: false, action: true },
        { label: 'Parents Health (60+)', amount: '₹50,000', done: false, action: true },
      ] },
    { id: '80ccd', label: '80CCD(1B) — NPS', limit: '₹50K', used: '₹0', gap: '₹50,000',
      items: [{ label: 'NPS Contribution', amount: '₹50,000', done: false, action: true }] },
    { id: '24b', label: 'Section 24(b) — Home Loan', limit: '₹2L', used: '₹1,80,000', gap: '₹20,000',
      items: [{ label: 'Home Loan Interest (HDFC)', amount: '₹1,80,000', done: true }] },
    { id: 'hra', label: 'HRA — Rent Allowance', limit: 'Varies', used: '₹3,60,000', gap: '—',
      items: [{ label: 'Monthly rent receipts', amount: '₹30K/mo', done: true }] },
  ]
  const [claimed, setClaimed] = useState([])

  return (
    <motion.div {...fade}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 12,
        background: 'linear-gradient(165deg, #ECFDF5 0%, #D1FAE5 100%)', marginBottom: 20, border: '1px solid #D1FAE520' }}>
        <Calculator size={18} color="#065F46" />
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#065F46' }}>Total potential savings: ₹41,080</div>
          <div style={{ fontSize: 11, color: '#065F46', opacity: 0.7, fontWeight: 500 }}>By claiming all unclaimed deductions</div>
        </div>
      </div>

      {sections.map(s => {
        const isOpen = expanded === s.id
        const pct = ((parseInt(s.used.replace(/[₹,]/g, '')) / parseInt(s.limit.replace(/[₹KL,]/g, '').replace('.', ''))) * 100) || 0
        return (
          <div key={s.id} style={{ marginBottom: 8, borderRadius: 14, border: '1px solid var(--border)', overflow: 'hidden', background: 'var(--card)' }}>
            <motion.button whileTap={{ scale: 0.99 }} onClick={() => setExpanded(isOpen ? null : s.id)}
              style={{ width: '100%', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', border: 'none', background: 'none' }}>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 3 }}>{s.label}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-2)' }}>
                  <span>Used: {s.used}</span><span>•</span><span>Limit: {s.limit}</span>
                  {s.gap !== '—' && <span style={{ color: '#F59E0B', fontWeight: 700 }}>Gap: {s.gap}</span>}
                </div>
              </div>
              {isOpen ? <ChevronUp size={16} color="var(--text-3)" /> : <ChevronDown size={16} color="var(--text-3)" />}
            </motion.button>
            <AnimatePresence>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }} style={{ padding: '0 16px 14px', borderTop: '1px solid var(--border-light)' }}>
                  <div style={{ height: 4, borderRadius: 2, background: 'var(--card-3)', marginTop: 10, marginBottom: 12, overflow: 'hidden' }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(pct, 100)}%` }}
                      transition={{ duration: 0.6, ease }}
                      style={{ height: '100%', borderRadius: 2, background: pct >= 90 ? '#10B981' : pct >= 50 ? '#F59E0B' : '#EF4444' }} />
                  </div>
                  {s.items.map((it, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0',
                      borderBottom: i < s.items.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                      {it.done ? <CheckCircle2 size={16} color="#10B981" /> : it.action ?
                        <motion.button whileTap={{ scale: 0.9 }}
                          onClick={() => !claimed.includes(`${s.id}-${i}`) && setClaimed([...claimed, `${s.id}-${i}`])}
                          style={{ width: 16, height: 16, borderRadius: '50%', border: claimed.includes(`${s.id}-${i}`) ? 'none' : '2px solid #F59E0B',
                            background: claimed.includes(`${s.id}-${i}`) ? '#10B981' : 'none',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0, flexShrink: 0 }}>
                          {claimed.includes(`${s.id}-${i}`) && <CheckCircle2 size={16} color="#fff" />}
                        </motion.button>
                        : <div style={{ width: 16, height: 16, borderRadius: '50%', border: '1.5px solid var(--border-strong)', flexShrink: 0 }} />}
                      <span style={{ flex: 1, fontSize: 13, fontWeight: it.action ? 600 : 500, color: it.action && !claimed.includes(`${s.id}-${i}`) ? '#F59E0B' : 'var(--text)' }}>
                        {it.label} {it.action && !claimed.includes(`${s.id}-${i}`) && (
                          <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 4, background: '#FFFBEB', color: '#92400E', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5, marginLeft: 4 }}>ACTION</span>
                        )}
                      </span>
                      <span style={{ fontSize: 13, fontWeight: 600, fontFamily: 'var(--mono)', color: 'var(--text-2)' }}>{it.amount}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}

      <motion.button whileTap={{ scale: 0.97 }} onClick={onNext}
        style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
          fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer', marginTop: 12 }}>
        Continue to Filing
      </motion.button>
    </motion.div>
  )
}

/* ═══ Step 2: Income Sources ═══ */
function IncomeSources({ onNext }) {
  const sources = [
    { icon: '💼', label: 'Salary Income', source: 'TechCorp Pvt Ltd', amount: '₹18,00,000', form: 'Form 16', verified: true },
    { icon: '🏦', label: 'Interest Income', source: 'HDFC + FDs', amount: '₹68,400', form: 'Form 16A', verified: true },
    { icon: '📈', label: 'Capital Gains — Equity', source: 'Zerodha + Groww', amount: '₹1,24,500', form: 'Trade logs', verified: true },
    { icon: '🏠', label: 'Rental Income', source: 'HSR Layout flat', amount: '₹3,60,000', form: 'Rent agreement', verified: false },
    { icon: '💰', label: 'Dividend Income', source: 'Stock dividends', amount: '₹12,500', form: 'Form 26AS', verified: true },
    { icon: '🎯', label: 'Other Income', source: 'Freelance', amount: '₹0', form: '—', verified: true },
  ]

  return (
    <motion.div {...fade}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10, paddingLeft: 2 }}>
        <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>INCOME SOURCES</span>
      </div>
      <p style={{ color: 'var(--text-3)', fontSize: 13, marginBottom: 14, lineHeight: 1.5, fontWeight: 500 }}>Auto-fetched from Form 26AS, AIS, and linked accounts</p>

      {/* Total income */}
      <div style={{ padding: '16px 18px', borderRadius: 14, background: '#0F172A', color: '#fff', marginBottom: 14,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.35, letterSpacing: 1, textTransform: 'uppercase' }}>GROSS TOTAL INCOME</div>
          <div style={{ fontSize: 28, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -1.2 }}>₹23,65,400</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.35, letterSpacing: 1, textTransform: 'uppercase' }}>SOURCES</div>
          <div style={{ fontSize: 28, fontWeight: 900 }}>5</div>
        </div>
      </div>

      <motion.div variants={stagger.container} initial="hidden" animate="show"
        style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
        {sources.map((s, i) => (
          <motion.div key={i} variants={stagger.item}
            style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 14,
              background: 'var(--card)', border: '1px solid var(--border)' }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--card-3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{s.icon}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{s.label}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
                <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>{s.source}</span>
                {s.verified ? (
                  <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 4, background: '#ECFDF5', color: '#065F46', fontWeight: 800, letterSpacing: 0.5, textTransform: 'uppercase' }}>Verified</span>
                ) : (
                  <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 4, background: '#FFFBEB', color: '#92400E', fontWeight: 800, letterSpacing: 0.5, textTransform: 'uppercase' }}>Review</span>
                )}
              </div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700, fontFamily: 'var(--mono)', color: 'var(--text)', letterSpacing: -0.3 }}>{s.amount}</div>
              <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 500 }}>{s.form}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.button whileTap={{ scale: 0.97 }} onClick={onNext}
        style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
          fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer' }}>
        Confirm & Proceed
      </motion.button>
    </motion.div>
  )
}

/* ═══ Step 3: Filing Summary ═══ */
function FilingSummary({ onFile, onDone }) {
  const [filing, setFiling] = useState(false)
  const [filed, setFiled] = useState(false)

  const doFile = async () => {
    setFiling(true)
    await new Promise(r => setTimeout(r, 3000))
    setFiling(false)
    setFiled(true)
    onFile()
  }

  return (
    <motion.div {...fade}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 14, paddingLeft: 2 }}>
        <span style={{ width: 6, height: 6, background: 'var(--text)', flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: 1.5 }}>ITR FILING SUMMARY</span>
      </div>

      <div style={{ padding: 18, borderRadius: 16, background: 'var(--card)', border: '1px solid var(--border)', marginBottom: 14 }}>
        {[
          { label: 'Gross Income', val: '₹23,65,400' },
          { label: 'Standard Deduction', val: '-₹75,000' },
          { label: 'Section 80C', val: '-₹1,50,000' },
          { label: 'Section 80D', val: '-₹25,000' },
          { label: 'Section 24(b)', val: '-₹1,80,000' },
          { label: 'HRA Exemption', val: '-₹2,16,000' },
        ].map((r, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0',
            borderBottom: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: 13, color: 'var(--text-2)', fontWeight: 500 }}>{r.label}</span>
            <span style={{ fontSize: 13, fontWeight: 700, fontFamily: 'var(--mono)', letterSpacing: -0.3,
              color: r.val.startsWith('-') ? '#10B981' : 'var(--text)' }}>{r.val}</span>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 0', marginTop: 6, borderTop: '2px solid var(--text)' }}>
          <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)' }}>Total Tax Payable</span>
          <span style={{ fontSize: 20, fontWeight: 900, fontFamily: 'var(--mono)', letterSpacing: -0.8, color: '#EF4444' }}>₹2,84,500</span>
        </div>
      </div>

      {/* TDS */}
      <div style={{ padding: '12px 14px', borderRadius: 12, background: '#ECFDF5', border: '1px solid #D1FAE520', marginBottom: 10,
        display: 'flex', alignItems: 'center', gap: 10 }}>
        <CheckCircle2 size={18} color="#10B981" />
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#065F46' }}>TDS already deducted: ₹2,70,000</div>
          <div style={{ fontSize: 11, color: '#065F46', opacity: 0.7, fontWeight: 500 }}>Remaining self-assessment: ₹14,500</div>
        </div>
      </div>

      {/* ITR type */}
      <div style={{ padding: '12px 14px', borderRadius: 12, background: '#EFF6FF', border: '1px solid #BFDBFE30', marginBottom: 16,
        display: 'flex', alignItems: 'center', gap: 10 }}>
        <FileText size={18} color="#1E40AF" />
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#1E40AF' }}>ITR-2 Recommended</div>
          <div style={{ fontSize: 11, color: '#3B82F6', fontWeight: 500 }}>Salary + Capital Gains + Rental Income</div>
        </div>
      </div>

      {filed ? (
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          style={{ padding: 24, borderRadius: 16, background: 'linear-gradient(165deg, #ECFDF5 0%, #D1FAE5 100%)', textAlign: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 44, marginBottom: 10 }}>🎉</div>
          <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: -0.8, color: '#065F46', marginBottom: 4 }}>ITR Filed!</div>
          <div style={{ fontSize: 13, color: '#065F46', opacity: 0.7, fontWeight: 500, marginBottom: 12 }}>Acknowledgment: ITR-V/2025/XXXXXXXXX</div>
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
            <span style={{ padding: '5px 10px', borderRadius: 6, background: '#10B981', color: '#fff', fontSize: 11, fontWeight: 800, letterSpacing: 0.5 }}>+500 PTS</span>
            <span style={{ padding: '5px 10px', borderRadius: 6, background: '#0F172A', color: '#fff', fontSize: 11, fontWeight: 800, letterSpacing: 0.5 }}>🏅 TAX PRO</span>
          </div>
        </motion.div>
      ) : (
        <div style={{ display: 'flex', gap: 8 }}>
          <motion.button whileTap={{ scale: 0.97 }} onClick={onDone}
            style={{ flex: 1, padding: '16px 0', borderRadius: 14, background: 'var(--card)', color: 'var(--text)',
              fontSize: 14, fontWeight: 700, border: '1px solid var(--border)', cursor: 'pointer' }}>
            Ask Advisor
          </motion.button>
          <motion.button whileTap={{ scale: 0.97 }} onClick={doFile} disabled={filing}
            style={{ flex: 2, padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
              fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            {filing ? (
              <>
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                  style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.2)', borderTopColor: '#fff' }} />
                Filing...
              </>
            ) : (
              <><FileText size={16} /> File ITR Now</>
            )}
          </motion.button>
        </div>
      )}

      {filed && (
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} whileTap={{ scale: 0.97 }} onClick={onDone}
          style={{ width: '100%', padding: '16px 0', borderRadius: 14, background: '#0F172A', color: '#fff',
            fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer', marginTop: 8 }}>
          Back to Dashboard
        </motion.button>
      )}
    </motion.div>
  )
}

/* ═══ MAIN ═══ */
export default function TaxFiling() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const steps = ['Overview', 'Deductions', 'Income', 'File']

  return (
    <FlowShell
      title="Tax Filing"
      subtitle="FY 2024-25 • AY 2025-26"
      icon={Calculator}
      steps={steps}
      step={step}
      onBack={() => (step > 0 ? setStep(step - 1) : navigate(-1))}
    >
        <AnimatePresence mode="wait">
          {step === 0 && <TaxOverview key="overview" onNext={() => setStep(1)} />}
          {step === 1 && <DeductionChecklist key="deductions" onNext={() => setStep(2)} />}
          {step === 2 && <IncomeSources key="income" onNext={() => setStep(3)} />}
          {step === 3 && <FilingSummary key="file"
            onFile={() => setString('command_tax_filed', 'true')}
            onDone={() => navigate('/overview')} />}
        </AnimatePresence>
    </FlowShell>
  )
}