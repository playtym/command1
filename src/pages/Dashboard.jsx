import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  TrendingUp, TrendingDown, Shield, CreditCard, Zap, 
  ChevronRight, Sparkles, Receipt, Wallet, ArrowUpRight, Heart, ArrowRight,
  Award, Calendar, CheckCircle2, Flame
} from 'lucide-react'
import { Page, Card, ScrollRow, SectionLabel, FinancialStatTile } from '../components/UI'
import { Sparkline, Bar } from '../components/Charts'
import { getJSON, getString, setJSON, setString } from '../utils/storage'
import { useRoutePrefetch } from '../hooks/useRoutePrefetch'

/* ─── Modern Swiss Data ─── */
const portfolioValue = 7500000
const todayChange = 12400
const todayChangePercent = 0.17

const urgentItems = [
  { 
    id: 1,
    icon: Shield, 
    color: '#064E3B', 
    bgColor: '#ECFDF5',
    title: 'Creta Insurance Expiring', 
    subtitle: 'Renew in 12d',
    action: '12 days left',
    amount: '₹18.4 k',
    context: "My car insurance for the Creta is expiring in 12 days. The renewal quote is ₹18,400. Should I stick with this or shop around for a better deal?"
  },
  { 
    id: 2,
    icon: Zap, 
    color: '#7C2D12',
    bgColor: '#FFEDD5',
    title: 'Electricity Bill', 
    subtitle: 'BESCOM • 2 days',
    action: 'Knock it out',
    amount: '₹2.8 k',
    context: "I have an electricity bill of ₹2,840 due in 2 days. Please pay it from my salary account."
  },
]

const thisWeekActions = [
  {
    id: 1,
    icon: TrendingUp,
    color: '#FFFFFF',
    bg: '#1E293B',
    title: 'Keep an Eye',
    subtitle: 'Portfolio riding high',
    amount: 'Balance',
    value: '+₹2.4 L',
    meta: 'in 10y',
    context: "I have ₹15,000 surplus cash in my account. You suggested investing it. What's the best fund for this right now?"
  },
  {
    id: 2,
    icon: Shield,
    color: '#1E293B',
    bg: '#BFDBFE', // Light Blue
    title: 'Health Top-up',
    subtitle: '₹15L cover for the fam',
    amount: 'Explore',
    value: '₹267',
    meta: '/mo',
    context: "I'm interested in the ₹15L health insurance top-up for ₹267/month. Can you explain the coverage details?"
  },
  {
    id: 3,
    icon: CreditCard,
    color: '#1E293B',
    bg: '#E9D5FF', // Soft Purple
    title: 'Credit Score',
    subtitle: 'Quick win: lower utilization',
    amount: 'Boost',
    value: '+12',
    meta: 'pts',
    context: "How can I improve my credit score? It says keeping utilization under 30% helps. Currently at 45%."
  },
]

const recentTrans = [
  { id: 1, name: 'Uber', cat: 'Transport', amount: -450, time: '2h ago', icon: '🚗' },
  { id: 2, name: 'Zomato', cat: 'Food', amount: -624, time: '5h ago', icon: '🍔' },
  { id: 3, name: 'SIP Debit', cat: 'Invest', amount: -5000, time: 'Yesterday', icon: '📈' },
]

/* ─── Financial Pulse Score ─── */
const pulseCategories = [
  { label: 'Savings Rate', score: 82, color: '#10B981', tip: 'You save 28% of income', action: null },
  { label: 'Budget Health', score: 71, color: '#F59E0B', tip: '61% budget used — on track', action: 'Stay under ₹45k this month → +4 pts' },
  { label: 'Debt Ratio', score: 88, color: '#10B981', tip: 'Only 9% of net worth', action: null },
  { label: 'Goal Progress', score: 62, color: '#F59E0B', tip: '2 of 4 goals need a boost', action: 'Add ₹5k to Child Education SIP → +6 pts' },
  { label: 'Credit Health', score: 68, color: '#F97316', tip: 'Utilization at 20% — good', action: 'Pay HDFC mid-cycle → +3 pts' },
]
const overallPulse = Math.round(pulseCategories.reduce((s, c) => s + c.score, 0) / pulseCategories.length)

