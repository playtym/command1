import { useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import { 
  ArrowUpRight, ArrowDownRight, PieChart, Activity, 
  TrendingUp, Shield, Globe, Zap, ChevronRight, ChevronDown, Sparkles, ArrowRight, Sliders, Play,
  Target, CheckCircle2, RotateCw, Info, AlertCircle, AlertTriangle
} from 'lucide-react'
import { Page, ScrollRow, stagger, SectionLabel, ListRow, ActionCard, FinancialStatTile } from '../components/UI'
import MoodGlyph, { moodFromSeed } from '../components/ui/MoodGlyph'
import { Sparkline, Donut, SegmentBar, Bar, Ring } from '../components/Charts'
import { StoryViewer } from '../components/StoryViewer'

/* ─── Data ─── */
const accounts = [
  {
    category: 'Banking',
    icon: '🏦',
    color: '#3B82F6',
    items: [
      { name: 'HDFC Bank', detail: 'Salary A/c + FD', value: 785000, holdings: '₹2.85L savings • ₹5L FD' },
      { name: 'SBI', detail: 'Savings + SGB', value: 665000, holdings: '₹1.15L savings • ₹5.5L Gold Bond' },
    ]
  },
  {
    category: 'Groww',
    icon: '📈',
    color: '#4F46E5',
    items: [
      { name: 'Mutual Funds', detail: '3 schemes • SIP ₹35k/mo', value: 3876000, ret: 35.2, holdings: 'PPFAS Flexi ₹18.2L • Quant Small ₹12.4L • HDFC Mid ₹8.1L' },
      { name: 'ETFs', detail: '5 ETFs', value: 180000, ret: 12.1, holdings: 'Nifty BeES • Gold BeES • Nifty Next 50 + 2 more' },
    ]
  },
  {
    category: 'Zerodha',
    icon: '💹',
    color: '#10B981',
    items: [
      { name: 'Stocks', detail: '12 stocks', value: 520000, ret: 18.4, holdings: 'Reliance • TCS • HDFC Bank • Infosys + 8 more' },
      { name: 'IPOs & Others', detail: '2 allotted', value: 100000, ret: 22.0, holdings: 'Swiggy IPO • Hyundai IPO' },
    ]
  },
  {
    category: 'NPS (NSDL)',
    icon: '🏛️',
    color: '#8B5CF6',
    items: [
      { name: 'Tier I', detail: 'Auto-choice aggressive', value: 170000, ret: 11.6, holdings: '75% equity • 15% corp bonds • 10% govt sec' },
    ]
  },
  {
    category: 'Insurance',
    icon: '🛡️',
    color: '#6366F1',
    items: [
      { name: 'HDFC Life', detail: 'Term Plan • ₹1Cr cover', value: null, holdings: 'Premium ₹12k/yr • Till age 60' },
      { name: 'Star Health', detail: 'Family Floater • ₹10L', value: null, holdings: 'Premium ₹18k/yr • 2 adults + 1 child' },
    ]
  },
  {
    category: 'Property',
    icon: '🏠',
    color: '#E11D48',
    items: [
      { name: '2BHK Pune', detail: 'Self-occupied', value: 5000000, holdings: 'Bought 2021 @ ₹42L • Current ₹50L est.' },
    ]
  },
  {
    category: 'Loans',
    icon: '💳',
    color: '#EF4444',
    items: [
      { name: 'HDFC Home Loan', detail: 'EMI ₹28k/mo • 18yr left', value: 1200000, holdings: 'Orig ₹35L • Rate 8.5% • Outstanding ₹12L' },
      { name: 'ICICI Credit Card', detail: 'Due 15th Mar', value: 45000, holdings: 'Amazon card • Limit ₹3L • Utilised 15%' },
    ]
  },
]

const totalAssets = 1404600 // ₹1.40Cr
const totalLiabilities = 1245000 // ₹12.45L
const netWorth = totalAssets - totalLiabilities // ~₹1.28Cr

const netWorthGrowth = [38, 40, 42, 44, 47, 50, 54, 57, 61, 65, 70, 73, 75]

const actionItems = [
  {
    id: 'rebalance',
    icon: Shield,
    color: '#EF4444', // RED
    bg: '#FEF2F2',
    title: 'Medium Term: 73% Equity',
    subtitle: 'High volatility risk detected.',
    visual: (
      <div style={{ width: '100%', padding: '4px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13, fontWeight: 700 }}>
          <span style={{ color: '#EF4444' }}>73% Equity</span>
          <span style={{ color: '#F87171' }}>27% Debt</span>
        </div>
        <SegmentBar segments={[{pct: 73, color: '#EF4444'}, {pct: 27, color: '#F87171'}]} h={14} />
      </div>
    ),
    impact: 'Move ₹1.2L to debt',
    benefit: 'Lock Gains',
    context: "My medium term bucket has 73% equity allocation against a target of 30%. Help me rebalance by moving ₹1.2L from high-risk equity to debt."
  },
  {
    id: 'insurance-gap',
    icon: Shield,
    color: '#7C3AED',
    bg: '#F5F3FF',
    title: 'No Term Insurance',
    subtitle: 'Massive exposure for dependents.',
    visual: (
      <div style={{ width: '100%', padding: '4px 0' }}>
         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13, fontWeight: 700, color: '#7C3AED' }}>
          <span>Coverage</span>
          <span>0%</span>
        </div>
        <Bar value={0} max={100} color="#7C3AED" track="rgba(124, 58, 237, 0.15)" h={14} />
      </div>
    ),
    impact: 'Get ₹1Cr cover @ ₹800/mo',
    benefit: 'Worth a Look',
    context: "I don't have any term insurance. I'm 32 with a ₹75L portfolio and dependents. What's the right term plan coverage and which provider should I pick?"
  }
]

const marketInsights = [
  {
    id: 'oil-spike-war',
    icon: AlertTriangle,
    color: '#EF4444', 
    bg: '#FEF2F2',
    title: 'Brent Crude Crosses $110',
    subtitle: 'Iran-US conflict threatens supply (Reuters).',
    statusLabel: 'HIGH RISK',
    visual: <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}><Sparkline data={[60, 65, 70, 85, 95, 105, 110, 115]} height={48} width={140} color="#EF4444" strokeW={3} /></div>,
    impact: 'FMCG & Paint sectors hit',
    benefit: 'Hedge with Energy',
    soWhat: 'Avoid oil-sensitive stocks. Energy funds surging.',
    context: 'With the Iran-US war disrupting the Strait of Hormuz, oil prices have spiked above $110/bbl (Source: Bloomberg, Mar 25). My portfolio has 15% FMCG exposure. Should I exit?'
  },
  {
    id: 'defense-rally',
    icon: TrendingUp,
    color: '#10B981',
    bg: '#ECFDF5',
    title: 'Defense Stocks Surge',
    subtitle: 'Global rearmament escalates (WSJ).',
    statusLabel: 'TAILWIND',
    visual: (
      <div style={{ width: '100%', padding: '4px 0' }}>
         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13, fontWeight: 700, color: '#10B981' }}>
          <span>Holdings</span>
          <span>12%</span>
        </div>
        <Bar value={12} max={100} color="#10B981" track="rgba(16, 185, 129, 0.15)" h={14} />
      </div>
    ),
    impact: 'HAL, BEL hit upper circuits',
    benefit: 'Hold Defense',
    soWhat: 'Indian defense manufacturing seeing record inflows.',
    context: 'Global defense contractors and Indian defense stocks (HAL, BEL) are rallying amid the US-Iran escalation (Source: Economic Times). Should I book profits or ride the trend?'
  },
  {
    id: 'gold-safe-haven',
    icon: Shield,
    color: '#D97706',
    bg: '#FFFBEB',
    title: 'Gold Hits Record High',
    subtitle: 'Flight to safety accelerates (FT).',
    statusLabel: 'OPPORTUNITY',
    visual: <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}><Sparkline data={[5, 7, 8, 12, 15, 18, 22, 25]} height={48} width={140} color="#D97706" strokeW={3} /></div>,
    impact: 'SGBs yielding strong returns',
    benefit: 'Hold Gold',
    soWhat: 'Do not liquidate gold hedges during geopolitical crisis.',
    context: 'Investors are piling into Gold as a safe haven amid Middle East war fears (Source: Financial Times). My SGBs are up 25%. Should I sell them?'
  },
]

/* ─── Flippable Card Wrapper ─── */
const cardStyle = {
  minWidth: 'calc(100% - 36px)',
  scrollSnapAlign: 'center',
  height: 'clamp(500px, 68vh, 600px)',
  perspective: 1200,
  borderRadius: 28,
}

const faceBase = {
  position: 'absolute',
  width: '100%',
  height: '100%',
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
  borderRadius: 28,
  padding: '18px',
  boxShadow: 'none',
  border: '1px solid rgba(0,0,0,0.14)',
  display: 'flex',
  flexDirection: 'column',
  fontFamily: 'var(--font-body)',
  overflow: 'hidden',
}

const type = {
  display: 'var(--font-display)',
  body: 'var(--font-body)',
  mono: 'var(--font-mono)',
}

function FlipCard({ front, back, bg = '#FFFFFF' }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <div style={cardStyle} onClick={() => setFlipped(f => !f)}>
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, type: 'spring', stiffness: 260, damping: 20 }}
        style={{ width: '100%', height: '100%', position: 'relative', transformStyle: 'preserve-3d', cursor: 'pointer' }}
      >
        {/* Front */}
        <div style={{ ...faceBase, background: '#FFFFFF', color: '#0F172A' }}>
          <div style={{
            background: bg,
            borderRadius: 28,
            border: '1px solid rgba(0,0,0,0.12)',
            padding: '24px 20px',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            overflow: 'auto',
            scrollbarWidth: 'none',
          }}>
            {front}
          </div>
        </div>
        {/* Back */}
        <div style={{ ...faceBase, background: '#FFFFFF', color: '#0F172A', transform: 'rotateY(180deg)' }}>
          <div style={{
            background: bg,
            borderRadius: 28,
            border: '1px solid rgba(0,0,0,0.12)',
            padding: '24px 20px',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            overflow: 'auto',
            scrollbarWidth: 'none',
          }}>
            {back}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

/* ─── Risk Levels for What-If Simulator ─── */
const riskLevels = [
  { label: 'Safe', detail: 'FDs & Debt Funds', rate: 7, color: '#10B981', examples: 'SBI FD, HDFC Short Term Debt, Liquid Funds', volatility: 'Very Low', historical: '6-8% avg over 10 yrs' },
  { label: 'Balanced', detail: 'Hybrid & Large Cap', rate: 11, color: '#3B82F6', examples: 'HDFC Balanced Advantage, Nifty 50 Index', volatility: 'Moderate', historical: '10-12% avg over 10 yrs' },
  { label: 'Growth', detail: 'Diversified Equity', rate: 14, color: '#8B5CF6', examples: 'PPFAS Flexi Cap, UTI Flexi Cap, Nifty Next 50', volatility: 'Medium-High', historical: '12-16% avg over 10 yrs' },
  { label: 'Aggressive', detail: 'Mid & Small Cap', rate: 18, color: '#F59E0B', examples: 'Quant Small Cap, Nippon Mid Cap, Axis Small Cap', volatility: 'High', historical: '15-20% avg over 10 yrs' },
  { label: 'Max Risk', detail: 'Sectoral & Thematic', rate: 22, color: '#EF4444', examples: 'Quant Infra, ICICI Tech, Sectoral Bets', volatility: 'Very High', historical: '18-25% but highly variable' },
]