function FinancialPulse({ navigate }) {
  const [animScore, setAnimScore] = useState(0)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    let frame
    const start = performance.now()
    const duration = 1200
    const animate = (now) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setAnimScore(Math.round(eased * overallPulse))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [])

  const pulseColor = overallPulse >= 80 ? '#10B981' : overallPulse >= 60 ? '#F59E0B' : '#EF4444'
  const pulseLabel = overallPulse >= 80 ? 'Excellent' : overallPulse >= 70 ? 'Good' : overallPulse >= 60 ? 'Fair' : 'Needs Work'

  // SVG arc for the score gauge
  const radius = 54
  const circumference = Math.PI * radius // semicircle
  const offset = circumference - (animScore / 100) * circumference

  return (
    <div style={{
      background: '#FFFFFF', borderRadius: 20,
      border: '1px solid rgba(0,0,0,0.08)',
      padding: 20, overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Subtle glow */}
      <div style={{
        position: 'absolute', top: -30, right: -30, width: 160, height: 160,
        borderRadius: '50%', background: pulseColor, filter: 'blur(60px)', opacity: 0.1,
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, position: 'relative', zIndex: 1 }}>
        <div style={{ width: 32, height: 32, borderRadius: 10, background: `${pulseColor}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Heart size={16} color={pulseColor} strokeWidth={2.5} fill={pulseColor} />
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 800, color: '#78716C', textTransform: 'uppercase', letterSpacing: 1.5 }}>Financial Pulse</div>
        </div>
      </div>

      {/* Score Arc + Number */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 20 }}>
        <svg width={120} height={68} viewBox="0 0 120 68" style={{ flexShrink: 0 }}>
          {/* Track */}
          <path
            d="M 6 62 A 54 54 0 0 1 114 62"
            fill="none" stroke="#F1F5F9" strokeWidth={8} strokeLinecap="round"
          />
          {/* Fill */}
          <motion.path
            d="M 6 62 A 54 54 0 0 1 114 62"
            fill="none" stroke={pulseColor} strokeWidth={8} strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
          <text x="60" y="50" textAnchor="middle" style={{ fontSize: 32, fontWeight: 900, fill: '#0F172A' }}>{animScore}</text>
          <text x="60" y="64" textAnchor="middle" style={{ fontSize: 10, fontWeight: 700, fill: pulseColor, textTransform: 'uppercase', letterSpacing: 1 }}>{pulseLabel}</text>
        </svg>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', marginBottom: 6, lineHeight: 1.2 }}>
            You're doing well, Ankur.
          </div>
          <div style={{ fontSize: 13, fontWeight: 500, color: '#64748B', lineHeight: 1.5 }}>
            3 quick actions can push your score to <span style={{ fontWeight: 800, color: pulseColor }}>84</span>
          </div>
        </div>
      </div>

      {/* Category breakdown */}
      <div
        onClick={() => setExpanded(!expanded)}
        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: '#F8FAFC', borderRadius: 14, marginBottom: expanded ? 12 : 0, transition: 'margin 0.2s' }}
      >
        <div style={{ display: 'flex', gap: 4 }}>
          {pulseCategories.map((cat, i) => (
            <div key={i} style={{
              width: 28, height: 6, borderRadius: 3,
              background: cat.score >= 80 ? '#10B981' : cat.score >= 60 ? '#F59E0B' : '#EF4444',
              opacity: 0.8,
            }} />
          ))}
        </div>
        <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronRight size={16} color="#64748B" style={{ transform: 'rotate(90deg)' }} />
        </motion.div>
      </div>

      {/* Expandable detail */}
      <motion.div
        initial={false}
        animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ overflow: 'hidden' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 4 }}>
          {pulseCategories.map((cat, i) => (
            <div key={i} style={{ padding: '10px 12px', background: '#FAFAFA', borderRadius: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>{cat.label}</span>
                <span style={{ fontSize: 14, fontWeight: 900, color: cat.color, fontFamily: 'var(--mono)' }}>{cat.score}</span>
              </div>
              <div style={{ height: 4, borderRadius: 2, background: '#F1F5F9', overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${cat.score}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  style={{ height: '100%', borderRadius: 2, background: cat.color }}
                />
              </div>
              <div style={{ fontSize: 11, color: '#64748B', fontWeight: 500, marginTop: 4 }}>{cat.tip}</div>
              {cat.action && (
                <button
                  onClick={(e) => { e.stopPropagation(); navigate('/advisor', { state: { initialQuery: `Help me improve my Financial Pulse: ${cat.action}` } }) }}
                  style={{
                    marginTop: 6, padding: '6px 12px', borderRadius: 8,
                    background: `${cat.color}12`, border: `1px solid ${cat.color}30`,
                    color: cat.color, fontSize: 11, fontWeight: 700, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
                  }}
                >
                  <Zap size={12} /> {cat.action}
                </button>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

/* ─── Monthly Report Card ─── */
const monthlyGrades = [
  { category: 'Spending', grade: 'B+', score: 78, detail: '₹27.4K of ₹45K budget', color: '#F59E0B', trend: 'down', trendLabel: '−₹3.2K vs Jan' },
  { category: 'Investing', grade: 'A', score: 92, detail: 'All SIPs hit • +₹10K extra', color: '#10B981', trend: 'up', trendLabel: '+₹10K bonus invest' },
  { category: 'Debt', grade: 'A+', score: 96, detail: 'EMI on time • CC paid full', color: '#10B981', trend: 'same', trendLabel: 'Consistent 🎯' },
  { category: 'Goals', grade: 'B', score: 72, detail: 'House on track, Child needs ↑', color: '#F59E0B', trend: 'up', trendLabel: '+₹1.2L saved this month' },
  { category: 'Protection', grade: 'C+', score: 65, detail: 'Car insurance nearly expired', color: '#F97316', trend: 'down', trendLabel: 'Action needed' },
]
const overallGrade = (() => {
  const avg = Math.round(monthlyGrades.reduce((s, g) => s + g.score, 0) / monthlyGrades.length)
  if (avg >= 90) return 'A'
  if (avg >= 80) return 'B+'
  if (avg >= 70) return 'B'
  if (avg >= 60) return 'C+'
  return 'C'
})()
const overallAvg = Math.round(monthlyGrades.reduce((s, g) => s + g.score, 0) / monthlyGrades.length)

function MonthlyReportCard({ navigate }) {
  const [expanded, setExpanded] = useState(false)
  const month = new Date().toLocaleString('en-IN', { month: 'long', year: 'numeric' })

  return (
    <div style={{
      background: '#FFFFFF', borderRadius: 20, overflow: 'hidden',
      boxShadow: '0 4px 12px -4px rgba(0,0,0,0.06)',
      border: '1px solid rgba(0,0,0,0.04)'
    }}>
      {/* Header with grade */}
      <div style={{
        background: 'linear-gradient(135deg, #1E1B4B, #312E81)',
        padding: '24px 20px', color: 'white'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Calendar size={14} color="#A5B4FC" />
              <span style={{ fontSize: 12, fontWeight: 700, color: '#A5B4FC', textTransform: 'uppercase', letterSpacing: 0.8 }}>{month}</span>
            </div>
            <h3 style={{ fontSize: 24, fontWeight: 900, letterSpacing: -0.8, margin: 0, lineHeight: 1.1 }}>
              Monthly Report Card
            </h3>
          </div>
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.3 }}
            style={{
              width: 56, height: 56, borderRadius: 16,
              background: overallAvg >= 80 ? '#10B981' : overallAvg >= 60 ? '#F59E0B' : '#EF4444',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, fontWeight: 900, color: 'white',
              boxShadow: '0 4px 16px rgba(0,0,0,0.2)'
            }}
          >
            {overallGrade}
          </motion.div>
        </div>
        <div style={{ fontSize: 13, color: '#C7D2FE', fontWeight: 600, marginTop: 8 }}>
          Overall score: {overallAvg}/100 — {overallAvg >= 80 ? 'Great month!' : overallAvg >= 60 ? 'Room to improve' : 'Needs attention'}
        </div>
      </div>

      {/* Grade Bars - always show top 3, expandable for all */}
      <div style={{ padding: '16px 20px' }}>
        {monthlyGrades.slice(0, expanded ? monthlyGrades.length : 3).map((g, i) => (
          <motion.div
            key={g.category}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            style={{ marginBottom: 14 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: '#0F172A' }}>{g.category}</span>
                <span style={{
                  fontSize: 13, fontWeight: 900, color: g.color,
                  background: `${g.color}15`, padding: '2px 8px', borderRadius: 6
                }}>{g.grade}</span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8' }}>{g.detail}</span>
            </div>
            <Bar value={g.score} max={100} color={g.color} h={6} delay={i * 0.1} />
            <div style={{ fontSize: 11, fontWeight: 700, color: g.trend === 'up' ? '#059669' : g.trend === 'down' ? '#DC2626' : '#64748B', marginTop: 3 }}>
              {g.trend === 'up' ? '↑' : g.trend === 'down' ? '↓' : '→'} {g.trendLabel}
            </div>
          </motion.div>
        ))}
        
        <button
          onClick={() => setExpanded(e => !e)}
          style={{
            width: '100%', padding: '10px', borderRadius: 12,
            background: '#F8FAFC', border: '1px solid #E2E8F0',
            cursor: 'pointer', fontSize: 13, fontWeight: 700, color: '#64748B',
            marginTop: 4, display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
        >
          {expanded ? 'Show Less' : `Show All ${monthlyGrades.length} Categories`}
        </button>
      </div>

      {/* Bottom CTA */}
      <div style={{ padding: '0 20px 20px' }}>
        <button
          onClick={() => navigate('/advisor', { state: { initialQuery: `Give me a detailed monthly financial review for ${month}. My scores: ${monthlyGrades.map(g => `${g.category}: ${g.grade} (${g.score}/100)`).join(', ')}. Overall: ${overallGrade}. What should I focus on improving next month?` } })}
          style={{
            width: '100%', padding: '16px 20px', borderRadius: 28,
            background: '#0F172A', color: 'white', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            fontSize: 14, fontWeight: 800
          }}
        >
          <Award size={18} /> Get Detailed Review
        </button>
      </div>
    </div>
  )
}

/* ─── Daily Money Minute ─── */
const dailyTips = [
  { id: 'tip-1', emoji: '💡', title: 'Quick Win', subtitle: 'Move ₹5K to your FD and earn ₹350/yr extra', color: '#F59E0B', bg: '#FFFBEB', action: 'Do it now', query: "I want to move ₹5,000 from my savings to a fixed deposit. What's the best FD rate right now?" },
  { id: 'tip-2', emoji: '📊', title: 'Did You Know?', subtitle: 'Your Zomato spend is 2x your SIP amount', color: '#EF4444', bg: '#FEF2F2', action: 'See breakdown', query: "Show me a comparison between my food delivery spending and my SIP investments. Help me rebalance." },
  { id: 'tip-3', emoji: '🎯', title: '60-Second Challenge', subtitle: 'Set up auto-pay for your credit card', color: '#4F46E5', bg: '#EEF2FF', action: 'Set up', query: "Help me set up auto-pay for my HDFC credit card to avoid late fees and improve my credit score." },
  { id: 'tip-4', emoji: '🏆', title: 'Streak: 5 Days', subtitle: 'You checked your finances 5 days in a row!', color: '#10B981', bg: '#ECFDF5', action: 'Keep going', query: "I've been checking my finances daily for 5 days. What habits should I build to make the most of this momentum?" },
]

function DailyMoneyMinute({ navigate, prefetchPath }) {
  const [dismissed, setDismissed] = useState(() => {
    try {
      const stored = getJSON('command_daily_dismissed', [])
      const today = new Date().toDateString()
      const lastDate = getString('command_daily_date', '')
      if (lastDate !== today) {
        setString('command_daily_date', today)
        setJSON('command_daily_dismissed', [])
        return []
      }
      return stored
    } catch { return [] }
  })

  const activeTips = dailyTips.filter(t => !dismissed.includes(t.id))

  const dismiss = (id) => {
    const next = [...dismissed, id]
    setDismissed(next)
    setJSON('command_daily_dismissed', next)
  }

  if (activeTips.length === 0) return null

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Flame size={14} color="#F59E0B" />
        <span style={{ fontSize: 11, fontWeight: 800, color: '#78716C', textTransform: 'uppercase', letterSpacing: 1.5 }}>
          Daily Money Minute
        </span>
        <div style={{
          marginLeft: 'auto', fontSize: 10, fontWeight: 800,
          color: '#10B981', background: '#ECFDF5', padding: '4px 10px', borderRadius: 100
        }}>
          {activeTips.length} tips
        </div>
      </div>
      <ScrollRow gap={12} style={{ paddingBottom: 12 }}>
        {activeTips.map((tip, i) => (
          <motion.div
            key={tip.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            style={{
              minWidth: 260, scrollSnapAlign: 'center',
              background: tip.bg, borderRadius: 20, padding: 20,
              border: `1px solid ${tip.color}20`,
              position: 'relative', overflow: 'hidden'
            }}
          >
            {/* Dismiss button */}
            <button
              onClick={(e) => { e.stopPropagation(); dismiss(tip.id) }}
              style={{
                position: 'absolute', top: 12, right: 12,
                width: 24, height: 24, borderRadius: 12,
                background: 'rgba(0,0,0,0.06)', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, color: '#94A3B8', fontWeight: 800
              }}
            >
              ✕
            </button>

            <div style={{ fontSize: 28, marginBottom: 10 }}>{tip.emoji}</div>
            <div style={{ fontSize: 12, fontWeight: 800, color: tip.color, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 }}>
              {tip.title}
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', lineHeight: 1.4, marginBottom: 14 }}>
              {tip.subtitle}
            </div>
            <button
              onClick={() => navigate('/advisor', { state: { initialQuery: tip.query } })}
              onMouseEnter={() => prefetchPath('/advisor')}
              onFocus={() => prefetchPath('/advisor')}
              onTouchStart={() => prefetchPath('/advisor')}
              style={{
                padding: '10px 18px', borderRadius: 12,
                background: tip.color, color: 'white', border: 'none',
                fontSize: 13, fontWeight: 800, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
              }}
            >
              {tip.action} <ArrowRight size={14} />
            </button>
          </motion.div>
        ))}
      </ScrollRow>
    </div>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const prefetch = useRoutePrefetch()
  const currentHour = new Date().getHours()
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening'
  const prefetchPath = (path) => prefetch([path])

  return (
    <Page paddingTop={100} bg="var(--bg-2)">
      {/* ─── Header ─── */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ marginBottom: 28 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#064E3B' }} />
          <span style={{ fontSize: 13, fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: 1.5 }}>
            Overview
          </span>
        </div>
        <h1 style={{ fontSize: 38, fontWeight: 900, letterSpacing: -1.5, color: '#0F172A', lineHeight: 1.05 }}>
          Good morning,<br/>Ankur<span style={{ color: '#F97316' }}>.</span>
        </h1>
      </motion.div>

      {/* ─── Net Worth Hero ─── */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div style={{ 
          padding: 'clamp(24px, 5vw, 36px) clamp(20px, 4vw, 32px) clamp(20px, 4vw, 32px)', 
          background: '#FFFFFF', // New Clean White  
          borderRadius: 24,
          border: '1px solid rgba(0,0,0,0.08)',
          boxShadow: 'none',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative Loop/Swirl (CSS) - Now Glowing Orbs to match Action.jsx */}
          <div style={{
            position: 'absolute', top: -40, right: -40, width: 220, height: 220,
            borderRadius: '50%', background: '#064E3B', 
            filter: 'blur(50px)', opacity: 0.08,
            pointerEvents: 'none'
          }} />
          <div style={{
            position: 'absolute', bottom: -60, left: -40, width: 180, height: 180,
            borderRadius: '50%', background: '#10B981', 
            filter: 'blur(60px)', opacity: 0.12,
            pointerEvents: 'none'
          }} />

          {/* Top Label */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1, marginBottom: 24 }}>
             <div style={{ 
                fontSize: 12, fontWeight: 800, color: '#0F172A', 
                textTransform: 'uppercase', letterSpacing: 1.5,
                background: '#F8FAFC', padding: '10px 18px', borderRadius: 100
            }}>
                Net Worth
            </div>
            
             <div style={{ 
              backgroundColor: '#ECFDF5', 
              color: '#064E3B', 
              padding: '8px 16px', 
              borderRadius: 100,
              fontSize: 14, fontWeight: 800,
              display: 'flex', alignItems: 'center', gap: 6,
              boxShadow: 'none'
            }}>
              <TrendingUp size={16} strokeWidth={3} />
              {todayChangePercent}%
            </div>
          </div>

          <div>
             <h2 style={{ fontSize: 'clamp(48px, 14vw, 64px)', fontWeight: 900, letterSpacing: -1.5, marginBottom: 4, lineHeight: 0.9, color: '#0F172A' }}>
                ₹75.0<span style={{ opacity: 0.4, fontSize: 36, fontWeight: 700, marginLeft: 4 }}>L</span>
             </h2>
             <p style={{ fontSize: 16, fontWeight: 600, color: '#64748B', marginTop: 12 }}>+₹12.4k today</p>
          </div>
          
          <div style={{ marginTop: 42, position: 'relative', zIndex: 1, opacity: 1 }}>
            <Sparkline 
              data={[468, 471, 474, 476, 473, 475, 478, 474, 477, 479]} 
              width={300} 
              height={56} 
              color="#10B981" 
              strokeWidth={4}
            />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.11 }}
        style={{ marginTop: 12 }}
      >
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ flex: 1 }}>
            <FinancialStatTile label="Net Worth" value="₹75.0L" theme="neutral" />
          </div>
          <div style={{ flex: 1 }}>
            <FinancialStatTile label="Today" value={`+${todayChangePercent}%`} theme="success" />
          </div>
          <div style={{ flex: 1 }}>
            <FinancialStatTile label="Urgent" value={`${urgentItems.length}`} theme="warning" />
          </div>
        </div>
      </motion.div>

      {/* ─── Daily Money Minute ─── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12 }}
        style={{ marginTop: 32 }}
      >
        <DailyMoneyMinute navigate={navigate} prefetchPath={prefetchPath} />
      </motion.div>

      {/* ─── Quick Actions Grid ─── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.13 }}
        style={{ marginTop: 32 }}
      >
        <SectionLabel color="#064E3B">Quick Actions</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {[
            { emoji: '🎯', label: 'Goals', path: '/goals' },
            { emoji: '📈', label: 'Start SIP', path: '/sip' },
            { emoji: '📊', label: 'Tax Filing', path: '/tax-filing' },
            { emoji: '🛡️', label: 'Insurance', path: '/insurance' },
            { emoji: '💳', label: 'Credit Score', path: '/credit-score' },
            { emoji: '🏦', label: 'Link Banks', path: '/onboarding' },
            { emoji: '🧠', label: 'Advisor', path: '/advisor' },
            { emoji: '🏆', label: 'Rewards', path: '/rewards' },
          ].map((a, i) => (
            <motion.button key={i} whileTap={{ scale: 0.92 }} onClick={() => navigate(a.path)}
              onMouseEnter={() => prefetchPath(a.path)}
              onFocus={() => prefetchPath(a.path)}
              onTouchStart={() => prefetchPath(a.path)}
              style={{ padding: '16px 4px', borderRadius: 14, border: '1px solid rgba(0,0,0,0.06)', background: '#FFFFFF', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              <span style={{ fontSize: 24 }}>{a.emoji}</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#0F172A' }}>{a.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* ─── Financial Pulse Score ─── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        style={{ marginTop: 32 }}
      >
        <FinancialPulse navigate={navigate} />
      </motion.div>

      {/* ─── Monthly Report Card ─── */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.18 }}
        style={{ marginTop: 32 }}
      >
        <MonthlyReportCard navigate={navigate} />
      </motion.div>

      {/* ─── Notification Bubbles (Urgent) ─── */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ marginTop: 32 }}
      >
        <SectionLabel color="#064E3B">Worth a Look</SectionLabel>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {urgentItems.map((item) => (
            <div key={item.id} 
              style={{ 
                padding: 18, 
                background: '#FFFFFF',
                borderRadius: 20,
                display: 'flex', alignItems: 'center', gap: 14,
                boxShadow: 'none',
                border: '1px solid rgba(0,0,0,0.08)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onClick={() => navigate('/advisor', { state: { initialQuery: item.context } })}
              onMouseEnter={() => prefetchPath('/advisor')}
              onFocus={() => prefetchPath('/advisor')}
              onTouchStart={() => prefetchPath('/advisor')}
            >
              {/* Glow */}
              <div style={{
                position: 'absolute', top: -30, left: -30, width: 100, height: 100,
                background: item.bgColor, opacity: 0.25, filter: 'blur(40px)', borderRadius: '50%'
              }} />

              <div style={{ 
                width: 44, height: 44, borderRadius: 16, 
                background: item.bgColor, 
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: item.color,
                zIndex: 1,
                flexShrink: 0,
                boxShadow: 'none'
              }}>
                <item.icon size={22} strokeWidth={2.5} />
              </div>
              <div style={{ flex: 1, zIndex: 1, minWidth: 0 }}>
                <h4 style={{ fontSize: 16, fontWeight: 800, color: '#0F172A', letterSpacing: -0.6, marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                   <span style={{ fontSize: 11, fontWeight: 800, color: item.color, background: `${item.bgColor}40`, padding: '4px 10px', borderRadius: 100, letterSpacing: 0.5, backdropFilter: 'blur(4px)' }}>
                      {item.action}
                   </span>
                   <span style={{ fontSize: 13, color: '#64748B', fontWeight: 600 }}>{item.subtitle.split('•')[0]}</span>
                </div>
              </div>
              <div style={{ textAlign: 'right', zIndex: 1 }}>
                 <div style={{ fontSize: 19, fontWeight: 900, color: '#0F172A', letterSpacing: -0.8 }}>{item.amount}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ─── Suggested For You (Cards) ─── */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        style={{ marginTop: 32 }}
      >
        <SectionLabel color="#F97316">Suggested For You</SectionLabel>

        <ScrollRow gap={16} style={{ paddingBottom: 12 }}>
          {thisWeekActions.map((action, i) => (
            <div 
              key={i}
              style={{ 
                minWidth: 260, 
                scrollSnapAlign: 'center',
                background: action.color === '#FFFFFF' ? '#1E293B' : '#FFFFFF',
                borderRadius: 24,
                padding: 'clamp(20px, 5vw, 32px)',
                border: '1px solid rgba(0,0,0,0.08)',
                boxShadow: 'none',
                position: 'relative',
                overflow: 'hidden',
                color: action.color === '#FFFFFF' ? 'white' : '#0F172A'
              }}
              onClick={() => navigate('/advisor', { state: { initialQuery: action.context } })}
              onMouseEnter={() => prefetchPath('/advisor')}
              onFocus={() => prefetchPath('/advisor')}
              onTouchStart={() => prefetchPath('/advisor')}
            >
              {/* Glow */}
              <div style={{
                  position: 'absolute', top: -50, right: -50, width: 200, height: 200,
                  borderRadius: '50%', background: action.color === '#FFFFFF' ? 'rgba(255,255,255,0.05)' : action.bg,
                  filter: 'blur(60px)', opacity: 0.2,
                  pointerEvents: 'none'
              }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40 }}>
                <div style={{ 
                    padding: '8px 16px', 
                    background: action.color === '#FFFFFF' ? 'rgba(255,255,255,0.1)' : '#F1F5F9', 
                    backdropFilter: 'blur(8px)',
                    color: action.color === '#FFFFFF' ? 'white' : '#64748B',
                    borderRadius: 100, fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1
                }}>
                    {action.title}
                </div>
              </div>
              
              <div style={{ marginBottom: 32, position: 'relative', zIndex: 1 }}>
                 <div style={{ fontSize: 'clamp(28px, 8vw, 36px)', fontWeight: 900, letterSpacing: -2, lineHeight: 1, marginBottom: 8 }}>{action.value}</div>
                 <div style={{ fontSize: 14, fontWeight: 600, opacity: 0.7 }}>{action.subtitle}</div>
              </div>

              <div style={{ 
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                paddingTop: 24, borderTop: `1px solid ${action.color === '#FFFFFF' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}` 
              }}>
                <span style={{ fontSize: 16, fontWeight: 800 }}>{action.amount}</span>
                <div style={{ 
                  width: 44, height: 44, borderRadius: 16, 
                  background: action.color === '#FFFFFF' ? 'white' : '#0F172A', 
                  color: action.color === '#FFFFFF' ? '#0F172A' : 'white',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: 'none'
                }}>
                  <ArrowUpRight size={22} strokeWidth={3} />
                </div>
              </div>
            </div>
          ))}
        </ScrollRow>
      </motion.div>

      {/* ─── Recent Activity List ─── */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        style={{ marginTop: 32 }}
      >
        <SectionLabel color="#EA580C" right="See all">Recent Activity</SectionLabel>
        
        <div style={{ background: 'white', borderRadius: 20, padding: 8, boxShadow: 'none', border: '1px solid rgba(0,0,0,0.08)' }}>
          {recentTrans.map((t, i) => (
            <div key={t.id} style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
              padding: '18px 16px',
              borderBottom: i < recentTrans.length - 1 ? '1px solid #F5F5F4' : 'none'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ 
                  width: 44, height: 44, borderRadius: 14, 
                  background: '#F5F5F4', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20
                }}>
                  {t.icon}
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#1C1917' }}>{t.name}</div>
                  <div style={{ fontSize: 13, color: '#78716C', fontWeight: 500 }}>{t.time}</div>
                </div>
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: t.amount < 0 ? '#1C1917' : '#059669' }}>
                {t.amount < 0 ? '-' : '+'}₹{Math.abs(t.amount)}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </Page>
  )
}