/* ─── What-If Simulator ─── */
function WhatIfSimulator({ navigate, fullScreen = false }) {
  const [sipAmount, setSipAmount] = useState(35) // in thousands
  const [years, setYears] = useState(10)
  const [riskIdx, setRiskIdx] = useState(2) // Growth by default
  const [flipped, setFlipped] = useState(false)

  const risk = riskLevels[riskIdx]
  const returnRate = risk.rate

  const projection = useMemo(() => {
    const monthly = sipAmount * 1000
    const r = returnRate / 100 / 12
    const n = years * 12
    const futureValue = monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r)
    const invested = monthly * n
    const gains = futureValue - invested
    return { futureValue, invested, gains }
  }, [sipAmount, years, returnRate])

  const formatLakhs = (v) => v >= 10000000 ? `₹${(v / 10000000).toFixed(1)}Cr` : `₹${(v / 100000).toFixed(1)}L`

  // Projections across all risk levels for comparison
  const allProjections = useMemo(() => {
    return riskLevels.map(rl => {
      const monthly = sipAmount * 1000
      const r = rl.rate / 100 / 12
      const n = years * 12
      const fv = monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r)
      return { ...rl, fv }
    })
  }, [sipAmount, years])

  const maxFv = Math.max(...allProjections.map(p => p.fv))

  // What changes vs current 35k
  const currentProjection = useMemo(() => {
    const r = 14 / 100 / 12
    const n = 10 * 12
    return 35000 * ((Math.pow(1 + r, n) - 1) / r) * (1 + r)
  }, [])
  const diff = projection.futureValue - currentProjection

  return (
    <div style={{ 
      ...(fullScreen ? { width: '100%', height: 'calc(100vh - 120px)', minHeight: 600, borderRadius: 28, perspective: 1200 } : cardStyle), 
      background: '#EEF7EA' 
    }}
      onClick={(e) => e.stopPropagation()}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, type: 'spring', stiffness: 260, damping: 20 }}
        style={{ width: '100%', height: '100%', position: 'relative', transformStyle: 'preserve-3d' }}
      >
        {/* ═══ FRONT: Simulator ═══ */}
        <div style={{
          ...faceBase,
          background: '#EEF7EA',
          color: '#0F172A',
        }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: 1.2, background: '#DFF0D8', padding: '9px 14px', borderRadius: 100, display: 'flex', alignItems: 'center', gap: 6, border: '1px solid rgba(15,23,42,0.12)' }}>
              <Sliders size={14} /> What-If Simulator
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); setFlipped(true) }}
              style={{ background: '#FFFFFF', border: '1px solid rgba(15,23,42,0.12)', borderRadius: 100, padding: '6px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 800, color: '#0F172A', marginTop: 2 }}
            >
              <Info size={12} /> RISK DETAILS
            </button>
          </div>

          {/* Projection Result */}
          <div style={{ marginBottom: 14, background: '#FFFFFF', border: '1px solid rgba(15,23,42,0.12)', borderRadius: 18, padding: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Projected Corpus</div>
            <motion.h4
              key={projection.futureValue}
              initial={{ scale: 1.03, color: '#059669' }}
              animate={{ scale: 1, color: '#0F172A' }}
              transition={{ duration: 0.3 }}
              style={{ fontSize: 38, fontWeight: 900, letterSpacing: -1.3, lineHeight: 1.0 }}
            >
              {formatLakhs(projection.futureValue)}
            </motion.h4>
            <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>
                <span style={{ color: '#0F172A', fontWeight: 800 }}>Invested</span> {formatLakhs(projection.invested)}
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>
                <span style={{ color: '#10B981', fontWeight: 800 }}>Gains</span> {formatLakhs(projection.gains)}
              </div>
            </div>
            {diff !== 0 && (
              <motion.div
                key={diff}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  marginTop: 8, display: 'inline-flex',
                  background: diff > 0 ? '#DFF7E7' : '#FDE8E8',
                  color: diff > 0 ? '#059669' : '#DC2626',
                  padding: '5px 12px', borderRadius: 100,
                  fontSize: 12, fontWeight: 800,
                }}
              >
                {diff > 0 ? '↑' : '↓'} {formatLakhs(Math.abs(diff))} vs current plan
              </motion.div>
            )}
          </div>

          {/* Sliders */}
          <section style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* SIP Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#1E293B' }}>Monthly SIP</span>
                <span style={{ fontSize: 14, fontWeight: 900, color: '#0284C7', fontFamily: 'var(--mono)' }}>₹{sipAmount}k</span>
              </div>
              <input type="range" min={5} max={100} step={5} value={sipAmount}
                onChange={(e) => setSipAmount(+e.target.value)}
                style={{ width: '100%', accentColor: '#0284C7', height: 6 }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#64748B', fontWeight: 600 }}>
                <span>₹5k</span><span>₹100k</span>
              </div>
            </div>

            {/* Years Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#1E293B' }}>Time Horizon</span>
                <span style={{ fontSize: 14, fontWeight: 900, color: '#0284C7', fontFamily: 'var(--mono)' }}>{years} years</span>
              </div>
              <input type="range" min={1} max={30} step={1} value={years}
                onChange={(e) => setYears(+e.target.value)}
                style={{ width: '100%', accentColor: '#0284C7', height: 6 }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#64748B', fontWeight: 600 }}>
                <span>1 yr</span><span>30 yrs</span>
              </div>
            </div>

            {/* Risk Level Selector */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#1E293B' }}>Risk Appetite</span>
                <span style={{ fontSize: 12, fontWeight: 900, color: risk.color }}>{risk.label} · {risk.rate}%</span>
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                {riskLevels.map((rl, i) => (
                  <button
                    key={rl.label}
                    onClick={(e) => { e.stopPropagation(); setRiskIdx(i) }}
                    style={{
                      flex: 1, padding: '8px 2px', borderRadius: 12, border: '1px solid rgba(15,23,42,0.1)', cursor: 'pointer',
                      background: i === riskIdx ? rl.color : '#FFFFFF',
                      color: i === riskIdx ? 'white' : '#475569',
                      fontSize: 12, fontWeight: 800, letterSpacing: -0.2,
                      transition: 'all 0.2s',
                      boxShadow: 'none',
                    }}
                  >
                    {rl.label}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#475569', marginTop: 6, textAlign: 'center' }}>
                {risk.detail}
              </div>
            </div>
          </section>

          {/* CTA */}
          <div style={{ marginTop: 'auto', paddingTop: 10 }}>
            <button
              onClick={(e) => { e.stopPropagation(); navigate('/advisor', { state: { initialQuery: `I want to explore investing ₹${sipAmount}k/month for ${years} years with a ${risk.label} risk profile (${risk.detail}, ~${returnRate}% expected return). That projects to ${formatLakhs(projection.futureValue)}. Help me pick the right funds and build this plan.` } }) }}
              style={{ width: '100%', padding: '14px 18px', borderRadius: 28, background: '#44B368', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid rgba(15,23,42,0.12)', cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <span style={{ fontSize: 12, opacity: 0.82, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 2 }}>I want to</span>
                <span style={{ fontSize: 15, fontWeight: 800, letterSpacing: -0.3 }}>Build This Plan</span>
              </div>
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'white', color: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Play size={18} strokeWidth={3} />
              </div>
            </button>
          </div>
        </div>

        {/* ═══ BACK: Risk Breakdown ═══ */}
        <div style={{
          ...faceBase,
          background: '#F8F4E8',
          color: '#0F172A',
          transform: 'rotateY(180deg)',
        }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: 1.2, background: '#FFF7E2', padding: '9px 14px', borderRadius: 100, display: 'flex', alignItems: 'center', gap: 6, border: '1px solid rgba(15,23,42,0.12)' }}>
              <Info size={14} /> Risk Breakdown
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); setFlipped(false) }}
              style={{ background: '#FFFFFF', border: '1px solid rgba(15,23,42,0.12)', borderRadius: 100, padding: '6px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 800, color: '#0F172A', marginTop: 2 }}
            >
              <RotateCw size={12} /> BACK
            </button>
          </div>

          {/* Selected Risk Detail */}
          <div style={{ background: `${risk.color}10`, border: `1px solid ${risk.color}20`, borderRadius: 16, padding: 14, marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <div style={{ width: 32, height: 32, borderRadius: 10, background: risk.color, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 900 }}>
                {riskIdx + 1}
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 900, color: '#0F172A' }}>{risk.label} — {risk.detail}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>Volatility: {risk.volatility}</div>
              </div>
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#1E293B', lineHeight: 1.5 }}>
              <span style={{ fontWeight: 800 }}>Typical funds:</span> {risk.examples}
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: risk.color, marginTop: 6 }}>
              {risk.historical}
            </div>
          </div>

          {/* All Risk Levels Comparison */}
          <div style={{ fontSize: 12, fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>
            Projection at ₹{sipAmount}k/mo × {years} yrs
          </div>
          <section style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, overflow: 'auto' }}>
            {allProjections.map((p, i) => (
              <div key={p.label} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '8px 12px', borderRadius: 12,
                background: i === riskIdx ? `${p.color}12` : 'rgba(255,255,255,0.4)',
                border: i === riskIdx ? `2px solid ${p.color}` : '2px solid transparent',
              }}>
                <div style={{ width: 42, fontSize: 12, fontWeight: 800, color: p.color, flexShrink: 0 }}>
                  {p.label}
                </div>
                <div style={{ flex: 1, height: 8, borderRadius: 4, background: '#E2E8F0', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(p.fv / maxFv) * 100}%` }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    style={{ height: '100%', borderRadius: 4, background: p.color }}
                  />
                </div>
                <div style={{ fontSize: 13, fontWeight: 900, color: i === riskIdx ? p.color : '#334155', minWidth: 52, textAlign: 'right' }}>
                  {formatLakhs(p.fv)}
                </div>
              </div>
            ))}
          </section>

          {/* Insight */}
          <div style={{ marginTop: 'auto', paddingTop: 10 }}>
            <div style={{ background: 'rgba(255,255,255,0.6)', borderRadius: 14, padding: '12px 14px', fontSize: 12, fontWeight: 600, color: '#1E293B', lineHeight: 1.5 }}>
              Moving from <strong>{riskLevels[Math.max(0, riskIdx - 1)].label}</strong> to <strong>{risk.label}</strong> adds <strong style={{ color: risk.color }}>{riskIdx > 0 ? formatLakhs(allProjections[riskIdx].fv - allProjections[riskIdx - 1].fv) : '₹0'}</strong> to your projected corpus — with {risk.volatility.toLowerCase()} volatility.
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

/* ─── Goal Playground ─── */
const goalDefaults = [
  { id: 'house', label: 'House Down-payment', emoji: '🏠', target: 2000000, saved: 1360000, sipDefault: 18000, color: '#E11D48', yearsLeft: 2.8, returnRate: 12 },
  { id: 'child', label: 'Child Education', emoji: '🎓', target: 5000000, saved: 1100000, sipDefault: 12000, color: '#F59E0B', yearsLeft: 14, returnRate: 14 },
  { id: 'retire', label: 'Retirement', emoji: '🏖️', target: 30000000, saved: 4500000, sipDefault: 25000, color: '#4F46E5', yearsLeft: 24, returnRate: 12 },
]

function GoalPlayground({ navigate }) {
  const [activeGoal, setActiveGoal] = useState(null)
  const [customSip, setCustomSip] = useState({})
  const [customYears, setCustomYears] = useState({})

  const getSip = (g) => customSip[g.id] ?? g.sipDefault
  const getYears = (g) => customYears[g.id] ?? g.yearsLeft

  const projection = useCallback((g) => {
    const sip = getSip(g)
    const years = getYears(g)
    const r = g.returnRate / 100 / 12
    const n = Math.round(years * 12)
    const fvSaved = g.saved * Math.pow(1 + r, n)
    const fvSip = sip * ((Math.pow(1 + r, n) - 1) / r) * (1 + r)
    const total = fvSaved + fvSip
    const pct = Math.min(100, Math.round((total / g.target) * 100))
    const gap = Math.max(0, g.target - total)
    return { total, pct, gap, fvSaved, fvSip }
  }, [customSip, customYears])

  const fmt = (v) => v >= 10000000 ? `₹${(v / 10000000).toFixed(1)}Cr` : `₹${(v / 100000).toFixed(1)}L`

  return (
    <motion.div variants={stagger.item} style={{ marginTop: 28 }}>
      <SectionLabel color="#E11D48">Goal Playground</SectionLabel>
      <div style={{
        background: '#F7F3EA', borderRadius: 20, padding: 18,
        boxShadow: 'none',
        border: '1px solid rgba(15,23,42,0.1)'
      }}>
        {/* Goal Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {goalDefaults.map(g => {
            const p = projection(g)
            const isActive = activeGoal === g.id
            return (
              <motion.button
                key={g.id} whileTap={{ scale: 0.96 }}
                onClick={() => setActiveGoal(isActive ? null : g.id)}
                style={{
                  flex: 1, padding: '10px 8px', borderRadius: 14, border: '1px solid rgba(15,23,42,0.1)', cursor: 'pointer',
                  background: isActive ? g.color : '#FFFFFF',
                  color: isActive ? 'white' : '#334155',
                  transition: 'all 0.2s', textAlign: 'center'
                }}
              >
                <div style={{ fontSize: 18, marginBottom: 4 }}>{g.emoji}</div>
                <div style={{ fontSize: 12, fontWeight: 800, lineHeight: 1.2 }}>{g.label.split(' ')[0]}</div>
                <div style={{
                  fontSize: 16, fontWeight: 900, marginTop: 4,
                  color: isActive ? 'white' : (p.pct >= 100 ? '#10B981' : g.color)
                }}>
                  {p.pct}%
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Expanded Goal Editor */}
        <AnimatePresence mode="wait">
          {activeGoal && (() => {
            const g = goalDefaults.find(x => x.id === activeGoal)
            const p = projection(g)
            const sip = getSip(g)
            const years = getYears(g)
            return (
              <motion.div
                key={g.id}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ overflow: 'hidden' }}
              >
                {/* Projection Header */}
                <div style={{
                  background: '#FFFFFF',
                  borderRadius: 16, padding: 16, marginBottom: 16,
                  border: `1px solid ${g.color}20`
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.8 }}>Projected Value</div>
                      <motion.div
                        key={p.total}
                        initial={{ scale: 1.04 }}
                        animate={{ scale: 1 }}
                        style={{ fontSize: 32, fontWeight: 900, color: '#0F172A', letterSpacing: -1 }}
                      >
                        {fmt(p.total)}
                      </motion.div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: '#475569', marginTop: 2 }}>
                        Target: {fmt(g.target)}
                      </div>
                    </div>
                    <div style={{
                      background: p.pct >= 100 ? '#ECFDF5' : '#FEF2F2',
                      color: p.pct >= 100 ? '#059669' : '#DC2626',
                      padding: '8px 14px', borderRadius: 12,
                      fontSize: 14, fontWeight: 900
                    }}>
                      {p.pct >= 100 ? '✅ On Track' : `${p.gap > 0 ? `Gap: ${fmt(p.gap)}` : ''}`}
                    </div>
                  </div>

                  {/* Mini progress bar */}
                  <div style={{ marginTop: 12, height: 8, borderRadius: 4, background: '#E2E8F0', overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(p.pct, 100)}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      style={{ height: '100%', borderRadius: 4, background: p.pct >= 100 ? '#10B981' : g.color }}
                    />
                  </div>
                </div>

                {/* SIP Slider */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#1E293B' }}>Monthly SIP</span>
                    <span style={{ fontSize: 15, fontWeight: 900, color: g.color }}>₹{(sip / 1000).toFixed(0)}k</span>
                  </div>
                  <input type="range"
                    min={1000} max={g.id === 'retire' ? 100000 : 50000} step={1000}
                    value={sip}
                    onChange={(e) => setCustomSip(prev => ({ ...prev, [g.id]: +e.target.value }))}
                    style={{ width: '100%', accentColor: g.color, height: 6 }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#64748B', fontWeight: 600 }}>
                    <span>₹1k</span><span>₹{g.id === 'retire' ? '100k' : '50k'}</span>
                  </div>
                </div>

                {/* Years Slider */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#1E293B' }}>Timeline</span>
                    <span style={{ fontSize: 15, fontWeight: 900, color: g.color }}>{years} yrs</span>
                  </div>
                  <input type="range"
                    min={1} max={Math.max(30, Math.round(g.yearsLeft) + 10)} step={0.5}
                    value={years}
                    onChange={(e) => setCustomYears(prev => ({ ...prev, [g.id]: +e.target.value }))}
                    style={{ width: '100%', accentColor: g.color, height: 6 }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#64748B', fontWeight: 600 }}>
                    <span>1 yr</span><span>{Math.max(30, Math.round(g.yearsLeft) + 10)} yrs</span>
                  </div>
                </div>

                {/* Quick Insight Chips */}
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                  <div style={{ background: '#F0FDF4', padding: '6px 12px', borderRadius: 10, fontSize: 12, fontWeight: 700, color: '#065F46' }}>
                    Existing: {fmt(p.fvSaved)}
                  </div>
                  <div style={{ background: '#EFF6FF', padding: '6px 12px', borderRadius: 10, fontSize: 12, fontWeight: 700, color: '#1E40AF' }}>
                    SIP adds: {fmt(p.fvSip)}
                  </div>
                  <div style={{ background: '#FEF3C7', padding: '6px 12px', borderRadius: 10, fontSize: 12, fontWeight: 700, color: '#92400E' }}>
                    @{g.returnRate}% return
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={() => navigate('/advisor', { state: { initialQuery: `I want to adjust my ${g.label} goal: target ${fmt(g.target)}, currently saved ${fmt(g.saved)}. New plan: ₹${(sip / 1000).toFixed(0)}k/month SIP for ${years} years at ${g.returnRate}% return. Projected: ${fmt(p.total)}. ${p.pct >= 100 ? 'Am I over-saving? Should I redirect?' : `Gap of ${fmt(p.gap)} — how do I close it?`}` } })}
                  style={{
                    width: '100%', padding: '16px 20px', borderRadius: 28,
                    background: g.color, color: 'white', border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    fontSize: 14, fontWeight: 800
                  }}
                >
                  <Target size={18} /> {p.pct >= 100 ? 'Optimize This Goal' : 'Close the Gap'}
                </button>
              </motion.div>
            )
          })()}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

/* ─── Debt Payoff Simulator ─── */
function DebtPayoffSimulator({ navigate }) {
  const [extraPay, setExtraPay] = useState(5000)
  const [strategy, setStrategy] = useState('avalanche')
  const [expanded, setExpanded] = useState(false)

  const loans = [
    { name: 'HDFC Home Loan', outstanding: 1200000, rate: 8.5, emi: 28000, color: '#EF4444' },
  ]

  const result = useMemo(() => {
    const totalOutstanding = loans.reduce((s, l) => s + l.outstanding, 0)
    const totalEmi = loans.reduce((s, l) => s + l.emi, 0)

    // Without extra payment
    const monthlyRate = loans[0].rate / 100 / 12
    const baseMonths = Math.ceil(
      Math.log((loans[0].emi) / (loans[0].emi - monthlyRate * loans[0].outstanding)) / Math.log(1 + monthlyRate)
    )

    // With extra payment
    const newEmi = loans[0].emi + extraPay
    const fastMonths = Math.ceil(
      Math.log(newEmi / (newEmi - monthlyRate * loans[0].outstanding)) / Math.log(1 + monthlyRate)
    )

    const savedMonths = baseMonths - fastMonths
    const baseTotalPaid = baseMonths * loans[0].emi
    const fastTotalPaid = fastMonths * newEmi
    const interestSaved = baseTotalPaid - fastTotalPaid

    const freedomDate = new Date()
    freedomDate.setMonth(freedomDate.getMonth() + fastMonths)

    return {
      totalOutstanding, totalEmi, baseMonths, fastMonths, savedMonths,
      interestSaved: Math.max(0, interestSaved),
      freedomDate,
      baseYears: (baseMonths / 12).toFixed(1),
      fastYears: (fastMonths / 12).toFixed(1)
    }
  }, [extraPay, strategy])

  return (
    <motion.div
      variants={stagger.item}
      style={{ marginTop: 28 }}
    >
      <SectionLabel color="#EF4444">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          🔓 Debt Freedom Simulator
        </div>
      </SectionLabel>

      <div style={{
        background: '#FFFFFF', borderRadius: 20, overflow: 'hidden',
        boxShadow: '0 4px 12px -4px rgba(0,0,0,0.06)',
        border: '1px solid rgba(0,0,0,0.04)'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
          padding: 20, color: 'white'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: 1 }}>Total Debt</div>
              <div style={{ fontSize: 28, fontWeight: 900, marginTop: 4 }}>₹{(result.totalOutstanding / 100000).toFixed(1)}L</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#64748B' }}>EMI/month</div>
              <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>₹{(result.totalEmi / 1000).toFixed(0)}k</div>
            </div>
          </div>

          {/* Freedom date */}
          <motion.div
            key={result.fastMonths}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{
              marginTop: 16, padding: 14, borderRadius: 14,
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: '#6EE7B7' }}>🎯 DEBT-FREE BY</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: '#34D399', marginTop: 4 }}>
              {result.freedomDate.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#6EE7B7', marginTop: 2 }}>
              {result.fastYears} years ({result.savedMonths > 0 ? `${result.savedMonths} months sooner!` : 'current pace'})
            </div>
          </motion.div>
        </div>

        {/* Controls */}
        <div style={{ padding: 20 }}>
          {/* Strategy toggle */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {[
              { key: 'avalanche', label: '⚡ Avalanche', desc: 'Highest rate first' },
              { key: 'snowball', label: '❄️ Snowball', desc: 'Smallest balance first' }
            ].map(s => (
              <button
                key={s.key}
                onClick={() => setStrategy(s.key)}
                style={{
                  flex: 1, padding: '10px 8px', borderRadius: 14,
                  border: strategy === s.key ? '2px solid #4F46E5' : '2px solid #E2E8F0',
                  background: strategy === s.key ? '#EEF2FF' : '#FAFAFA',
                  cursor: 'pointer', textAlign: 'center'
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 800, color: strategy === s.key ? '#4F46E5' : '#0F172A' }}>{s.label}</div>
                <div style={{ fontSize: 12, color: '#475569', marginTop: 2 }}>{s.desc}</div>
              </button>
            ))}
          </div>

          {/* Extra payment slider */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#0F172A' }}>Extra Monthly Payment</span>
              <motion.span
                key={extraPay}
                initial={{ y: -8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                style={{ fontSize: 16, fontWeight: 900, color: '#4F46E5' }}
              >
                ₹{extraPay.toLocaleString('en-IN')}
              </motion.span>
            </div>
            <input
              type="range" min={0} max={25000} step={1000} value={extraPay}
              onChange={e => setExtraPay(+e.target.value)}
              style={{ width: '100%', accentColor: '#4F46E5' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#64748B', fontWeight: 600, marginTop: 4 }}>
              <span>₹0</span><span>₹25,000</span>
            </div>
          </div>

          {/* Impact cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
            <motion.div key={result.interestSaved} initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
              <FinancialStatTile
                label="Interest Saved"
                value={`₹${result.interestSaved > 100000 ? `${(result.interestSaved / 100000).toFixed(1)}L` : `${(result.interestSaved / 1000).toFixed(0)}k`}`}
                theme="success"
                bg="linear-gradient(135deg, #ECFDF5, #D1FAE5)"
                valueColor="#047857"
              />
            </motion.div>
            <motion.div key={result.savedMonths} initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
              <FinancialStatTile
                label="Time Saved"
                value={result.savedMonths > 0 ? `${result.savedMonths} mo` : '—'}
                theme="info"
                bg="linear-gradient(135deg, #EFF6FF, #DBEAFE)"
                border="1px solid #93C5FD"
                labelColor="#2563EB"
                valueColor="#1D4ED8"
              />
            </motion.div>
          </div>

          {/* Timeline comparison */}
          <div style={{
            padding: 14, borderRadius: 16,
            background: '#F8FAFC', border: '1px solid #E2E8F0'
          }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', marginBottom: 10 }}>Payoff Timeline</div>
            {/* Current plan */}
            <div style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                <span style={{ color: '#64748B' }}>Current Plan</span>
                <span style={{ color: '#64748B' }}>{result.baseYears} yrs</span>
              </div>
              <div style={{ height: 8, borderRadius: 4, background: '#E2E8F0', overflow: 'hidden' }}>
                <div style={{ width: '100%', height: '100%', borderRadius: 4, background: '#CBD5E1' }} />
              </div>
            </div>
            {/* Accelerated */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                <span style={{ color: '#4F46E5' }}>With Extra ₹{(extraPay / 1000).toFixed(0)}k/mo</span>
                <span style={{ color: '#4F46E5' }}>{result.fastYears} yrs</span>
              </div>
              <div style={{ height: 8, borderRadius: 4, background: '#E2E8F0', overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: '100%' }}
                  animate={{ width: `${(result.fastMonths / result.baseMonths) * 100}%` }}
                  transition={{ duration: 0.5 }}
                  style={{ height: '100%', borderRadius: 4, background: 'linear-gradient(90deg, #4F46E5, #7C3AED)' }}
                />
              </div>
            </div>
          </div>

          {/* Expand for loan breakdown */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ marginTop: 14 }}>
                  {loans.map(loan => (
                    <div key={loan.name} style={{
                      padding: 14, borderRadius: 16, background: '#FEF2F2',
                      border: '1px solid #FECACA'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 800, color: '#0F172A' }}>{loan.name}</div>
                          <div style={{ fontSize: 12, color: '#475569', marginTop: 2 }}>
                            {loan.rate}% p.a. • EMI ₹{(loan.emi / 1000).toFixed(0)}k/mo
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: 16, fontWeight: 900, color: '#EF4444' }}>
                            ₹{(loan.outstanding / 100000).toFixed(1)}L
                          </div>
                          <div style={{ fontSize: 12, color: '#64748B' }}>outstanding</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setExpanded(!expanded)}
            style={{
              width: '100%', marginTop: 12, padding: '10px 0', borderRadius: 14,
              background: 'transparent', border: '1px solid #E2E8F0',
              cursor: 'pointer', fontSize: 12, fontWeight: 700, color: '#475569',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4
            }}
          >
            {expanded ? 'Hide' : 'Show'} Loan Details
            <ChevronDown size={14} style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: '0.2s' }} />
          </button>

          {/* CTA */}
          <button
            onClick={() => navigate('/advisor', { state: { initialQuery: `I want to pay off my home loan faster. I can add ₹${extraPay.toLocaleString('en-IN')} extra per month using the ${strategy} strategy. Help me create a detailed payoff plan with steps to execute this.` } })}
            style={{
              width: '100%', marginTop: 10, padding: '16px 20px', borderRadius: 28,
              background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
              color: 'white', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              fontSize: 14, fontWeight: 800
            }}
          >
            🚀 Build My Payoff Plan
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function MoneyAttentionBoard({ navigate }) {
  return (
    <motion.div variants={stagger.item} style={{ marginTop: 28 }}>
      <SectionLabel color="#EF4444">Attention Needed</SectionLabel>

      <ScrollRow gap={12} style={{ paddingBottom: 12 }}>
        <ActionCard
          iconColor="#1D4ED8"
          title="Portfolio Flags"
          subtitle="2 critical flags pending."
          visual={
             <div style={{ display: 'flex', gap: 12, justifyContent: 'center', margin: '4px 0' }}>
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                 <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#FEE2E2', color: '#EF4444', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><AlertTriangle size={20} /></div>
                 <span style={{ fontSize: 12, fontWeight: 700, color: '#475569' }}>Rebalance</span>
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                 <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#F3E8FF', color: '#7C3AED', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Shield size={20} /></div>
                 <span style={{ fontSize: 12, fontWeight: 700, color: '#475569' }}>Insurance</span>
               </div>
             </div>
          }
          impact="Need ₹1.2L Rebalance"
          rightColor="#1D4ED8"
          onClick={() => navigate('/advisor', { state: { initialQuery: 'Give me a single priority execution plan for my two portfolio flags: rebalance ₹1.2L from medium-term equity and fix my term insurance gap.' } })}
        />
        {actionItems.map((item) => (
          <ActionCard
            key={item.id}
            iconColor={item.color}
            title={item.title}
            subtitle={item.subtitle}
            visual={item.visual}
            impact={item.impact}
            rightColor={item.color}
            onClick={() => navigate('/advisor', { state: { activeItem: item, context: 'money', allItems: actionItems }})}
          />
        ))}
      </ScrollRow>
    </motion.div>
  )
}

/* ─── Macro Risks & Tailwinds ─── */
const macroRisksAndTailwinds = [
  {
    id: 'inflation-shock',
    icon: AlertTriangle,
    color: '#EF4444', 
    bg: '#FEF2F2',
    title: 'Inflation Shock Warning',
    subtitle: 'Commodities pass-through (CNBC).',
    statusLabel: 'HIGH RISK',
    impact: 'Rate cuts infinitely delayed',
    benefit: 'Move to liquid funds',
    soWhat: 'Expect central banks to hold or hike rates.',
    context: 'The RBI and Fed are expected to delay any rate cuts as the Iran-US war causes a global commodity inflation shock (Source: CNBC, Mar 26). Keep cash ready.'
  },
  {
    id: 'supply-chain-crisis',
    icon: AlertTriangle,
    color: '#F59E0B', 
    bg: '#FFFBEB',
    title: 'Trade Routes Disrupted',
    subtitle: 'Shipping rates up 400% (Reuters).',
    statusLabel: 'MONITOR',
    impact: 'Exporters face margin hits',
    benefit: 'Avoid export mid-caps',
    soWhat: 'Sectors relying on Middle Eastern trade face massive disruption.',
    context: 'Freight rates have skyrocketed due to naval blockades in the Middle East (Source: Reuters). Avoid export-heavy mid-caps for now.'
  },
  {
    id: 'india-resilience',
    icon: TrendingUp,
    color: '#3B82F6', 
    bg: '#EFF6FF',
    title: 'India as Safe Harbor',
    subtitle: 'FPIs favor India structural growth.',
    statusLabel: 'TAILWIND',
    impact: 'Domestic consumption holds',
    benefit: 'SIPs in Nifty 50',
    soWhat: 'India remains insulated as emerging markets panic.',
    context: 'Despite global chaos, FPIs view large-cap Indian equities as a relatively safe harbor for emerging market allocations (Source: Bloomberg Asia).'
  }
]

function MoneyMacroBoard({ navigate }) {
  const combinedSignals = [...marketInsights, ...macroRisksAndTailwinds]
  const [showStory, setShowStory] = useState(false)
  const [activeIdx, setActiveIdx] = useState(0)

  const getEmoji = (id) => {
    switch(id) {
      case 'oil-spike-war': return '🛢️'
      case 'defense-rally': return '🛡️'
      case 'gold-safe-haven': return '✨'
      case 'inflation-shock': return '📉'
      case 'supply-chain-crisis': return '🚢'
      case 'india-resilience': return '🇮🇳'
      default: return '📊'
    }
  }

  const stories = combinedSignals.map((item) => ({
    id: item.id,
    emoji: getEmoji(item.id),
    title: 'Market Signal',
    label: item.statusLabel || 'Update',
    storyTitle: item.title,
    storyText: (item.subtitle || '') + (item.soWhat ? `\n\n${item.soWhat}` : ''),
    bg1: item.color,
    bg2: '#0F172A',
    cta: item.benefit || 'View Analysis',
    save: item.impact,
    saveLabel: 'Impact'
  }))
  
  return (
    <>
      <motion.div variants={stagger.item} style={{ marginTop: 24, marginBottom: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: '18px 20px', background: '#FFFFFF', borderRadius: 24, border: '1px solid rgba(15,23,42,0.06)', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Globe size={18} color="#0F172A" />
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: '#0F172A' }}>
                Market Environment
              </h3>
            </div>
            
            <div style={{ display: 'flex', gap: -4 }}>
              {combinedSignals.map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={item.id} style={{
                    width: 28, height: 28, borderRadius: '50%',
                    background: `${item.color}15`, color: item.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: `2px solid #FFFFFF`,
                    marginLeft: idx > 0 ? -8 : 0,
                    zIndex: combinedSignals.length - idx
                  }}>
                    {Icon && <Icon size={12} strokeWidth={3} />}
                  </div>
                )
              })}
            </div>
          </div>
          
          <p style={{ margin: 0, fontSize: 13, color: '#475569', lineHeight: 1.5, fontWeight: 500 }}>
            Global markets are highly volatile due to the <strong style={{ color: '#EF4444', fontWeight: 700 }}>Iran-US conflict</strong> and oil spikes (Reuters, Bloomberg). However, <strong style={{ color: '#10B981', fontWeight: 700 }}>Defense stocks</strong> and <strong style={{ color: '#D97706', fontWeight: 700 }}>Gold</strong> offer strong safe-haven hedges and are rising fast.
          </p>

          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => { setShowStory(true); setActiveIdx(0); }}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center',
              padding: '14px 18px', borderRadius: 16, cursor: 'pointer',
              background: '#0F172A', color: '#FFFFFF', border: 'none',
              boxShadow: '0 8px 24px rgba(15,23,42,0.15)'
            }}
          >
            <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Play size={12} fill="currentColor" />
            </div>
            <div style={{ fontSize: 14, fontWeight: 800 }}>
              Play Market Brief
            </div>
          </motion.button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showStory && (
          <StoryViewer
            stories={stories}
            activeIndex={activeIdx}
            onClose={() => setShowStory(false)}
            onNext={() => activeIdx < stories.length - 1 ? setActiveIdx(activeIdx + 1) : setShowStory(false)}
            onPrev={() => activeIdx > 0 ? setActiveIdx(activeIdx - 1) : setShowStory(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}

export default function Money() {
  const navigate = useNavigate()
  const location = useLocation()
  const activeSimulator = location.state?.simulator || null

  const closeSimulator = () => navigate('/money', { replace: true })

  if (activeSimulator) {
    return (
      <Page paddingTop={0} bg="var(--bg-2)">
        <div style={{
          position: 'sticky', top: 0, zIndex: 100, 
          background: 'rgba(247, 247, 249, 0.9)', 
          backdropFilter: 'blur(8px)',
          padding: '20px', 
          display: 'flex', alignItems: 'center', gap: 12,
          borderBottom: '1px solid rgba(0,0,0,0.05)'
        }}>
          <button onClick={closeSimulator} style={{
            background: 'white', border: '1px solid rgba(0,0,0,0.1)', padding: '8px 12px', 
            borderRadius: '100px', display: 'flex', alignItems: 'center', gap: 6,
            cursor: 'pointer', fontSize: 13, fontWeight: 700, color: '#0F172A',
            boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            Back
          </button>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#0F172A' }}>
            {activeSimulator === 'whatif' ? 'What-If Simulator' :
             activeSimulator === 'goals' ? 'Goal Playground' : 'Debt Freedom'}
          </div>
        </div>
        
        <div style={{ padding: '16px', paddingBottom: 40, minHeight: '100svh' }}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: 400, margin: '0 auto' }}>
            {activeSimulator === 'whatif' && <WhatIfSimulator navigate={navigate} fullScreen />}
            {activeSimulator === 'goals' && <GoalPlayground navigate={navigate} />}
            {activeSimulator === 'debt' && <DebtPayoffSimulator navigate={navigate} />}
          </motion.div>
        </div>
      </Page>
    )
  }

  return (
    <Page paddingTop={100} bg="var(--bg-2)">
      <motion.div variants={stagger.container} initial="hidden" animate="show">
      {/* ─── Hero Swipeable Deck ─── */}
      <motion.div variants={stagger.item} style={{ marginBottom: 26, minHeight: 'calc(100svh - 300px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <ScrollRow gap={16} style={{ paddingBottom: 12 }}>

            {/* ═══ Card 1: Net Worth — FLIPPABLE ═══ */}
            <FlipCard
              bg="linear-gradient(165deg, #EEF2FF 0%, #E0E7FF 100%)"
              front={
                <>
                  {/* Header: Pill Label + Circle Dot (matches other cards) */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: 1.5, background: 'rgba(255,255,255,0.5)', padding: '10px 18px', borderRadius: 100 }}>
                      Total Wealth
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 4, opacity: 0.6, marginTop: 10 }}>
                      <span>Flip</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
                    </div>
                  </div>

                  {/* Hero Content */}
                  <section style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Net Worth</div>
                    <h4 style={{ fontSize: 'clamp(48px, 14vw, 64px)', fontWeight: 900, color: '#0F172A', letterSpacing: -1.5, lineHeight: 0.9, marginBottom: 12, fontFamily: type.mono }}>
                      ₹1.25<span style={{ opacity: 0.4, fontSize: 36, fontWeight: 700, marginLeft: 4 }}>Cr</span>
                    </h4>
                    
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 700, background: 'rgba(255,255,255,0.6)', padding: '6px 12px', borderRadius: 100, color: '#0F172A', width: 'fit-content' }}>
                      <span style={{ color: '#10B981' }}>+₹16.8L</span> 
                      <span style={{ opacity: 0.3 }}>|</span>
                      <span>23.4% <span style={{ opacity: 0.6 }}>XIRR</span></span>
                    </div>

                    <div style={{ display: 'flex', gap: 24, marginTop: 24 }}>
                       <div style={{ fontSize: 13, fontWeight: 600, color: '#475569' }}>
                          <span style={{ color: '#0F172A', fontWeight: 800, display: 'block', marginBottom: 2 }}>Assets</span>₹1.40Cr
                       </div>
                       <div style={{ fontSize: 13, fontWeight: 600, color: '#475569' }}>
                          <span style={{ color: '#EF4444', fontWeight: 800, display: 'block', marginBottom: 2 }}>Debts</span>₹12.45L
                       </div>
                    </div>
                  </section>

                  {/* Callout + CTA pinned to bottom */}
                  <div style={{ marginTop: 'auto' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                      <div style={{ background: '#FEF08A', border: '2px solid #0F172A', borderRadius: 14, padding: '9px 14px', fontSize: 13, fontWeight: 800, color: '#0F172A', width: 'fit-content' }}>
                        +8.2% Alpha 🎉 (You beat Nifty's 15.2%) 
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: '#475569', marginLeft: 4 }}>
                        SIP ₹35k/mo • Invested ₹58.2L
                      </div>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate('/advisor', { state: { activeItem: { id: 'net-worth', title: 'Total Wealth — ₹1.25 Cr', subtitle: '₹75L invested across equity, debt & gold. ₹44L in property equity. XIRR 18.4% with SIP ₹35k/mo. Your wealth grew 22% this year.', color: '#4F46E5', icon: Wallet, benefit: '18.4% XIRR', context: "Analyze my full portfolio of ₹75L across equity, debt, and gold. Show me complete breakdown and suggest optimizations." } } }) }}
                      style={{ width: '100%', padding: '16px 20px', borderRadius: 28, background: '#0F172A', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: 'none', cursor: 'pointer' }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: -0.5 }}>View Breakdown</span>
                      </div>
                      <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'white', color: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ArrowRight size={18} strokeWidth={3} />
                      </div>
                    </button>
                  </div>
                </>
              }
              back={
                <>
                  {/* Back: Donut Chart + Breakdown */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div>
                      <h3 style={{ fontSize: 24, fontWeight: 900, margin: 0, letterSpacing: -0.8 }}>Wealth Map</h3>
                      <p style={{ fontSize: 12, color: '#475569', fontWeight: 600, marginTop: 4 }}>Assets ₹1.40Cr − Liabilities ₹12.4L</p>
                    </div>
                    <Donut size={80} stroke={10} segments={[
                      { value: 36, color: '#E11D48' },
                      { value: 28, color: '#4F46E5' },
                      { value: 7, color: '#0EA5E9' },
                      { value: 4, color: '#F59E0B' },
                      { value: 9, color: '#10B981' },
                      { value: 6, color: '#3B82F6' },
                      { value: 1, color: '#8B5CF6' },
                      { value: 9, color: '#EF4444' },
                    ]}>
                      <span style={{ fontSize: 13, fontWeight: 900, color: '#0F172A' }}>1.25Cr</span>
                    </Donut>
                  </div>
                  <section style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {/* Assets */}
                    {[
                      { label: 'Real Estate', value: '₹50L', pct: 36, color: '#E11D48', xirr: '8.5%' },
                      { label: 'Equity MFs', value: '₹38.8L', pct: 28, color: '#4F46E5', xirr: '22.1%' },
                      { label: 'FDs & Bonds', value: '₹10.5L', pct: 7, color: '#0EA5E9', xirr: '7.4%' },
                      { label: 'Gold (SGB)', value: '₹5.5L', pct: 4, color: '#F59E0B', xirr: '14.8%' },
                      { label: 'Stocks & ETFs', value: '₹8.0L', pct: 6, color: '#10B981', xirr: '16.2%' },
                      { label: 'Bank / Cash', value: '₹4.0L', pct: 3, color: '#3B82F6', xirr: '4.0%' },
                      { label: 'NPS', value: '₹1.7L', pct: 1, color: '#8B5CF6', xirr: '11.6%' },
                    ].map((item, i) => (
                      <div key={i}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 3 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0, flex: 1 }}>
                            <div style={{ width: 8, height: 8, borderRadius: 4, background: item.color, flexShrink: 0 }} />
                            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.label}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, flexShrink: 0 }}>
                            <span style={{ fontSize: 12, fontWeight: 700, color: '#16A34A' }}>{item.xirr}</span>
                            <span style={{ whiteSpace: 'nowrap' }}>{item.value} <span style={{ color: '#475569', fontWeight: 500 }}>({item.pct}%)</span></span>
                          </div>
                        </div>
                        <Bar value={item.pct} max={100} color={item.color} h={4} delay={i * 0.08} />
                      </div>
                    ))}
                    {/* Liabilities divider */}
                    <div style={{ borderTop: '1px dashed rgba(239,68,68,0.3)', paddingTop: 6 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 3 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div style={{ width: 8, height: 8, borderRadius: 4, background: '#EF4444', flexShrink: 0 }} />
                          <span style={{ color: '#EF4444' }}>Liabilities</span>
                        </div>
                        <span style={{ color: '#EF4444', whiteSpace: 'nowrap' }}>−₹12.4L <span style={{ color: '#475569', fontWeight: 500 }}>(9%)</span></span>
                      </div>
                      <Bar value={9} max={100} color="#EF4444" h={4} delay={0.7} />
                    </div>
                  </section>
                  {/* Bottom stats */}
                  <div style={{ paddingTop: 12, borderTop: '1px solid rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', gap: 20 }}>
                      <div>
                        <div style={{ fontSize: 12, color: '#475569', fontWeight: 700, letterSpacing: 0.5 }}>SIP/MO</div>
                        <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>₹35k</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 12, color: '#475569', fontWeight: 700, letterSpacing: 0.5 }}>INVESTED</div>
                        <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2, color: '#4F46E5' }}>₹58.2L</div>
                      </div>
                    </div>
                    <Sparkline data={netWorthGrowth} width={80} height={32} color="#4F46E5" strokeW={2} />
                  </div>
                </>
              }
            />

            {/* ═══ Card 2: Portfolio Mix — FLIPPABLE ═══ */}
            <FlipCard
              bg="linear-gradient(165deg, #ECFDF5 0%, #D1FAE5 100%)"
              front={
                <>
                  {/* Header: Pill Label + Circle Dot */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: 1.5, background: 'rgba(255,255,255,0.5)', padding: '10px 18px', borderRadius: 100 }}>
                      Portfolio Mix
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 4, opacity: 0.6, marginTop: 10 }}>
                      <span>Flip</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
                    </div>
                  </div>

                  {/* Hero Content */}
                  <section style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Asset Allocation</div>
                    <h4 style={{ fontSize: 44, fontWeight: 900, color: '#0F172A', marginBottom: 16, letterSpacing: -1.5, lineHeight: 1.0, fontFamily: type.mono }}>
                      Equity <span style={{ color: '#4F46E5' }}>65%</span><br/>Debt <span style={{ color: '#0EA5E9' }}>17%</span>
                    </h4>
                    <div style={{ marginTop: 0 }}>
                      <SegmentBar height={8} segments={[
                        { value: 65, color: '#4F46E5' },
                        { value: 17, color: '#0EA5E9' },
                        { value: 7, color: '#F59E0B' },
                        { value: 8, color: '#10B981' },
                      ]} />
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
                        {[
                          { l: 'Eq', p: 65, c: '#4F46E5' },
                          { l: 'Debt', p: 17, c: '#0EA5E9' },
                          { l: 'Gold', p: 7, c: '#F59E0B' },
                          { l: 'Cash', p: 8, c: '#10B981' },
                        ].map((a, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 12, fontWeight: 700, color: '#475569' }}>
                            <div style={{ width: 6, height: 6, borderRadius: 3, background: a.c }} />
                            {a.l} {a.p}%
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Callout + CTA pinned to bottom */}
                  <div style={{ marginTop: 'auto' }}>
                    <div style={{ display: 'inline-flex', marginBottom: 12 }}>
                      <div style={{ background: '#FEF08A', border: '2px solid #0F172A', borderRadius: 14, padding: '9px 14px', fontSize: 13, fontWeight: 800, color: '#0F172A', boxShadow: 'none', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        ⏳ Long-term 60% • Short needs +₹3L
                      </div>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate('/advisor', { state: { activeItem: { id: 'portfolio-mix', title: 'Portfolio Mix — 4 Buckets', subtitle: 'Liquid ₹6L (8%), Short ₹9L (12%), Medium ₹15L (20%), Long ₹45L (60%). Short-term bucket needs +₹3L to hit target.', color: '#10B981', icon: PieChart, benefit: '60% Long-Term', context: "Analyze my portfolio allocation across 4 buckets — Liquid ₹6L, Short ₹9L, Medium ₹15L, Long ₹45L. Am I balanced?" } } }) }}
                      style={{ width: '100%', padding: '16px 20px', borderRadius: 28, background: '#0F172A', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: 'none', cursor: 'pointer', boxShadow: 'none' }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: -0.5 }}>Rebalance</span>
                      </div>
                      <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'white', color: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ArrowRight size={18} strokeWidth={3} />
                      </div>
                    </button>
                  </div>
                </>
              }
              back={
                <>
                  {/* Back: Time-Horizon Allocation */}
                  <div style={{ marginBottom: 16 }}>
                    <h3 style={{ fontSize: 24, fontWeight: 900, margin: 0, letterSpacing: -0.8 }}>Horizon Buckets</h3>
                    <p style={{ fontSize: 12, color: '#475569', fontWeight: 600, marginTop: 4 }}>₹75L split by when you need the money</p>
                  </div>

                  {/* Stacked segment bar */}
                  <div style={{ marginBottom: 16 }}>
                    <SegmentBar height={14} segments={[
                      { value: 8, color: '#10B981' },
                      { value: 12, color: '#0EA5E9' },
                      { value: 20, color: '#F59E0B' },
                      { value: 60, color: '#4F46E5' },
                    ]} />
                  </div>

                  <section style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {[
                      { label: 'Liquid', horizon: '< 6 months', value: '₹6.0L', pct: 8, color: '#10B981', xirr: '5.2%',
                        assets: [
                          { name: 'Cash', value: 42, color: '#10B981' },
                          { name: 'Liquid Fund', value: 58, color: '#0EA5E9' },
                        ] },
                      { label: 'Short Term', horizon: '6mo – 2yr', value: '₹9.0L', pct: 12, color: '#0EA5E9', xirr: '7.8%',
                        assets: [
                          { name: 'FDs', value: 56, color: '#0EA5E9' },
                          { name: 'Short Debt', value: 44, color: '#8B5CF6' },
                        ] },
                      { label: 'Medium Term', horizon: '2 – 5yr', value: '₹15.0L', pct: 20, color: '#F59E0B', xirr: '12.4%',
                        assets: [
                          { name: 'Equity', value: 53, color: '#4F46E5' },
                          { name: 'Debt', value: 30, color: '#0EA5E9' },
                          { name: 'Gold', value: 17, color: '#F59E0B' },
                        ] },
                      { label: 'Long Term', horizon: '5yr+', value: '₹45.0L', pct: 60, color: '#4F46E5', xirr: '22.1%',
                        assets: [
                          { name: 'Equity', value: 78, color: '#4F46E5' },
                          { name: 'NPS', value: 11, color: '#8B5CF6' },
                          { name: 'Gold', value: 7, color: '#F59E0B' },
                          { name: 'Debt', value: 4, color: '#0EA5E9' },
                        ] },
                    ].map((bucket, i) => (
                      <div key={i} style={{ padding: '10px 12px', background: 'rgba(255,255,255,0.5)', borderRadius: 14 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0, flex: 1 }}>
                            <div style={{ width: 8, height: 8, borderRadius: 4, background: bucket.color, flexShrink: 0 }} />
                            <span style={{ fontSize: 13, fontWeight: 800, whiteSpace: 'nowrap' }}>{bucket.label}</span>
                            <span style={{ fontSize: 12, color: '#475569', fontWeight: 600, whiteSpace: 'nowrap' }}>{bucket.horizon}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, flexShrink: 0 }}>
                            <span style={{ fontSize: 12, fontWeight: 700, color: bucket.xirr.startsWith('-') ? '#DC2626' : '#16A34A', whiteSpace: 'nowrap' }}>{bucket.xirr}</span>
                            <span style={{ fontSize: 13, fontWeight: 800, color: bucket.color, whiteSpace: 'nowrap' }}>{bucket.value}</span>
                          </div>
                        </div>
                        {/* Asset-class split bar */}
                        <SegmentBar height={7} segments={bucket.assets.map(a => ({ value: a.value, color: a.color }))} />
                        {/* Small legend dots */}
                        <div style={{ display: 'flex', gap: 14, marginTop: 5, flexWrap: 'wrap' }}>
                          {bucket.assets.map((a, j) => (
                            <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                              <div style={{ width: 6, height: 6, borderRadius: 3, background: a.color }} />
                              <span style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>{a.name} {a.value}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </section>

                  <div style={{ padding: 14, background: '#FEF2F2', borderRadius: 14, marginTop: 'auto', fontSize: 13, fontWeight: 700, color: '#B91C1C', lineHeight: 1.4 }}>
                    ⚠️ Medium bucket 73% in equity — rebalance ₹1.2L to debt
                  </div>
                </>
              }
            />

            {/* ═══ Card 3: Top Movers — FLIPPABLE ═══ */}
            <FlipCard
              bg="linear-gradient(165deg, #FFFBEB 0%, #FEF3C7 100%)"
              front={
                <>
                  {/* Header: Pill Label + Circle Dot */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: 1.5, background: 'rgba(255,255,255,0.5)', padding: '10px 18px', borderRadius: 100 }}>
                      Top Gainers
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 4, opacity: 0.6, marginTop: 10 }}>
                      <span>Flip</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
                    </div>
                  </div>

                  {/* Hero Content */}
                  <section style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>Best Performing Fund</div>
                    <h4 style={{ fontSize: 32, fontWeight: 900, color: '#0F172A', marginBottom: 10, letterSpacing: -1, lineHeight: 1.1, fontFamily: type.display }}>
                      Quant Small Cap<br/><span style={{ color: '#10B981' }}>+64%</span> <span style={{ fontSize: 18, fontWeight: 700, color: '#475569' }}>1Y</span>
                    </h4>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>Top Performers</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 8 }}>
                        {[
                          { name: 'Quant', ret: '+64%', color: '#10B981' },
                          { name: 'HDFC', ret: '+41%', color: '#F59E0B' },
                          { name: 'PPFAS', ret: '+28%', color: '#4F46E5' },
                        ].map((f, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'rgba(255,255,255,0.6)', padding: '5px 10px', borderRadius: 10 }}>
                            <div style={{ width: 6, height: 6, borderRadius: 3, background: f.color }} />
                            <span style={{ fontSize: 12, fontWeight: 800, color: '#0F172A' }}>{f.name}</span>
                            <span style={{ fontSize: 12, fontWeight: 800, color: f.color }}>{f.ret}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>Underperforming</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                        {[
                          { name: 'Axis Bluechip', ret: '-3%', color: '#EF4444' },
                          { name: 'ICICI Pru Value', ret: '+4%', color: '#F97316' },
                        ].map((f, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'rgba(239,68,68,0.08)', padding: '5px 10px', borderRadius: 10 }}>
                            <div style={{ width: 6, height: 6, borderRadius: 3, background: f.color }} />
                            <span style={{ fontSize: 12, fontWeight: 800, color: '#0F172A' }}>{f.name}</span>
                            <span style={{ fontSize: 12, fontWeight: 800, color: f.color }}>{f.ret}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Callout + CTA pinned to bottom */}
                  <div style={{ marginTop: 'auto' }}>
                    <div style={{ display: 'inline-flex', marginBottom: 12, maxWidth: '100%' }}>
                      <div style={{ background: '#FEF08A', border: '2px solid #0F172A', borderRadius: 14, padding: '9px 14px', fontSize: 13, fontWeight: 800, color: '#0F172A', boxShadow: 'none' }}>
                        +8.2% Alpha vs Nifty
                      </div>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate('/advisor', { state: { activeItem: { id: 'top-gainers', title: 'Fund Performance — +8.2% Alpha', subtitle: 'Quant Small Cap +64%, HDFC MidCap +41%, PPFAS +28%, SGB +14%. Axis Bluechip -3%. Portfolio Sharpe 1.7 vs Nifty 1.2.', color: '#059669', icon: TrendingUp, benefit: '+8.2% vs Nifty', context: "Show me all my fund returns: Quant Small Cap +64%, HDFC MidCap +41%, PPFAS +28%, SGB +14%. Should I book profits in small caps?" } } }) }}
                      style={{ width: '100%', padding: '16px 20px', borderRadius: 28, background: '#0F172A', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: 'none', cursor: 'pointer', boxShadow: 'none' }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: -0.5 }}>View All Funds</span>
                      </div>
                      <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'white', color: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ArrowRight size={18} strokeWidth={3} />
                      </div>
                    </button>
                  </div>
                </>
              }
              back={
                <>
                  {/* Back: Simple fund action list */}
                  <div style={{ marginBottom: 16, flexShrink: 0 }}>
                    <h3 style={{ fontSize: 24, fontWeight: 900, margin: 0, letterSpacing: -0.8 }}>What To Do</h3>
                    <p style={{ fontSize: 12, color: '#475569', fontWeight: 600, marginTop: 4 }}>AI verdict on each fund</p>
                  </div>

                  <section style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto', minHeight: 0 }}>
                    {[
                      { name: 'Quant Small Cap', ret: '+64%', val: '₹12.4L', tag: '📈 Book Profit', tagBg: '#FEF3C7', tagColor: '#92400E', hint: 'High risk — trim ₹2L' },
                      { name: 'HDFC MidCap',     ret: '+41%', val: '₹8.1L',  tag: '✅ Hold',        tagBg: '#ECFDF5', tagColor: '#065F46', hint: null },
                      { name: 'PPFAS Flexi',     ret: '+28%', val: '₹18.2L', tag: '✅ Hold',        tagBg: '#ECFDF5', tagColor: '#065F46', hint: null },
                      { name: 'SGB 2028',        ret: '+14%', val: '₹5.5L',  tag: '🛡️ Steady',     tagBg: '#F1F5F9', tagColor: '#475569', hint: null },
                      { name: 'ICICI Pru Value',  ret: '+4%',  val: '₹3.0L',  tag: '👀 Watch',      tagBg: '#FFFBEB', tagColor: '#92400E', hint: 'Below benchmark' },
                      { name: 'Axis Bluechip',   ret: '-3%',  val: '₹2.1L',  tag: '🚫 Exit',       tagBg: '#FEF2F2', tagColor: '#991B1B', hint: 'Negative return' },
                    ].map((f, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '10px 12px', background: 'rgba(255,255,255,0.55)', borderRadius: 14 }}>
                        {/* Left: Fund info */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 800, color: '#0F172A', lineHeight: 1.2 }}>{f.name}</div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                            <span style={{ fontSize: 16, fontWeight: 900, color: f.ret.startsWith('-') ? '#DC2626' : '#059669' }}>{f.ret}</span>
                            <span style={{ fontSize: 12, color: '#475569', fontWeight: 600 }}>{f.val}</span>
                          </div>
                          {f.hint && <div style={{ fontSize: 12, color: '#475569', fontWeight: 600, marginTop: 2 }}>{f.hint}</div>}
                        </div>
                        {/* Right: Action badge */}
                        <div style={{ background: f.tagBg, padding: '5px 10px', borderRadius: 10, fontSize: 12, fontWeight: 800, color: f.tagColor, whiteSpace: 'nowrap', flexShrink: 0 }}>{f.tag}</div>
                      </div>
                    ))}
                  </section>

                  <div style={{ padding: 10, background: '#ECFDF5', borderRadius: 12, marginTop: 8, fontSize: 12, fontWeight: 700, color: '#065F46', lineHeight: 1.4 }}>
                    ✅ 4 of 6 funds in green · Portfolio Sharpe 1.7 vs Nifty 1.2
                  </div>
                </>
              }
            />

            {/* ═══ Card 4: Goals — FLIPPABLE ═══ */}
            <FlipCard
              bg="linear-gradient(165deg, #FFF1F2 0%, #FFE4E6 100%)"
              front={
                <>
                  {/* Header: Pill Label + Circle Dot */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: 1.5, background: 'rgba(255,255,255,0.5)', padding: '10px 18px', borderRadius: 100 }}>
                      Life Goals
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 4, opacity: 0.6, marginTop: 10 }}>
                      <span>Flip</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
                    </div>
                  </div>

                  {/* Hero Content */}
                  <section style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Goal Progress</div>
                    <h4 style={{ fontSize: 44, fontWeight: 900, color: '#0F172A', marginBottom: 16, letterSpacing: -1.5, lineHeight: 1.0, fontFamily: type.display }}>
                      4 Goals
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {[
                        { label: 'Emergency Fund', pct: 100, color: '#10B981' },
                        { label: 'House Down-pay', pct: 68, color: '#E11D48' },
                        { label: 'Child Education', pct: 22, color: '#F59E0B' },
                        { label: 'Retirement', pct: 15, color: '#4F46E5' },
                      ].map((g, i) => (
                        <div key={i}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 3, color: '#0F172A' }}>
                            <span>{g.label}</span>
                            <span style={{ color: g.pct >= 100 ? '#10B981' : g.color }}>{g.pct}%</span>
                          </div>
                          <Bar value={g.pct} max={100} color={g.color} h={6} delay={i * 0.1} />
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Callout + CTA pinned to bottom */}
                  <div style={{ marginTop: 'auto' }}>
                    <div style={{ display: 'inline-flex', marginBottom: 12, maxWidth: '100%' }}>
                      <div style={{ background: '#FEF08A', border: '2px solid #0F172A', borderRadius: 14, padding: '9px 14px', fontSize: 13, fontWeight: 800, color: '#0F172A', boxShadow: 'none', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        🏠 House ₹12L away • 2.8 yrs
                      </div>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate('/advisor', { state: { activeItem: { id: 'life-goals', title: '4 Life Goals — Mixed Progress', subtitle: 'Emergency Fund done, House 68% (₹12L away in 2.8 yrs), Child Education 22%, Retirement 15%. Child SIP needs +₹5k/mo.', color: '#E11D48', icon: Target, benefit: '🏠 ₹12L to House', context: "Review my 4 life goals: Emergency Fund ₹6L (done), House Down-payment ₹20L (68% at ₹13.6L), Child Education ₹50L (22%), Retirement ₹3Cr (15%). Am I on track?" } } }) }}
                      style={{ width: '100%', padding: '16px 20px', borderRadius: 28, background: '#0F172A', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: 'none', cursor: 'pointer', boxShadow: 'none' }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: -0.5 }}>Plan Goals</span>
                      </div>
                      <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'white', color: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ArrowRight size={18} strokeWidth={3} />
                      </div>
                    </button>
                  </div>
                </>
              }
              back={
                <>
                  {/* Back: Goal Details */}
                  <div style={{ marginBottom: 16 }}>
                    <h3 style={{ fontSize: 24, fontWeight: 900, margin: 0, letterSpacing: -0.8 }}>Goal Tracker</h3>
                    <p style={{ fontSize: 12, color: '#475569', fontWeight: 600, marginTop: 4 }}>Progress, timeline & monthly need</p>
                  </div>

                  <section style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {[
                      { label: 'Emergency Fund', target: '₹6L', saved: '₹6.0L', pct: 100, color: '#10B981', horizon: 'Done ✓', sip: '—', status: 'Fully funded' },
                      { label: 'House Down-payment', target: '₹20L', saved: '₹13.6L', pct: 68, color: '#E11D48', horizon: 'Mar 2029', sip: '₹18k/mo', status: '₹6.4L remaining' },
                      { label: 'Child Education', target: '₹50L', saved: '₹11L', pct: 22, color: '#F59E0B', horizon: 'Jun 2040', sip: '₹12k/mo', status: '₹39L remaining • 14 yrs' },
                      { label: 'Retirement', target: '₹3Cr', saved: '₹45L', pct: 15, color: '#4F46E5', horizon: 'Apr 2050', sip: '₹25k/mo', status: '₹2.55Cr gap • 24 yrs' },
                    ].map((goal, i) => (
                      <div key={i} style={{ padding: '10px 12px', background: 'rgba(255,255,255,0.5)', borderRadius: 14 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ width: 8, height: 8, borderRadius: 4, background: goal.color }} />
                            <span style={{ fontSize: 14, fontWeight: 800 }}>{goal.label}</span>
                          </div>
                          <span style={{ fontSize: 13, fontWeight: 800, color: goal.color }}>{goal.saved}<span style={{ color: '#475569', fontWeight: 500, fontSize: 12 }}> / {goal.target}</span></span>
                        </div>
                        <Bar value={goal.pct} max={100} color={goal.color} h={5} delay={i * 0.1} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}>
                          <span style={{ fontSize: 12, color: '#475569', fontWeight: 600 }}>{goal.horizon} {goal.sip !== '—' ? `• SIP ${goal.sip}` : ''}</span>
                          <span style={{ fontSize: 12, fontWeight: 700, color: goal.pct >= 100 ? '#10B981' : '#475569' }}>{goal.status}</span>
                        </div>
                      </div>
                    ))}
                  </section>

                  <div style={{ padding: 14, background: '#FEF2F2', borderRadius: 14, marginTop: 'auto', fontSize: 13, fontWeight: 700, color: '#B91C1C', lineHeight: 1.4 }}>
                    ⚠️ Child Education SIP needs +₹5k/mo to stay on 12% XIRR track
                  </div>
                </>
              }
            />
        </ScrollRow>


      </motion.div>
      </motion.div>

      <MoneyMacroBoard navigate={navigate} />
      <MoneyAttentionBoard navigate={navigate} />

      {/* ─── Simulator Overlays (launched from Advisor) ─── */}
    </Page>
  )
}
