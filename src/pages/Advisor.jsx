import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, Sparkles, ChevronLeft, ArrowRight, 
  Shield, TrendingUp, Zap, CreditCard, Globe, Activity,
  Wallet, PiggyBank, Receipt, School, Heart,
  AlertTriangle, Target, Flame, ChevronRight, CheckCircle2,
  Newspaper, X, ChevronDown, Play, Bookmark, Share2, ThumbsUp
} from 'lucide-react'
import { Page, ScrollRow, stagger, SectionLabel, ListRow } from '../components/UI'
import { Bar, SegmentBar, Donut, GaugeArc, Sparkline } from '../components/Charts'
import { getJSON, setJSON } from '../utils/storage'

/* ─── News Feed Data (Holdings-related) ─── */
const holdingsNews = [
  {
    id: 'n1',
    category: 'PORTFOLIO',
    source: 'Moneycontrol',
    time: '2h ago',
    emoji: '📈',
    bg1: '#67E38B', bg2: '#67E38B',
    headline: 'Small Cap Rally Extends — Quant Small Cap Hits New ATH',
    body: 'The BSE Small Cap index rose 2.3% today, pushing your Quant Small Cap Fund to a new all-time high. Your holding is now up +68% since purchase. Analysts suggest booking partial profits as valuations stretch to 32x PE.',
    impact: '+₹14,200 today',
    impactColor: '#10B981',
    holding: 'Quant Small Cap Fund',
    cta: 'Should I book profits?',
    tags: ['Small Cap', 'Quant MF', 'ATH'],
  },
  {
    id: 'n2',
    category: 'MACRO',
    source: 'ET Markets',
    emoji: '🏦',
    time: '4h ago',
    bg1: '#8ED5FF', bg2: '#8ED5FF',
    headline: 'RBI Holds Rates at 6.5% — What It Means for Your Debt Funds',
    body: 'The RBI kept the repo rate unchanged at 6.5% for the 8th consecutive time. Your HDFC Short Term Debt Fund benefits from stable rates — expect continued 7.1-7.4% returns. Bond yields may soften in H2, boosting NAVs.',
    impact: 'Positive for Debt',
    impactColor: '#60A5FA',
    holding: 'HDFC Short Term Debt',
    cta: 'Impact on my portfolio?',
    tags: ['RBI', 'Interest Rates', 'Debt'],
  },
  {
    id: 'n3',
    category: 'STOCK ALERT',
    source: 'LiveMint',
    emoji: '⚡',
    time: '6h ago',
    bg1: '#D9D4D4', bg2: '#D9D4D4',
    headline: 'Parag Parikh Flexi Cap Reduces GOOG Position by 15%',
    body: 'Your Parag Parikh Flexi Cap Fund trimmed its Google (Alphabet) holding by 15% in the latest portfolio disclosure. The fund manager cited stretched US tech valuations. The fund also added 3% to ITC and 2% to HDFC Bank.',
    impact: 'Fund rebalanced',
    impactColor: '#F59E0B',
    holding: 'Parag Parikh Flexi Cap',
    cta: 'Is this fund still good?',
    tags: ['PPFAS', 'Google', 'Rebalance'],
  },
  {
    id: 'n4',
    category: 'GOLD',
    source: 'Bloomberg',
    emoji: '🪙',
    time: '8h ago',
    bg1: '#FFD36A', bg2: '#FFD36A',
    headline: 'Gold Breaks ₹72,000 — Your SGB Returns Hit 14.2%',
    body: 'Gold prices surged past ₹72,000/10g driven by geopolitical tensions and central bank buying. Your Sovereign Gold Bonds (SGB 2028) are now yielding 14.2% XIRR including the 2.5% coupon. Capital gains at maturity remain completely tax-free.',
    impact: '+₹8,400 this month',
    impactColor: '#F59E0B',
    holding: 'SGB 2028',
    cta: 'Should I buy more gold?',
    tags: ['Gold', 'SGB', 'Safe Haven'],
  },
  {
    id: 'n5',
    category: 'TAX',
    source: 'ClearTax',
    emoji: '📋',
    time: '1d ago',
    bg1: '#A8F0C4', bg2: '#A8F0C4',
    headline: '20 Days Left: ₹33K in Tax Savings Still Unclaimed',
    body: 'March 31 deadline is approaching. You still have ₹50K NPS headroom (saves ₹15.6K), ₹18K 80C gap, and parents\' health insurance 80D deduction available. Total unclaimed refund: ₹33,600. Takes 30 minutes to fix.',
    impact: '₹33,600 refund',
    impactColor: '#10B981',
    holding: 'Tax Planning',
    cta: 'Fix my tax gaps now',
    tags: ['Tax', '80CCD', 'Deadline'],
  },
  {
    id: 'n6',
    category: 'SPENDING',
    source: 'Command AI',
    emoji: '🍕',
    time: '1d ago',
    bg1: '#FF8D63', bg2: '#FF8D63',
    headline: 'Zomato Spend Hit ₹8.4K This Month — 37% Over Budget',
    body: 'Your food delivery spending has been trending up for 3 consecutive months. At this rate, you\'ll spend ₹1L/year on delivery alone. Cutting just 2 orders/week saves ₹24K/year — enough for a weekend trip to Goa.',
    impact: '₹24K/yr at stake',
    impactColor: '#EF4444',
    holding: 'Monthly Budget',
    cta: 'Help me cut this down',
    tags: ['Food', 'Budget', 'Zomato'],
  },
]

/* ─── Quick Topic Cards (shown when landing on AI tab directly) ─── */
const quickTopics = [
  {
    id: 'portfolio',
    icon: TrendingUp,
    color: '#10B981',
    bg: '#ECFDF5',
    title: 'Portfolio Checkup',
    subtitle: 'XIRR, allocation, red flags — the works',
    context: "Give me a quick health check of my investment portfolio — XIRR, allocation balance, and any risk flags.",
  },
  {
    id: 'tax',
    icon: Receipt,
    color: '#4F46E5',
    bg: '#EEF2FF',
    title: 'Tax Hacks',
    subtitle: 'Up to ₹33K you might be leaving behind',
    context: "Help me find any unclaimed tax deductions I can still use this financial year — 80C, 80CCD, 80D etc.",
  },
  {
    id: 'spend',
    icon: CreditCard,
    color: '#EF4444',
    bg: '#FEF2F2',
    title: 'Where\'s My Money Going?',
    subtitle: 'Full spending breakdown — no judgment',
    context: "Do a full audit of my monthly spending — categorize it, flag overspends, and suggest savings.",
  },
  {
    id: 'goals',
    icon: PiggyBank,
    color: '#F59E0B',
    bg: '#FFFBEB',
    title: 'Am I On Track?',
    subtitle: 'Goals, emergency fund, school fees',
    context: "Am I on track for my financial goals? Check my ₹1Cr target, emergency fund, and school fee planning.",
  },
]

/* ─── Action Items (mirrored from Action tab — the most important) ─── */
const urgentActions = [
  {
    id: 'portfolio-rebalance',
    icon: AlertTriangle,
    color: '#D97706',
    title: 'Stocks partying at 77% (target: 60%)',
    detail: 'Time to take ₹1.2L off the dance floor and into debt.',
    impact: 'Lock Gains',
    query: "My debt allocation is just 12% against a target of 30%. Help me rebalance by moving ₹1.2L from high-risk equity.",
  },
  {
    id: 'insurance-gap',
    icon: Shield,
    color: '#B91C1C',
    title: '₹15L health cover gap — oof',
    detail: 'Mumbai ICU = ₹10L. Your cover = ₹5L. Top-up = ₹267/mo.',
    impact: '₹267/mo Fix',
    query: "Explain the gap in my health insurance compared to Mumbai hospital rates.",
  },
  {
    id: 'tax-nps',
    icon: Receipt,
    color: '#4338CA',
    title: '₹15.6K tax refund waiting for you',
    detail: 'Drop ₹50K in NPS. The government literally pays you back.',
    impact: '₹15.6K back',
    query: "Help me understand Section 80CCD(1B) and why investing ₹50K saves me ₹15.6K?",
  },
  {
    id: 'insurance-review',
    icon: CreditCard,
    color: '#059669',
    title: 'Save ₹4K/yr on car insurance. Easy.',
    detail: 'ICICI Lombard = same coverage as HDFC Ergo, minus ₹4K.',
    impact: '₹4K saved',
    query: "I noticed you're paying ₹18k for HDFC Ergo. ICICI Lombard offers better coverage for ₹14k. Shall we switch?",
  },
  {
    id: 'idle-cash',
    icon: Wallet,
    color: '#047857',
    title: '₹1.3L earning 3%. Yawn.',
    detail: 'Liquid fund does 7.2% with the same liquidity. Extra ₹4.9K/yr.',
    impact: '+₹4.9K/yr',
    query: "Analyze my HDFC idle cash. Why is a Liquid Fund better than my savings account?",
  },
  {
    id: 'zomato-spend',
    icon: Flame,
    color: '#B45309',
    title: 'Zomato: ₹8.4K this month. Sheesh.',
    detail: 'Drop 2 orders/week and that\'s ₹24K/yr saved. Weekend trip money.',
    impact: '₹24K/yr',
    query: "Analyze my food delivery spending trends and suggest a realistic budget.",
  },
]

/* ─── Review items — not urgent, for whenever ─── */
const reviewItems = [
  {
    id: 'house-goal',
    icon: Target,
    color: '#EC4899',
    label: 'Goals',
    title: 'House fund ₹12L short • 2.8 yrs',
    detail: 'Bump SIP by ₹5K and you\'re there in 2.1 yrs.',
    query: "My house down-payment goal is ₹12L short. I'm saving ₹15K/mo. How can I close this gap faster?",
  },
  {
    id: 'platinum-push',
    icon: Zap,
    color: '#D97706',
    label: 'Rewards',
    title: '150 pts to Platinum — so close!',
    detail: '3 challenges = 700 pts. Platinum is right there.',
    query: "I'm 150 points away from Platinum. I have 3 active challenges worth 700 pts total. What's the fastest path?",
  },
  {
    id: 'credit-score',
    icon: TrendingUp,
    color: '#10B981',
    label: 'Health',
    title: 'Credit utilization 45% — easy fix',
    detail: 'Pay ₹20K mid-cycle. Score jumps +15-25 pts in a month.',
    query: "How can I improve my credit score? It says keeping utilization under 30% helps. Currently at 45%.",
  },
  {
    id: 'small-cap-trim',
    icon: Activity,
    color: '#8B5CF6',
    label: 'Money',
    title: 'Small Cap at 24% — book some wins?',
    detail: 'Quant\'s up +64%. Perfect time to skim ₹2L into something calmer.',
    query: "Should I trim Small Cap? My allocation is 24% against a 15% target. Quant Small Cap has +64% gains.",
  },
  {
    id: 'expenses-funding',
    icon: AlertTriangle,
    color: '#F59E0B',
    label: 'Spend',
    title: '2 big bills need a plan',
    detail: 'Vacation ₹80K (Jun) + Insurance ₹45K (Jul). Let\'s figure it out.',
    query: "I have two upcoming expenses that need funding — Vacation ₹80K in June and Insurance ₹45K in July. Help me plan where the money comes from.",
  },
]

const suggestedPrompts = [
  "How much tax can I still save? Be honest.",
  "Which card should I swipe for groceries?",
  "Is my emergency fund actually enough?",
  "Should I bump up my SIP?",
]


/* ─── Context Cards (Injected into chat) ─── */
const ContextCard = ({ data }) => {
  if (!data) return null
  return (
    <div style={{ marginTop: 16, marginBottom: 4 }}>
      <div style={{
        background: '#FFFFFF',
        borderRadius: 18,
        padding: 18,
        boxShadow: 'none',
        border: '1px solid rgba(15,23,42,0.12)',
        overflow: 'hidden',
        position: 'relative'
      }}>
         {/* Background Gradient */}
         <div style={{
             position: 'absolute', top: 0, left: 0, right: 0, height: 6,
             background: data.bg || '#F1F5F9'
         }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
           <div>
              <div style={{ 
                  fontSize: 12, fontWeight: 800, color: data.color, 
                  textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 
              }}>
                  {data.label}
              </div>
              <h4 style={{ 
                  fontSize: 18, fontWeight: 800, color: '#0F172A', 
                  margin: 0, letterSpacing: -0.5, lineHeight: 1.1 
              }}>
                  {data.title}
              </h4>
           </div>
        </div>

        <p style={{ fontSize: 13, color: '#64748B', lineHeight: 1.5, fontWeight: 500, marginBottom: 16 }}>
            {data.desc}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {data.impact && (
                 <div style={{
                    background: '#FEF08A', 
                    border: '2px solid #0F172A',
                    borderRadius: 12, padding: '6px 14px',
                    fontSize: 12, fontWeight: 800, color: '#0F172A',
                    boxShadow: 'none',
                    transform: 'rotate(-2deg)'
                 }}>
                    {data.impact}
                 </div>
            )}
            
            {data.cta && (
                <button style={{
                    background: '#0F172A', color: 'white',
                  padding: '9px 16px', borderRadius: 100, border: 'none',
                  fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6,
                    cursor: 'pointer'
                }}>
                    {data.cta} <ArrowRight size={16} />
                </button>
            )}
        </div>
      </div>
    </div>
  )
}

/* ─── Micro-Commitments (inline pledges inside chat) ─── */
const MicroCommitments = ({ commitments }) => {
  const [checked, setChecked] = useState(() => {
    return getJSON('command_advisor_pledges', {})
  })

  const toggle = (id) => {
    setChecked(prev => {
      const next = { ...prev, [id]: !prev[id] }
      setJSON('command_advisor_pledges', next)
      return next
    })
  }

  if (!commitments?.length) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        background: 'linear-gradient(135deg, #F0FDF4, #ECFDF5)',
        borderRadius: 20,
        padding: 20,
        marginTop: 12,
        border: '1px solid #BBF7D0'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <Target size={16} color="#059669" />
        <span style={{ fontSize: 13, fontWeight: 800, color: '#059669', textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Your Micro-Commitments
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {commitments.map(c => (
          <motion.button
            key={c.id}
            whileTap={{ scale: 0.97 }}
            onClick={() => toggle(c.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 12,
              background: checked[c.id] ? '#D1FAE5' : '#FFFFFF',
              border: checked[c.id] ? '2px solid #34D399' : '2px solid #E2E8F0',
              borderRadius: 14, padding: '12px 16px',
              cursor: 'pointer', transition: 'all 0.2s',
              textAlign: 'left', width: '100%'
            }}
          >
            <div style={{
              width: 24, height: 24, borderRadius: 8,
              background: checked[c.id] ? '#059669' : '#F1F5F9',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, transition: 'all 0.2s'
            }}>
              {checked[c.id] && <CheckCircle2 size={16} color="white" />}
            </div>
            <span style={{
              fontSize: 14, fontWeight: 600, flex: 1,
              color: checked[c.id] ? '#065F46' : '#334155',
              textDecoration: checked[c.id] ? 'line-through' : 'none'
            }}>
              {c.text}
            </span>
            <span style={{
              fontSize: 12, fontWeight: 800,
              color: checked[c.id] ? '#059669' : '#94A3B8',
              background: checked[c.id] ? '#A7F3D0' : '#F1F5F9',
              padding: '4px 10px', borderRadius: 8
            }}>
              +{c.points} pts
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}

/* ─── TikTok-Style News Feed Viewer (Full-screen overlay) ─── */
const NewsFeedViewer = ({ news, startIndex = 0, onClose, onAskAI }) => {
  const [currentIndex, setCurrentIndex] = useState(startIndex)
  const [dragY, setDragY] = useState(0)
  const [saved, setSaved] = useState({})
  const item = news[currentIndex]

  const goNext = () => setCurrentIndex(i => Math.min(i + 1, news.length - 1))
  const goPrev = () => setCurrentIndex(i => Math.max(i - 1, 0))

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 99999,
        background: '#000', color: '#fff',
        display: 'flex', flexDirection: 'column',
        userSelect: 'none', touchAction: 'none',
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -60 }}
          transition={{ duration: 0.3 }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.3}
          onDrag={(e, info) => setDragY(info.offset.y)}
          onDragEnd={(e, info) => {
            setDragY(0)
            if (info.offset.y < -80) goNext()
            else if (info.offset.y > 80) goPrev()
            else if (info.offset.y > 150) onClose()
          }}
          style={{
            position: 'absolute', inset: 0,
            background: `linear-gradient(160deg, ${item.bg1}, ${item.bg2})`,
            display: 'flex', flexDirection: 'column',
          }}
        >
          {/* Progress dots */}
          <div style={{ padding: '14px 16px 0', display: 'flex', gap: 4, zIndex: 2 }}>
            {news.map((_, i) => (
              <div key={i} style={{
                flex: 1, height: 3, borderRadius: 10,
                background: i <= currentIndex ? '#fff' : 'rgba(255,255,255,0.25)',
                transition: 'background 0.3s'
              }} />
            ))}
          </div>

          {/* Header */}
          <div style={{ padding: '12px 16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                {item.emoji}
              </div>
              <div>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{item.source}</span>
                <span style={{ fontSize: 10, opacity: 0.6, display: 'block' }}>{item.time}</span>
              </div>
            </div>
            <button
              onClick={onClose}
              style={{ background: 'rgba(255,255,255,0.15)', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Content */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 28px', zIndex: 2 }}>
            {/* Category pill */}
            <div style={{ marginBottom: 16 }}>
              <span style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.7)', background: 'rgba(255,255,255,0.12)', padding: '4px 12px', borderRadius: 100, textTransform: 'uppercase', letterSpacing: 1 }}>
                {item.category}
              </span>
            </div>

            {/* Headline */}
            <h2 style={{ fontSize: 26, fontWeight: 900, lineHeight: 1.2, letterSpacing: -0.8, marginBottom: 16 }}>
              {item.headline}
            </h2>

            {/* Body */}
            <p style={{ fontSize: 15, lineHeight: 1.6, opacity: 0.85, fontWeight: 500, marginBottom: 20 }}>
              {item.body}
            </p>

            {/* Impact badge */}
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
              <div style={{
                background: 'rgba(255,255,255,0.15)', border: '1.5px solid rgba(255,255,255,0.25)',
                borderRadius: 12, padding: '8px 16px',
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.impactColor }} />
                <span style={{ fontSize: 14, fontWeight: 800 }}>{item.impact}</span>
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, opacity: 0.5 }}>
                {item.holding}
              </span>
            </div>

            {/* Tags */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {item.tags.map(tag => (
                <span key={tag} style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.08)', padding: '3px 10px', borderRadius: 100 }}>
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom CTAs */}
          <div style={{ padding: '0 24px 40px', zIndex: 2 }}>
            {/* Social proof */}
            <div style={{ textAlign: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>
                {Math.floor(Math.random() * 200 + 50)} Command users read this today
              </span>
            </div>

            {/* Main CTA — Ask AI */}
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => onAskAI(item.cta)}
              style={{
                width: '100%', padding: 16, background: '#fff', color: item.bg2,
                border: 'none', borderRadius: 16, fontSize: 16, fontWeight: 800,
                cursor: 'pointer', boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}
            >
              <Sparkles size={18} /> {item.cta}
            </motion.button>

            {/* Secondary actions */}
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setSaved(p => ({ ...p, [item.id]: !p[item.id] }))}
                style={{
                  flex: 1, padding: '12px 16px', background: saved[item.id] ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.1)',
                  color: '#fff', border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 12, fontSize: 13, fontWeight: 700, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                }}
              >
                <Bookmark size={16} fill={saved[item.id] ? '#fff' : 'none'} /> {saved[item.id] ? 'Saved' : 'Save'}
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: '12px 14px', background: 'rgba(255,255,255,0.1)',
                  color: '#fff', border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 12, cursor: 'pointer',
                }}
              >
                <Share2 size={16} />
              </motion.button>
            </div>

            {/* Swipe hint */}
            <div style={{ textAlign: 'center', marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
              <ChevronDown size={14} color="rgba(255,255,255,0.3)" />
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontWeight: 500 }}>
                Swipe up for next
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

/* ─── Rich Response Renderer — Parses AI text into visual sections ─── */
const RichResponse = ({ text, cardData, visuals }) => {
  /* ── Parse text into structured blocks ── */
  const blocks = []
  const lines = text.split('\n')
  let currentBlock = { type: 'text', lines: [] }

  const flush = () => {
    if (currentBlock.lines.length > 0 || currentBlock.items?.length > 0) blocks.push(currentBlock)
  }

  lines.forEach(line => {
    const trimmed = line.trim()
    if (!trimmed) return

    // ### Headers → section card
    if (trimmed.startsWith('### ')) {
      flush()
      const title = trimmed.replace('### ', '').replace(/"/g, '')
      let type = 'section'
      if (title.includes('So What')) type = 'sowhat'
      else if (title.includes('Risk')) type = 'risk'
      else if (title.includes('Choices') || title.includes('Options')) type = 'choices'
      else if (title.includes('Tax')) type = 'tax'
      currentBlock = { type, title, lines: [] }
      return
    }

    // Checklist items: ✅ ❌ ⚠️ 🟡 🔴 🟢
    if (/^[✅❌⚠️🟡🔴🟢🏆📊🥇]/.test(trimmed)) {
      if (currentBlock.type !== 'checklist') {
        flush()
        currentBlock = { type: 'checklist', items: [] }
      }
      const emoji = trimmed.match(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}]+/u)?.[0] || ''
      const rest = trimmed.slice(emoji.length).trim()
      const status = /^[✅🟢🏆]/.test(trimmed) ? 'good' : /^[❌🔴]/.test(trimmed) ? 'bad' : /^[⚠️🟡]/.test(trimmed) ? 'warn' : 'info'
      currentBlock.items.push({ emoji, text: rest, status })
      return
    }

    // Emoji bullet items: • 🍔 Category: ₹X,XXX (status)
    if (/^[•\-]\s*[\p{Emoji_Presentation}\p{Extended_Pictographic}]/u.test(trimmed)) {
      if (currentBlock.type !== 'breakdown') {
        flush()
        currentBlock = { type: 'breakdown', items: [] }
      }
      const clean = trimmed.replace(/^[•\-]\s*/, '')
      const emoji = clean.match(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}]+/u)?.[0] || ''
      const rest = clean.slice(emoji.length).trim()
      const amountMatch = rest.match(/₹[\d,]+\.?\d*[KLCr]*/i)
      const pctMatch = rest.match(/(\d+)%\s*(of|over|under)?/i)
      const isOver = /over budget|overspend/i.test(rest)
      const isOk = /on track|normal|moderate/i.test(rest)
      currentBlock.items.push({
        emoji, text: rest,
        amount: amountMatch?.[0],
        pct: pctMatch ? parseInt(pctMatch[1]) : null,
        status: isOver ? 'over' : isOk ? 'ok' : 'neutral'
      })
      return
    }

    // Numbered steps: 1. **Step:** or 1. Go to...
    if (/^\d+\.\s/.test(trimmed) && currentBlock.type === 'choices') {
      if (!currentBlock.items) currentBlock.items = []
      currentBlock.items.push(trimmed)
      return
    }

    // Bold key-value headline: **Total Spend: ₹27,440**
    if (/^\*\*[^*]+:\s*₹/.test(trimmed) || /^\*\*[^*]+:\s*\d/.test(trimmed)) {
      flush()
      const inner = trimmed.replace(/\*\*/g, '')
      const [label, ...valParts] = inner.split(':')
      const val = valParts.join(':').trim()
      const suffix = val.match(/\(([^)]+)\)/)?.[1]
      blocks.push({ type: 'metric-hero', label: label.trim(), value: val.replace(/\([^)]+\)/, '').trim(), suffix })
      currentBlock = { type: 'text', lines: [] }
      return
    }

    // Everything else → text line
    currentBlock.lines.push(trimmed)
  })
  flush()

  const renderBold = (str) => str.split('**').map((part, j) =>
    j % 2 === 1 ? <strong key={j} style={{ color: '#0F172A', fontWeight: 700 }}>{part}</strong> : part
  )

  /* ── Render blocks ── */
  return (
    <div>
      {/* Structured visuals (charts/metrics from flow data) */}
      {visuals?.metrics && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}
        >
          {visuals.metrics.map((m, i) => (
            <div key={i} style={{
              background: `${m.color}08`, border: `1px solid ${m.color}20`,
              borderRadius: 14, padding: '10px 14px',
            }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 }}>{m.label}</div>
              <div style={{ fontSize: 20, fontWeight: 900, color: m.color, letterSpacing: -0.5 }}>{m.value}</div>
            </div>
          ))}
        </motion.div>
      )}

      {visuals?.segments && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          style={{ marginBottom: 14 }}
        >
          <SegmentBar segments={visuals.segments} height={10} />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
            {visuals.segments.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 8, height: 8, borderRadius: 4, background: s.color }} />
                <span style={{ fontSize: 11, fontWeight: 600, color: '#64748B' }}>{s.label} {s.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {visuals?.bars && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}
        >
          {visuals.bars.map((b, i) => (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>{b.label}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: b.color || '#64748B' }}>{b.detail || `${b.pct}%`}</span>
              </div>
              <Bar value={b.pct} max={100} color={b.color || '#4F46E5'} h={6} delay={i * 0.08} />
            </div>
          ))}
        </motion.div>
      )}

      {visuals?.donut && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
          style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14, 
            background: '#F8FAFC', borderRadius: 16, padding: 16, border: '1px solid #E2E8F0' }}
        >
          <Donut segments={visuals.donut.segments} size={80} stroke={10}>
            <span style={{ fontSize: 13, fontWeight: 800, color: '#0F172A' }}>{visuals.donut.center}</span>
          </Donut>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {visuals.donut.segments.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 4, background: s.color }} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>{s.label}</span>
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#0F172A' }}>{s.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {visuals?.sparkline && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.12 }}
          style={{ marginBottom: 14, background: '#F8FAFC', borderRadius: 16, padding: '12px 16px', border: '1px solid #E2E8F0' }}
        >
          {visuals.sparkline.label && <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 }}>{visuals.sparkline.label}</div>}
          <Sparkline data={visuals.sparkline.data} width={280} height={40} color={visuals.sparkline.color || '#4F46E5'} />
        </motion.div>
      )}

      {/* Parsed text blocks */}
      {blocks.map((block, i) => {
        /* ── Hero metric ── */
        if (block.type === 'metric-hero') {
          return (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              style={{ background: '#0F172A', borderRadius: 18, padding: '16px 20px', marginBottom: 12 }}
            >
              <div style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>{block.label}</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: 'white', letterSpacing: -1 }}>{block.value}</div>
              {block.suffix && <div style={{ fontSize: 12, fontWeight: 600, color: '#64748B', marginTop: 2 }}>{block.suffix}</div>}
            </motion.div>
          )
        }

        /* ── Checklist (✅/❌/⚠️ items) ── */
        if (block.type === 'checklist') {
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}
            >
              {block.items.map((item, j) => (
                <div key={j} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 10,
                  background: item.status === 'good' ? '#F0FDF4' : item.status === 'bad' ? '#FEF2F2' : item.status === 'warn' ? '#FFFBEB' : '#F8FAFC',
                  border: `1px solid ${item.status === 'good' ? '#BBF7D0' : item.status === 'bad' ? '#FECACA' : item.status === 'warn' ? '#FDE68A' : '#E2E8F0'}`,
                  borderRadius: 12, padding: '10px 14px',
                }}>
                  <span style={{ fontSize: 16, flexShrink: 0, lineHeight: 1.3 }}>{item.emoji}</span>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#1E293B', lineHeight: 1.4, flex: 1 }}>
                    {renderBold(item.text)}
                  </div>
                </div>
              ))}
            </motion.div>
          )
        }

        /* ── Category breakdown (emoji bullet items with amounts) ── */
        if (block.type === 'breakdown') {
          const maxPct = Math.max(...block.items.map(it => it.pct || 0), 100)
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              style={{
                background: 'white', borderRadius: 16, padding: 16, marginBottom: 14,
                border: '1px solid #E2E8F0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
              }}
            >
              {block.items.map((item, j) => (
                <div key={j} style={{ marginBottom: j < block.items.length - 1 ? 12 : 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 16 }}>{item.emoji}</span>
                      <span style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>
                        {item.text.split(':')[0].replace(/[₹\d,]+.*$/, '').trim()}
                      </span>
                    </div>
                    <span style={{
                      fontSize: 13, fontWeight: 800,
                      color: item.status === 'over' ? '#DC2626' : item.status === 'ok' ? '#059669' : '#475569'
                    }}>
                      {item.amount || ''}
                    </span>
                  </div>
                  {item.pct != null && (
                    <Bar value={item.pct} max={maxPct} color={item.status === 'over' ? '#EF4444' : item.status === 'ok' ? '#10B981' : '#94A3B8'} h={5} delay={j * 0.06} />
                  )}
                  {item.status === 'over' && (
                    <div style={{ fontSize: 11, fontWeight: 600, color: '#DC2626', marginTop: 2 }}>
                      {item.text.match(/\(([^)]+)\)/)?.[1] || 'Over budget'}
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          )
        }

        /* ── So What (bottom line) ── */
        if (block.type === 'sowhat') {
          const contentText = block.lines.join('\n').trim()
          // Try to extract one key number for emphasis
          const keyNum = contentText.match(/₹[\d,]+\.?\d*[KLCr]*/)?.[0]
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              style={{
                background: 'linear-gradient(135deg, #EEF2FF, #E0E7FF)',
                borderRadius: 16, padding: 16, marginBottom: 12,
                border: '1px solid #C7D2FE',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <Sparkles size={14} color="#4F46E5" />
                <span style={{ fontSize: 11, fontWeight: 800, color: '#4F46E5', textTransform: 'uppercase', letterSpacing: 1 }}>Bottom Line</span>
              </div>
              {keyNum && (
                <div style={{ fontSize: 24, fontWeight: 900, color: '#4F46E5', letterSpacing: -0.5, marginBottom: 6 }}>{keyNum}</div>
              )}
              <div style={{ fontSize: 14, color: '#1E293B', lineHeight: 1.5, fontWeight: 500 }}>
                {renderBold(contentText)}
              </div>
            </motion.div>
          )
        }

        /* ── Risk ── */
        if (block.type === 'risk') {
          const riskLines = block.lines.filter(l => l.trim())
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
              style={{ marginBottom: 12 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <AlertTriangle size={14} color="#D97706" />
                <span style={{ fontSize: 11, fontWeight: 800, color: '#D97706', textTransform: 'uppercase', letterSpacing: 1 }}>Risks</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {riskLines.map((r, j) => (
                  <div key={j} style={{
                    background: '#FFFBEB', border: '1px solid #FDE68A',
                    borderRadius: 12, padding: '10px 14px',
                    fontSize: 13, color: '#78350F', fontWeight: 500, lineHeight: 1.4,
                  }}>
                    {renderBold(r.replace(/^\d+\.\s*/, '').trim())}
                  </div>
                ))}
              </div>
            </motion.div>
          )
        }

        /* ── Choices / Options ── */
        if (block.type === 'choices') {
          const choices = (block.items?.length > 0 ? block.items : block.lines.filter(l => l.trim()))
            .map(c => typeof c === 'string' ? c : c)
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              style={{ marginBottom: 12 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <Target size={14} color="#059669" />
                <span style={{ fontSize: 11, fontWeight: 800, color: '#059669', textTransform: 'uppercase', letterSpacing: 1 }}>Options</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {choices.map((choice, ci) => {
                  const choiceStr = typeof choice === 'string' ? choice : ''
                  const isRec = choiceStr.includes('Recommended')
                  const cleaned = choiceStr.replace(/^\d+\.\s*/, '')
                  // Extract title vs description
                  const titleMatch = cleaned.match(/\*\*([^*]+)\*\*/)
                  const title = titleMatch ? titleMatch[1] : cleaned.split(':')[0].replace(/\*\*/g, '')
                  const desc = titleMatch ? cleaned.replace(titleMatch[0], '').replace(/^[:\s—–-]+/, '').trim() : ''
                  return (
                    <div key={ci} style={{
                      background: isRec ? '#ECFDF5' : '#FFFFFF',
                      border: isRec ? '2px solid #6EE7B7' : '1px solid #E2E8F0',
                      borderRadius: 14, padding: '12px 16px',
                      position: 'relative',
                    }}>
                      {isRec && (
                        <span style={{ position: 'absolute', top: -9, right: 12, background: '#059669', color: 'white', fontSize: 9, fontWeight: 800, padding: '2px 8px', borderRadius: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                          Recommended
                        </span>
                      )}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                          width: 28, height: 28, borderRadius: 8,
                          background: isRec ? '#D1FAE5' : '#F1F5F9',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 13, fontWeight: 800, color: isRec ? '#059669' : '#64748B', flexShrink: 0
                        }}>
                          {ci + 1}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', lineHeight: 1.3 }}>{renderBold(title)}</div>
                          {desc && <div style={{ fontSize: 12, color: '#64748B', lineHeight: 1.4, marginTop: 2 }}>{renderBold(desc)}</div>}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          )
        }

        /* ── Tax ── */
        if (block.type === 'tax') {
          const taxLines = block.lines.filter(l => l.trim())
          // Try to find the key tax number
          const taxSaved = taxLines.join(' ').match(/₹[\d,]+\.?\d*[KLCr]*/)?.[0]
          const isZero = taxLines.join(' ').includes('₹0') || taxLines.join(' ').toLowerCase().includes('zero tax')
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
              style={{
                background: isZero ? '#F0FDF4' : '#F8FAFC',
                borderRadius: 16, padding: 16, marginBottom: 12,
                border: `1px solid ${isZero ? '#BBF7D0' : '#E2E8F0'}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Receipt size={14} color={isZero ? '#059669' : '#64748B'} />
                  <span style={{ fontSize: 11, fontWeight: 800, color: isZero ? '#059669' : '#64748B', textTransform: 'uppercase', letterSpacing: 1 }}>Tax Impact</span>
                </div>
                {taxSaved && (
                  <span style={{ fontSize: 16, fontWeight: 900, color: isZero ? '#059669' : '#0F172A' }}>
                    {isZero ? '₹0 tax' : taxSaved}
                  </span>
                )}
              </div>
              <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.5, fontWeight: 500 }}>
                {renderBold(taxLines.slice(0, 3).join('\n').trim())}
              </div>
            </motion.div>
          )
        }

        /* ── Generic section ── */
        if (block.type === 'section') {
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              style={{
                background: '#F8FAFC', borderRadius: 16, padding: 16, marginBottom: 12,
                border: '1px solid #E2E8F0',
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
                {block.title}
              </div>
              <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.5, fontWeight: 500, whiteSpace: 'pre-line' }}>
                {renderBold(block.lines.join('\n').trim())}
              </div>
            </motion.div>
          )
        }

        /* ── Plain text (intro/bridge) — keep short ── */
        if (block.type === 'text') {
          const content = block.lines.join('\n').trim()
          if (!content) return null
          return (
            <div key={i} style={{ fontSize: 15, color: '#475569', lineHeight: 1.55, marginBottom: 10 }}>
              {renderBold(content)}
            </div>
          )
        }

        return null
      })}

      <ContextCard data={cardData} />
    </div>
  )
}

/* ─── Contextual Simulator Mapping (which topics open which simulators) ─── */
const simulatorForTopic = {
  'goals': 'Goal Playground',
  'portfolio': 'What-If Simulator',
  'portfolio-rebalance': 'What-If Simulator',
  'spend': 'Peer Benchmarks',
  'tax': 'Tax Optimizer',
  'tax-nps': 'Tax Optimizer',
  'insurance-gap': 'Insurance Check',
  'insurance-review': 'Insurance Check',
  'debt-snowball': 'Debt Payoff Planner',
}

/* ─── Multi-Turn Chat Responses (2-3 levels deep) ─── */
const chatFlows = {
  // ── Portfolio Health ──
  "Give me a quick health check of my investment portfolio — XIRR, allocation balance, and any risk flags.": {
    response: "Here's your portfolio x-ray. 🩻\n\n### The \"So What\"\nYou're crushing it with **18.4% XIRR** — beating Nifty by 3.2%. But your asset mix has drifted. Small Cap at **24%** is way above the 15% ceiling for your risk profile.\n\n### Risk Analysis\n20-30% drawdowns are common in small caps. Your recent alpha could evaporate fast if the market corrects.\n\n### Your Choices\n1. **Lock in wins (Recommended):** Trim **₹2L from Quant Small Cap** → balanced fund + debt. Keep growth with a seatbelt.\n2. **Ride the wave:** Accept the concentration risk and enjoy the returns.\n3. **Slow-play:** Boost Large Cap/Debt SIPs without selling anything.\n\n### Tax Implications\nEstimated gains ~₹76,000 — well under the ₹1.25L exemption. Tax on rebalance: **₹0**.",
    visuals: {
      metrics: [
        { label: 'XIRR', value: '18.4%', color: '#4F46E5' },
        { label: 'vs Nifty', value: '+3.2%', color: '#10B981' },
        { label: 'SIP/Month', value: '₹35K', color: '#0EA5E9' },
        { label: 'Small Cap', value: '24%', color: '#EF4444' },
      ],
      donut: {
        center: '₹1.4Cr',
        segments: [
          { value: 60, color: '#4F46E5', label: 'Equity' },
          { value: 20, color: '#F59E0B', label: 'Gold' },
          { value: 12, color: '#0EA5E9', label: 'Debt' },
          { value: 8, color: '#10B981', label: 'Liquid' },
        ]
      },
    },
    suggestions: ["Should I trim Small Cap?", "Which balanced fund works?", "Break down my XIRR"],
    commitments: [
      { id: 'port-review-alloc', text: 'Review my Small Cap allocation this week', points: 60 },
      { id: 'port-set-alert', text: 'Set a quarterly rebalance reminder', points: 40 },
      { id: 'port-research-baf', text: 'Research Balanced Advantage Funds', points: 50 }
    ],
    cardData: {
        label: 'HEADS UP',
        title: 'Stocks on a\nsugar high',
        desc: 'You\'re 77% in equity (target 60%). Let\'s chill things out and move ₹1.2L to debt.',
        color: '#D97706',
        bg: 'linear-gradient(90deg, #F59E0B, #D97706)',
        impact: 'Reduce Risk',
        cta: 'Rebalance'
    },
    followUps: {
      "Should I trim Small Cap?": {
        response: "Yes — here's the rebalance plan.\n\n### The \"So What\"\nBooking profits after +64% isn't panic selling — it's smart. We shift risk into steady compounders.\n\n### Your Choices\n1. **Sell ₹2L** from Quant Small Cap\n2. **Move ₹1.2L** → HDFC Balanced Advantage Fund\n3. **Move ₹0.8L** → Liquid Fund\n\n### Tax Implications\n₹76,000 LTCG is below ₹1.25L exemption → **Tax: ₹0**.",
        visuals: {
          bars: [
            { label: 'Quant Small Cap', pct: 64, color: '#10B981', detail: '+64% XIRR' },
            { label: '→ HDFC BAF', pct: 60, color: '#4F46E5', detail: '₹1.2L' },
            { label: '→ Liquid Fund', pct: 40, color: '#0EA5E9', detail: '₹0.8L' },
          ]
        },
        suggestions: ["Let's do it", "Wait, what about tax?"],
        followUps: {
          "Execute this plan": {
            response: "Switch order queued! 📋\n\n1. **Sell** ₹2L from Quant Small Cap\n2. **Buy** ₹1.2L → HDFC BAF\n3. **Buy** ₹0.8L → ICICI Liquid\n\n### The \"So What\"\nLocks +64% gains, diversifies into auto-adjusting BAF, and parks ₹80K for future opportunities. 3 wins, 1 trade.\n\n### Tax Implications\n₹76K LTCG within ₹1.25L exemption → **Tax: ₹0**. New BAF units start fresh 12-month LTCG clock.\n\n⏳ T+2–3 business days. SMS confirmation from AMC.",
            suggestions: ["Set a 3-month check-in", "That's all, thanks!"],
          },
          "What about tax on this?": {
            response: "This switch is basically free. 🎯\n\n### Tax Implications\n✅ Sale: ₹2,00,000\n✅ Cost Basis: ~₹1,24,000\n✅ LTCG: ₹76,000\n✅ Exemption: ₹1,25,000\n✅ **Tax: ₹0**\n\n### Risk Analysis\nOnly long-term units selected (held >12mo). If gains exceeded ₹1.25L, you'd owe 12.5% on the excess — but we're well under.\n\nMathematically perfect timing to rebalance for free.",
            suggestions: ["Cool, let's go"],
          }
        }
      },
      "Which balanced fund?": {
        response: "**HDFC Balanced Advantage Fund** — the autopilot pick. ✈️\n\n📊 3Y Return: 18.2% CAGR\n💰 Expense: 0.74%\n🛡️ At Nifty PE 23x, it's already ~45% in debt (built-in crash protection)\n\nRunner-up: ICICI Prudential BAF (smoother but 1.5% lower CAGR).\n\n### The \"So What\"\nBAF auto-adjusts equity/debt based on valuations. You never manually rebalance — the fund does it. At current high valuations, it's already defensive.\n\n### Tax Implications\nClassified as equity (>65%) → LTCG 12.5% above ₹1.25L after 12 months. Not debt taxation.",
        suggestions: ["Start a SIP in HDFC BAF", "Compare the two for me"],
      },
      "Show me fund-wise XIRR": {
        response: "**Fund XIRR Scoreboard:**\n\n🏆 Quant Small Cap: **42.1%**\n📊 HDFC MidCap: **24.3%**\n📊 Parag Parikh: **21.7%**\n🥇 SGB Gold: **14.2%**\n\nWeighted: **18.4%** (Nifty: 15.2%)\n\n### The \"So What\"\nStrip out Quant → portfolio XIRR drops to 16.1%. Your alpha is riding on one high-beta fund. Fragile.\n\n### Your Choices\n1. **Trim Quant ₹1L → HDFC MidCap:** Diversify alpha sources.\n2. **Let it ride:** Accept concentration risk.\n\n### Tax Implications\nXIRR is pre-tax. SGB at maturity = **100% tax-free** gains (best tax efficiency). Quant after-tax XIRR: ~37%.",
        visuals: {
          bars: [
            { label: '🏆 Quant', pct: 100, color: '#10B981', detail: '42.1%' },
            { label: '📊 HDFC MidCap', pct: 58, color: '#4F46E5', detail: '24.3%' },
            { label: '📊 PPFAS', pct: 52, color: '#0EA5E9', detail: '21.7%' },
            { label: '🥇 SGB', pct: 34, color: '#F59E0B', detail: '14.2%' },
          ]
        },
        suggestions: ["Should I add more to Quant?", "Is Parag Parikh still solid?"],
      }
    }
  },

  "Why is 73% equity risky for my medium term bucket? Why move ₹1.2L to debt now?": {
    response: "73% equity in medium-term money = poker with your house down payment. 😅\n\n### The \"So What\"\nMoney needed in 2-5 years can't survive a 20-30% crash. That's exactly what equity can do.\n\n### Risk Analysis\nIf markets correct right when you need this money, you'd sell at severe loss or delay your goal 12-18 months.\n\n### Your Choices\n1. **Move ₹1.2L to debt (Recommended):** Brings equity to ~50%. Still growing, with a safety net.\n2. **YOLO it:** Keep 73% and hope. (Not my favorite plan.)\n\n### Tax Implications\nGains on ₹1.2L ~₹36K → within ₹1.25L exemption → **Tax: ₹0**.",
    visuals: {
      metrics: [
        { label: 'Current Equity', value: '73%', color: '#EF4444' },
        { label: 'Target', value: '30%', color: '#10B981' },
        { label: 'Move', value: '₹1.2L', color: '#4F46E5' },
        { label: 'Tax', value: '₹0', color: '#059669' },
      ]
    },
    suggestions: ["Yep, move ₹1.2L to debt", "Which debt fund though?"],
    followUps: {
      "What Debt fund should I use?": {
        response: "For 2-5 year horizon: **Short Duration Fund** — the Goldilocks zone. 🎯\n\n### Your Choices\n1. **HDFC Short Term Debt:** High credit quality, matches your 3-year timeline.\n2. **ICICI Corporate Bond:** Slightly higher yield, AAA-rated paper.\n\nExpected: 7-7.5%. Better than liquid, calmer than equity.\n\n### Tax Implications\nDebt MFs taxed at slab rate (30%+cess) on redemption.",
        suggestions: ["Go with HDFC Short Term"],
      }
    }
  },

  // ── Tax Savings ──
  "Help me find any unclaimed tax deductions I can still use this financial year — 80C, 80CCD, 80D etc.": {
    response: "Let's find your hidden money. 🔍\n\n✅ EPF: ₹72,000 (auto from salary)\n✅ ELSS SIP: ₹60,000 (Axis ELSS)\n❌ 80C Gap: ₹18,000 unclaimed\n❌ NPS (80CCD): ₹50,000 unused → saves ₹15,600\n✅ Health (Self): ₹25,000 claimed\n❌ Parents 80D: ₹50,000 available\n\n### The \"So What\"\n**₹33,600 in unclaimed refunds** sitting on the table. Act before March 31. The NPS gap alone is a guaranteed 31.2% instant return.\n\n### Risk Analysis\n1. Deadline: Must invest before March 31.\n2. NPS ₹50K locked until age 60.\n3. Parents 80D must be paid from YOUR account.\n\n### Your Choices\n1. **Max Everything (Recommended):** ₹18K ELSS + ₹50K NPS + parents 80D. Save **₹33,600**.\n2. **Quick Win:** Just NPS ₹50K (10 min). Save ₹15,600.\n3. **Skip NPS:** ELSS + 80D only. Save ₹18,000.",
    visuals: {
      metrics: [
        { label: 'Unclaimed', value: '₹33.6K', color: '#EF4444' },
        { label: '80C Gap', value: '₹18K', color: '#F59E0B' },
        { label: 'NPS Saves', value: '₹15.6K', color: '#4F46E5' },
        { label: 'Deadline', value: 'Mar 31', color: '#DC2626' },
      ],
      bars: [
        { label: 'Section 80C', pct: 88, color: '#10B981', detail: '₹1.32L / ₹1.5L' },
        { label: 'Section 80CCD', pct: 0, color: '#EF4444', detail: '₹0 / ₹50K' },
        { label: 'Section 80D (Self)', pct: 100, color: '#10B981', detail: '₹25K / ₹25K' },
        { label: 'Section 80D (Parents)', pct: 0, color: '#EF4444', detail: '₹0 / ₹50K' },
      ],
    },
    suggestions: ["Put ₹50K in NPS right now", "How do I claim parents' 80D?", "Fill my 80C gap"],
    followUps: {
      "Invest ₹50K in NPS now": {
        response: "Let's do this in 10 minutes. ⏱️\n\n1. Go to **enps.nsdl.com**\n2. Login with PAN → Choose Tier 1\n3. Select: **SBI Pension Fund (Aggressive — 75% equity)**\n4. Pay ₹50,000 via net banking\n\n### The \"So What\"\n10-minute action → **₹15,600 tax saved** this year. 31.2% guaranteed instant return.\n\n### Your Choices\n1. **SBI Pension Fund Aggressive (Recommended):** Best track record, 3Y return ~14%.\n2. **HDFC Pension Fund:** Slightly lower volatility.\n\n### Tax Implications\nAt maturity (60+): 40% lump sum is **tax-free**, 60% into annuity.",
        visuals: {
          metrics: [
            { label: 'Investment', value: '₹50K', color: '#4F46E5' },
            { label: 'Tax Saved', value: '₹15.6K', color: '#10B981' },
            { label: 'Return Rate', value: '31.2%', color: '#059669' },
            { label: 'Time Needed', value: '10 min', color: '#0EA5E9' },
          ]
        },
        suggestions: ["Set a March 31 reminder", "Which NPS scheme is best?"],
      },
      "How to claim parents' 80D?": {
        response: "Almost too easy. 🙌\n\nIf parents are **60+ (senior citizens)**, you can claim up to **₹50,000**.\n\n1. Pay their premium from YOUR bank account\n2. Get receipt in parent's name, paid by you\n3. Claim under Section 80D in ITR\n\n### The \"So What\"\nJust change the payment method. Saves **₹15,600** in tax. Free money.\n\n### Your Choices\n1. **Switch payment to your account (Recommended):** Tax saved ₹15,600.\n2. **Buy new policy:** If parents uninsured, doubly important.\n\n### Tax Implications\nSenior parents (60+): up to ₹50,000 deduction. This is OVER AND ABOVE your own ₹25K 80D claim.",
        visuals: {
          metrics: [
            { label: 'Deduction', value: '₹50K', color: '#4F46E5' },
            { label: 'Tax Saved', value: '₹15.6K', color: '#10B981' },
          ]
        },
        suggestions: ["Yep they're 60+", "Nope, need to buy one"],
      },
      "Top up 80C gap": {
        response: "₹18K gap — let's plug it.\n\n### Your Choices\n1. **ELSS Top-up (Recommended):** ₹18K in Axis Long Term Equity. 3yr lock-in, ~14% CAGR. Already hold it.\n2. **PPF:** ₹18K deposit. 7.1% guaranteed, tax-free at maturity.\n\n### The \"So What\"\n₹18K unused = **₹5,580/yr in tax** gifted to the government. Over 10 years: ₹55,800.\n\n### Tax Implications\nELSS: gains after 3yr lock-in → LTCG 12.5% (₹1.25L exempt). PPF: 100% tax-free (EEE).",
        visuals: {
          bars: [
            { label: 'ELSS Expected', pct: 14, color: '#4F46E5', detail: '~14% CAGR' },
            { label: 'PPF Guaranteed', pct: 7, color: '#10B981', detail: '7.1% p.a.' },
          ]
        },
        suggestions: ["Go with ELSS", "PPF is more my vibe"],
      }
    }
  },

  // ── Spending Audit ──
  "Do a full audit of my monthly spending — categorize it, flag overspends, and suggest savings.": {
    response: "Here's your February spending audit. 🔧\n\n**Total Spend: ₹27,440** (61% of ₹45K limit)\n\n• 🍔 Food Delivery: ₹8,420 (⚠️ 37% over budget)\n• 🚗 Transport: ₹4,200 (On track)\n• 🛍️ Shopping: ₹5,600 (⚠️ Overspend)\n• ☕ Dining Out: ₹3,800 (Moderate)\n• 🏠 Bills & Utilities: ₹2,840 (Normal)\n• 📱 Subscriptions: ₹2,580 (4 active)\n\n### The \"So What\"\n**₹4,200/month savings potential** hiding in Food + Shopping. Annually that's ₹50,400 — enough to fund your Child Education SIP gap.\n\n### Risk Analysis\n1. Food delivery up 32% over 3 months — classic lifestyle creep.\n2. ₹2,580/mo across 5 subscriptions, 3 show low usage.\n3. Shopping ₹5,600 vs ₹3,200 average (+75%).\n\n### Your Choices\n1. **Full Audit Fix (Recommended):** Cap food ₹6K, freeze shopping ₹3.5K, audit subs. Save ₹4,200/mo.\n2. **Target #1 Only:** Just cap food delivery (5 orders/week). Save ₹2,400/mo.\n3. **Do Nothing:** Accept current spend.\n\n### Tax Implications\nRedirecting ₹4,200/mo to ELSS = **₹15,120/yr additional tax saved** under 80C.",
    visuals: {
      metrics: [
        { label: 'Total Spend', value: '₹27.4K', color: '#0F172A' },
        { label: 'Budget Used', value: '61%', color: '#F59E0B' },
        { label: 'Overspend', value: '₹4,200', color: '#EF4444' },
        { label: 'Can Save/yr', value: '₹50.4K', color: '#10B981' },
      ],
      bars: [
        { label: '🍔 Food Delivery', pct: 85, color: '#EF4444', detail: '₹8,420' },
        { label: '🛍️ Shopping', pct: 56, color: '#F59E0B', detail: '₹5,600' },
        { label: '🚗 Transport', pct: 42, color: '#10B981', detail: '₹4,200' },
        { label: '☕ Dining Out', pct: 38, color: '#0EA5E9', detail: '₹3,800' },
        { label: '🏠 Bills', pct: 28, color: '#64748B', detail: '₹2,840' },
        { label: '📱 Subscriptions', pct: 26, color: '#8B5CF6', detail: '₹2,580' },
      ],
    },
    suggestions: ["Fix my food habit", "Audit my subscriptions", "Best card for eating out?"],
    commitments: [
      { id: 'audit-cap-food', text: 'Cap food delivery at ₹1,500/week this month', points: 75 },
      { id: 'audit-cancel-sub', text: 'Cancel 1 unused subscription today', points: 50 },
      { id: 'audit-redirect-sip', text: 'Redirect ₹4,200 savings to ELSS SIP', points: 100 }
    ],
    cardData: {
        label: 'FOODIE ALERT',
        title: 'Zomato knows\nyou too well',
        desc: '₹8.4K on delivery this month — cap at ₹1.5K/week and save ₹24K/yr. Still eating well, just smarter.',
        color: '#ea580c',
        bg: 'linear-gradient(90deg, #F97316, #EA580C)',
        impact: '₹24,000/yr',
        cta: 'Set a Limit'
    },
    followUps: {
      "Fix my food spending": {
        response: "Your Zomato/Swiggy bill has been on a silent rampage:\n\n✅ Nov: ₹5,100\n🟡 Dec: ₹5,800\n⚠️ Jan: ₹6,380\n🔴 Feb: ₹8,420 ← You are here\n\n### The \"So What\"\nAt this pace you'll hit ₹10K/mo by April. Capping at ₹6K/mo saves **₹24,000/yr** — that's an entire extra SIP.\n\n### Your Choices\n1. **Weekly Cap ₹1,500 (Recommended):** I'll send a nudge when you cross. Save ₹24K/yr.\n2. **Swiggy One Hack:** Subscribe (₹149/mo) for free delivery, save ~₹800/mo.\n3. **Cook 4 Days/Week:** Most impactful. Can halve the bill.\n\n### Tax Implications\n₹24K/yr saved → ₹7,200/yr additional tax savings if invested in ELSS.",
        visuals: {
          sparkline: { label: 'Food Delivery Trend', data: [5100, 5800, 6380, 8420], color: '#EF4444' },
          metrics: [
            { label: 'Monthly Avg', value: '₹6,425', color: '#F59E0B' },
            { label: 'Can Save/yr', value: '₹24K', color: '#10B981' },
          ]
        },
        suggestions: ["Set the cap", "₹1,500 is brutal"],
        commitments: [
          { id: 'food-cap-zomato', text: 'Cap Zomato to 3 orders this week', points: 50 },
          { id: 'food-cook-3x', text: 'Cook dinner at least 3 nights this week', points: 60 },
          { id: 'food-meal-prep', text: 'Meal prep Sunday for the week', points: 40 }
        ],
      },
      "Audit my subscriptions": {
        response: "Subscription reality check. 👻\n\n1. ⚠️ **Netflix Premium** ₹649/mo — 3 hrs/mo = ₹216/hr\n2. ✅ **Spotify Family** ₹179/mo — Daily use\n3. ✅ **YouTube Premium** ₹149/mo — Regular\n4. ⚠️ **iCloud 200GB** ₹149/mo — Using only 45GB\n5. ⚠️ **Cult.fit** ₹1,454/mo — 6 sessions/mo (₹242/session!)\n\n### The \"So What\"\n2/5 subs deliver value. The other 3 = **₹1,652/mo of ghost spending** (₹19,824/yr). 👻\n\n### Your Choices\n1. **Full Optimization (Recommended):** Downgrade Netflix (₹450 saved), drop iCloud to 50GB (₹74), cancel Cult (₹1,454). Total: **₹19,824/yr**.\n2. **Keep Cult, fix rest:** Save ₹524/mo.",
        suggestions: ["Downgrade Netflix", "Cancel Cult.fit"],
        commitments: [
          { id: 'sub-downgrade-netflix', text: 'Downgrade Netflix to Mobile plan today', points: 50 },
          { id: 'sub-drop-icloud', text: 'Switch iCloud to 50GB tier', points: 30 },
          { id: 'sub-review-cult', text: 'Decide on Cult.fit by Friday', points: 40 }
        ],
      },
      "Which card for dining?": {
        response: "**HDFC Regalia** — dining MVP. 🏆\n\n• 2X points on dining (4 pts/₹150) = ~1.3% cashback\n• Swiggy vouchers via SmartBuy\n• On ₹6K/mo dining: **₹156/mo** vs ₹60/mo on Amazon card\n\n### The \"So What\"\nRegalia = 2.6% dining return vs Gold's 2% or Amazon's 1%. Extra ₹1,152/yr just by swiping the right card.\n\n### Your Choices\n1. **Regalia for all dining (Recommended):** Stack with Zomato Pro.\n2. **Split:** Regalia for restaurants, Gold for delivery.",
        suggestions: ["Best card for every category?"],
      }
    }
  },

  // ── Goal Tracker ──
  "Am I on track for my financial goals? Check my ₹1Cr target, emergency fund, and school fee planning.": {
    response: "Goal check-in! 🎯\n\n✅ Emergency Fund: ₹6L — Done! (8 months covered)\n🟡 House Down-payment: ₹13.6L / ₹20L — 68% done\n🟡 ₹1Cr Target: ₹75L saved — hits by Dec 2027\n✅ School Fee: ₹42K due Mar 5 — covered (₹85K in account)\n\n### The \"So What\"\nAll goals green! But Emergency Fund is **over-funded by ₹90K** (earning 7% vs 12%+), and ₹1Cr can be pulled forward 4-7 months with ₹10K extra SIP.\n\n### Your Choices\n1. **Optimize All 3 (Recommended):** Move ₹90K surplus → Short Duration, add ₹10K SIP, start ₹16K/mo RD for next year's fees.\n2. **₹1Cr Focus Only:** Add ₹10K SIP → hit ₹1Cr by Aug 2027.\n3. **Maintain Status Quo:** All technically on track.\n\n### Tax Implications\nRoute extra ₹10K SIP through ELSS → close ₹18K 80C gap → **₹5,580/yr tax saved**.",
    visuals: {
      metrics: [
        { label: 'Goals', value: '4 Active', color: '#4F46E5' },
        { label: 'On Track', value: '3 of 4', color: '#10B981' },
        { label: 'Monthly SIP', value: '₹55K', color: '#0EA5E9' },
        { label: 'Biggest Gap', value: '₹6.4L', color: '#EF4444' },
      ],
      bars: [
        { label: '🏦 Emergency Fund', pct: 100, color: '#10B981', detail: '₹6L ✓' },
        { label: '🎯 ₹1Cr Target', pct: 75, color: '#4F46E5', detail: '₹75L / ₹1Cr' },
        { label: '🏠 House Down-pay', pct: 68, color: '#F59E0B', detail: '₹13.6L / ₹20L' },
        { label: '📚 School Fee', pct: 100, color: '#10B981', detail: '₹42K ready' },
      ],
    },
    suggestions: ["Speed up my ₹1Cr goal", "Move the extra emergency $", "Plan next year's fees"],
    commitments: [
      { id: 'goal-move-surplus', text: 'Move ₹90K emergency surplus to Short Duration', points: 75 },
      { id: 'goal-boost-sip', text: 'Increase SIP by ₹10K from next month', points: 100 },
      { id: 'goal-school-rd', text: 'Start ₹16K RD for school fees', points: 60 }
    ],
    followUps: {
      "Speed up ₹1Cr goal": {
        response: "Current ETA: Dec 2027. Here's how to beat it: 🏃\n\n### Your Choices\n1. **+₹10K SIP/month:** Hits ₹1Cr by **Aug 2027** (4 months early)\n2. **Invest March bonus ₹1.5L lump sum:** Hits by **Oct 2027** (2 months early)\n3. **Both (Recommended):** Hits by **May 2027** (7 months early! 🚀)\n\n### Tax Implications\nRoute extra ₹10K SIP through ELSS → close ₹18K 80C gap → **₹5,580/yr saved**.",
        visuals: {
          bars: [
            { label: 'Current Path → Dec 2027', pct: 75, color: '#94A3B8', detail: '₹75L' },
            { label: 'Option 1 → Aug 2027', pct: 82, color: '#4F46E5', detail: '+₹10K SIP' },
            { label: 'Option 3 → May 2027', pct: 90, color: '#10B981', detail: 'SIP + Bonus' },
          ]
        },
        suggestions: ["Option 1 please", "Let's go all in — Option 3"],
      },
      "Move extra emergency fund": {
        response: "₹90K surplus earning 7% when it could earn 8.5-9%.\n\n### The \"So What\"\nShort Duration Debt gives extra ₹1,800/yr for zero extra risk. T+1 redemption vs instant — your salary account (₹85K) covers urgent needs.\n\n### Your Choices\n1. **Move ₹90K to Short Duration Debt (Recommended):** Earn 8.5-9%, still accessible in 1-2 days.\n2. **Keep in Liquid Fund:** Accept lower returns for instant access.\n\n### Tax Implications\nBoth taxed at slab rate. Net extra: ~₹1,260/yr after tax.",
        visuals: {
          metrics: [
            { label: 'Surplus', value: '₹90K', color: '#F59E0B' },
            { label: 'Extra/yr', value: '₹1,800', color: '#10B981' },
          ]
        },
        suggestions: ["Move the ₹90K", "Nah, keep it safe in Liquid"],
      },
      "Plan next year's fees": {
        response: "Next year's fees (10% hike assumed): **₹45-48K/quarter** → Annual: ~₹1.92L 📚\n\n### Your Choices\n1. **₹16K/mo RD from April (Recommended):** Autopilot. ₹1.92L + interest by March 2027.\n2. **Lump sum ₹1.6L in Ultra Short Fund now:** Grows to ~₹1.72L.\n\n### Tax Implications\nRD interest taxed at slab (30%). Tuition qualifies under 80C.",
        visuals: {
          metrics: [
            { label: 'Quarterly Fee', value: '~₹46K', color: '#4F46E5' },
            { label: 'Annual', value: '₹1.92L', color: '#0F172A' },
            { label: 'Monthly RD', value: '₹16K', color: '#10B981' },
          ]
        },
        suggestions: ["Start ₹16K RD", "Lump sum instead"],
      }
    }
  },

  // ── Legacy context responses (from card clicks) ──
  "My debt allocation is just 12% against a target of 30%. Help me rebalance by moving ₹1.2L from high-risk equity.": {
    response: "Smart timing — markets at ATH. 👍\n\n### The \"So What\"\nDebt at 12% vs 30% target. Every 10% correction costs ₹12K extra on this overweight equity. Moving ₹1.2L = buying insurance.\n\n### Your Choices\n1. **Execute Now (Recommended):** ₹1.2L from Parag Parikh → Kotak Low Duration. Brings Debt to ~28%.\n2. **Gradual STP:** ₹40K/month over 3 months.\n\n### Tax Implications\nGains ~₹36K → within ₹1.25L exemption → **Tax: ₹0**.",
    visuals: {
      metrics: [
        { label: 'Current Debt', value: '12%', color: '#EF4444' },
        { label: 'Target', value: '30%', color: '#10B981' },
        { label: 'Move', value: '₹1.2L', color: '#4F46E5' },
        { label: 'Tax', value: '₹0', color: '#059669' },
      ],
      segments: [
        { value: 60, color: '#4F46E5', label: 'Equity' },
        { value: 12, color: '#0EA5E9', label: 'Debt' },
        { value: 20, color: '#F59E0B', label: 'Gold' },
        { value: 8, color: '#10B981', label: 'Liquid' },
      ],
    },
    suggestions: ["Let's do the switch", "Show me other debt funds", "What about tax?"],
    followUps: {
      "Execute switch": {
        response: "Switch order ready! 📋\n\n**From:** Parag Parikh Flexi → ₹1,20,000\n**To:** Kotak Low Duration → ₹1,20,000\n\n### The \"So What\"\nMoves debt from 12% → 28% (89% of gap closed). Downside protection improves by ~₹18K per 10% Nifty correction.\n\nProcessing: T+2 days. I'll alert if allocation drifts >±5% again.\n\n### Tax Implications\nGains ~₹36K → under ₹1.25L exemption → **Tax: ₹0**.",
        suggestions: ["Set rebalance alerts", "Love it, thanks!"],
      }
    }
  },

  "I have a big school fee payment of ₹42,000 due on March 5th. Can we check if my salary account has enough float or if I need to liquidate something?": {
    response: "Peeked at your Salary Account (HDFC). 👀\n\n**Balance:** ₹85,000\n**Avg Monthly Expenses:** ₹45,000\n**Available Float:** ~₹40,000\n\n### The \"So What\"\nYou *technically* have ₹85K, but after monthly expenses (₹45K), only ₹40K is truly free. Paying ₹42K from here leaves just ₹43K — that's a pretty thin buffer if anything unexpected pops up.\n\n### Risk Analysis\n1. **Cash Flow Crunch:** Paying ₹42K from salary account leaves only ₹43K for the rest of the month. One unplanned expense (car repair, medical) and you're dipping into your emergency fund.\n2. **Credit Score Impact:** Swiping Regalia keeps utilization at 35% — still in the healthy zone. Above 45% starts hurting your score.\n\n### Your Choices\n1. **Swipe HDFC Regalia (Recommended):** Earn ~420 reward points (worth ₹210), get 45 days interest-free, preserve salary account liquidity.\n2. **Pay from salary account directly:** Saves you the mental overhead of tracking another credit card bill, but tightens cash flow.\n\n### Tax Implications\n• School fees paid via any method qualify for **Section 80C deduction** — up to ₹1.5L per year for tuition fees. Ensure the receipt is in your name.\n• The ₹42K fee payment, combined with your ₹72K EPF + ₹60K ELSS, brings your 80C utilization to ₹1.74L — already over the ₹1.5L cap. So this deduction is fully saturated regardless.",
    suggestions: ["Swipe the Regalia", "Just transfer from savings"],
    followUps: {
      "Pay with Regalia": {
        response: "Ding ding! 🚨 Great choice. Here's why Regalia wins:\n\n**Rewards earned:** 420 points (worth ₹210)\n**Grace period:** 45 days interest-free\n**Credit utilization:** 35% (still healthy)\n\n### The \"So What\"\nBy using Regalia, you're earning ₹210 in rewards on an expense you'd pay anyway — that's a 0.5% instant return on a mandatory payment. More importantly, your salary account retains ₹85K of liquidity through the month.\n\n### Risk Analysis\n1. **Missed Payment Risk:** If you forget to pay the Regalia bill by April 15, interest kicks in at 3.5%/month (42% annualized) on ₹42K = ₹1,470/month. This instantly destroys the ₹210 reward benefit.\n2. **Utilization Creep:** Adding ₹42K brings your Regalia utilization to ~35%. Still safe, but monitor other charges this month.\n\n### Your Choices\n1. **Set automated reminder for April 12** (3 days before due date) — I'll nudge you.\n2. **Set up auto-debit** from salary account for Regalia — eliminates missed payment risk entirely.\n\n### Tax Implications\n• Credit card rewards are **not taxable** in India — the ₹210 is tax-free income.\n• The tuition fee itself qualifies under Section 80C (already discussed — your 80C is fully utilized).",
        suggestions: ["Set a payment reminder", "We're good, thanks!"],
      }
    }
  },

  "Help me understand Section 80CCD(1B) and why investing ₹50K saves me ₹15.6K?": {
    response: "Simple math: 🧠\n\n80CCD(1B) is an *exclusive* NPS deduction over and above 80C's ₹1.5L limit.\n\n✅ 30% of ₹50,000 = ₹15,000\n✅ 4% Cess = ₹600\n🏆 Total Tax Saved = ₹15,600\n\n### The \"So What\"\n**31.2% guaranteed instant return** on day one. The ₹50K effectively costs you only ₹34,400 after refund.\n\n### Risk Analysis\n1. Locked until age 60 (partial withdrawal after 3yr for home/education).\n2. 40% must become annuity at maturity (5-6% rates).\n\n### Your Choices\n1. **Invest ₹50K now via eNPS (Recommended):** 10 min, ₹15,600 saved.\n2. **₹10K/month SIP:** Smoother but risk of missing Mar 31 deadline.",
    visuals: {
      metrics: [
        { label: 'Invest', value: '₹50K', color: '#4F46E5' },
        { label: 'Tax Saved', value: '₹15.6K', color: '#10B981' },
        { label: 'Return', value: '31.2%', color: '#059669' },
        { label: 'Real Cost', value: '₹34.4K', color: '#64748B' },
      ]
    },
    suggestions: ["Invest ₹50K in NPS now", "Which NPS scheme?", "NPS vs ELSS — fight!"],
  },

  "Analyze my HDFC idle cash. Why is a Liquid Fund better than my savings account?": {
    response: "Your savings account: **3.5%**. Inflation: **5-6%**. Your money is shrinking. 😬\n\n### The \"So What\"\nEvery ₹1.3L in savings loses ~₹2,600/yr in real terms. Liquid Fund at 7.1-7.3% = **₹7,500/yr swing** in your favor.\n\n### Risk Analysis\n1. Near-zero default risk (Treasury Bills, <91 day maturity).\n2. Instant redemption up to ₹50K. T+1 for larger amounts.\n\n### Your Choices\n1. **Move ₹1.3L to Liquid Fund (Recommended):** Keep ₹20-30K in savings, sweep the rest.\n2. **Auto-Sweep FD:** 6.5-7%, zero effort but lower returns.\n\n### Tax Implications\nSavings interest exempt under 80TTA (₹10K limit). Liquid Fund taxed at slab. Net extra after tax: **₹2,700/yr**.",
    visuals: {
      metrics: [
        { label: 'Savings Rate', value: '3.5%', color: '#EF4444' },
        { label: 'Liquid Fund', value: '7.2%', color: '#10B981' },
        { label: 'Extra/yr', value: '₹7,500', color: '#4F46E5' },
        { label: 'After Tax', value: '₹2,700', color: '#059669' },
      ]
    },
    suggestions: ["Move ₹1.3L to Liquid Fund", "Which Liquid Fund?", "Is it actually safe though?"],
  },

  "I seem to have overspent on shopping this month (₹5.6k). Can you break down my recent shopping transactions and suggest a cap?": {
    response: "Shopping breakdown this month: 🛍️\n\n• 🛍️ Myntra: ₹2,100 (clothing)\n• 📦 Amazon: ₹1,800 (electronics + home)\n• 💄 Nykaa: ₹950 (personal care)\n• 🏃 Decathlon: ₹750 (sports gear)\n\n### The \"So What\"\n₹5,600 vs ₹3,200 avg = **75% over**. Only Decathlon was planned. Annualized: ₹28,800 lost.\n\n### Risk Analysis\n1. Trend creep: ₹2,800 → ₹3,200 → ₹4,100 → ₹5,600.\n2. Only 1 of 4 purchases was pre-planned.\n\n### Your Choices\n1. **₹3,500/mo cap (Recommended):** Save ₹25,200/yr.\n2. **48-hour cart rule:** 60% of items get abandoned.\n3. **Remove saved cards:** Friction reduces impulse by 30-40%.",
    visuals: {
      metrics: [
        { label: 'This Month', value: '₹5,600', color: '#EF4444' },
        { label: '3mo Avg', value: '₹3,200', color: '#64748B' },
        { label: 'Over By', value: '75%', color: '#DC2626' },
        { label: 'Can Save/yr', value: '₹25.2K', color: '#10B981' },
      ],
      bars: [
        { label: '🛍️ Myntra', pct: 38, color: '#E11D48', detail: '₹2,100' },
        { label: '📦 Amazon', pct: 32, color: '#F59E0B', detail: '₹1,800' },
        { label: '💄 Nykaa', pct: 17, color: '#8B5CF6', detail: '₹950' },
        { label: '🏃 Decathlon', pct: 13, color: '#10B981', detail: '₹750' },
      ]
    },
    suggestions: ["Set ₹3,500 cap", "Show me the full year trend"],
  },

  "Gold prices corrected by 4%. I currently have 11% exposure (₹0.51L) in SGB. Should I use this dip to increase it to 15%?": {
    response: "Gold on sale! 🤑 SGB on secondary market at 4% discount.\n\n### The \"So What\"\n4% dip = ₹9,000 head start on ₹2.25L. SGB pays 2.5% annual interest *on top of* gold appreciation. Gold that pays dividends.\n\n### Risk Analysis\n1. Gold can drop another 8-10% if USD strengthens.\n2. SGB liquidity thin on exchanges — 1-3% discount if sold early.\n\n### Your Choices\n1. **Buy ₹2.25L in SGB now (Recommended):** Lock the dip + 2.5% coupon. Brings gold to 15%.\n2. **Split ₹1.1L now + ₹1.1L later:** Average entry over 2 months.\n3. **Wait for 5-7% dip:** Risk of gold recovering.\n\n### Tax Implications\nSGB at maturity = **100% TAX-FREE** capital gains. Interest (2.5%) taxed at slab.",
    visuals: {
      metrics: [
        { label: 'Current', value: '₹9L', color: '#F59E0B' },
        { label: 'Target', value: '₹11.25L', color: '#10B981' },
        { label: 'To Buy', value: '₹2.25L', color: '#4F46E5' },
        { label: 'Coupon', value: '2.5%', color: '#059669' },
      ]
    },
    suggestions: ["Buy ₹2.25L in SGB", "Wait for a bigger dip", "Why SGB over Gold ETF?"],
  },

  "My portfolio XIRR is 23.4% vs Nifty's 15.2%. Can you breakdown which funds are generating this alpha?": {
    response: "**8.2% Alpha!** Rockstar status. 🎸\n\n🏆 Quant Small Cap: **42.1%** XIRR\n📊 Parag Parikh Flexi: **26%** XIRR\n📊 HDFC Midcap Opps: **24%** XIRR\n\n### The \"So What\"\n₹6.15L extra annual wealth creation vs Nifty. But 60%+ of alpha comes from one fund (Quant). Fragile.\n\n### Risk Analysis\n1. Quant alone = ~5% of your 8.2% alpha. Small cap mean-reversion could halve it overnight.\n2. Index fund dragging at 14% vs Nifty 15.2%.\n\n### Your Choices\n1. **Diversify alpha:** Trim ₹2L from Quant → Mid-Cap. Spreads the engine.\n2. **Lock gains:** Partial profits → Balanced Advantage fund.\n3. **Ride momentum:** Accept concentrated risk.\n\n### Tax Implications\n₹2L Quant sale → gains ~₹76K → within ₹1.25L exemption → **Tax: ₹0**.",
    visuals: {
      bars: [
        { label: '🏆 Quant Small Cap', pct: 100, color: '#10B981', detail: '42.1% XIRR' },
        { label: '📊 Parag Parikh', pct: 62, color: '#4F46E5', detail: '26% XIRR' },
        { label: '📊 HDFC MidCap', pct: 57, color: '#0EA5E9', detail: '24% XIRR' },
        { label: '📉 Nifty 50', pct: 36, color: '#94A3B8', detail: '15.2% XIRR' },
      ]
    },
    suggestions: ["Should I go bigger on Quant?", "Can this alpha last?"],
  },

  "The US Fed cut rates by 50bps. How will this specifically impact the US equity portion of my Parag Parikh Flexi Cap fund?": {
    response: "Macro time! 🌍 PPFAS holds ~18% in US tech (Alphabet, Microsoft, Meta).\n\n### The \"So What\"\n50bps cut → lower discount rates → US tech valuations expand. Your ₹3.3L US allocation could see **3-5% uplift** = ₹10K-16.5K in paper gains. Free money for doing nothing.\n\n### Risk Analysis\n1. USD weakens → INR strengthens 2-3% → offsets half the gain.\n2. May be priced in already — 'buy rumor, sell news' risk.\n3. Concentrated in 4-5 mega-cap tech stocks.\n\n### Your Choices\n1. **Hold PPFAS (Recommended):** Let the thesis play out.\n2. **Add ₹50K to Nasdaq 100:** More direct US exposure.\n\n### Tax Implications\nPPFAS follows Indian LTCG rules (12.5% above ₹1.25L) despite holding US stocks. No foreign tax complexity.",
    visuals: {
      metrics: [
        { label: 'US Allocation', value: '₹3.3L', color: '#4F46E5' },
        { label: 'Expected Uplift', value: '3-5%', color: '#10B981' },
        { label: 'Paper Gain', value: '₹10-16K', color: '#059669' },
        { label: 'Fed Cut', value: '50bps', color: '#F59E0B' },
      ]
    },
    suggestions: ["Should I add international?", "What if the Fed changes its mind?"],
  },

  "How can I improve my credit score? It says keeping utilization under 30% helps. Currently at 45%.": {
    response: "Utilization at 45% — that's the #1 drag. 🛠️\n\n### The \"So What\"\nDropping 45% → 28% adds **15-25 CIBIL points** in 30 days. On ₹50L home loan, +0.25% rate = **₹4.5L saved** over 20 years. Your score is worth lakhs.\n\n### Risk Analysis\n1. Pay *before* statement date — otherwise high utilization already reported.\n2. Limit increase = hard inquiry (-5 to -10 pts short-term).\n\n### Your Choices\n1. **Pay ₹20K now (Recommended):** Drops to 28% instantly.\n2. **Request limit increase to ₹2L:** Utilization 27% permanently.\n3. **Spread across cards:** Route to ICICI Amazon.\n\n### Tax Implications\nHigher CIBIL → lower home loan rate → more EMI goes to principal. Card rewards are non-taxable.",
    visuals: {
      metrics: [
        { label: 'Current', value: '45%', color: '#EF4444' },
        { label: 'Target', value: '<30%', color: '#10B981' },
        { label: 'CIBIL Boost', value: '+15-25', color: '#4F46E5' },
        { label: 'Loan Savings', value: '₹4.5L', color: '#059669' },
      ]
    },
    suggestions: ["Bump up my limit", "Show me my score trend"],
  },

  // ═══════════════════════════════════════════
  // FlipCard Context Flows (Start Full Analysis)
  // ═══════════════════════════════════════════

  // ── Money: Net Worth ──
  "Analyze my full portfolio of ₹75L across equity, debt, and gold. Show me complete breakdown and suggest optimizations.": {
    response: "Your ₹1.25 Cr x-ray. 📊\n\n### The \"So What\"\nEquity drifted to **66%** (target 60%). Debt starved at **14%** (target 25%). Growth is great, but you need a designated driver.\n\n### Risk Analysis\n6% equity overweight = ₹4.5L surplus hit harder in corrections than your risk profile was designed for.\n\n### Your Choices\n1. **Rebalance (Recommended):** Sell ₹4.5L across top performers → Debt. Back to healthy 60/40.\n2. **Accept the tilt:** Stay aggressive at 66%.\n\n### Tax Implications\nSell units held >1yr. Stay under ₹1.25L LTCG exemption → **Tax: ₹0**.",
    visuals: {
      metrics: [
        { label: 'Net Worth', value: '₹1.25Cr', color: '#0F172A' },
        { label: 'Equity', value: '66%', color: '#EF4444' },
        { label: 'Debt', value: '14%', color: '#F59E0B' },
        { label: 'Gold', value: '12%', color: '#F59E0B' },
      ],
      segments: [
        { value: 66, color: '#4F46E5', label: 'Equity' },
        { value: 14, color: '#0EA5E9', label: 'Debt' },
        { value: 12, color: '#F59E0B', label: 'Gold' },
        { value: 8, color: '#10B981', label: 'Liquid' },
      ]
    },
    suggestions: ["Fix the equity tilt", "Show me fund-by-fund", "How do I hit ₹2Cr?"],
    cardData: {
      label: 'HEADS UP',
      title: 'Equity is\nrunning hot',
      desc: '66% in equity (target 60%). Let\'s cool it down — move ₹4.5L to debt and sleep better.',
      color: '#4F46E5',
      bg: 'linear-gradient(90deg, #4F46E5, #7C3AED)',
      impact: '66% → 60%',
      cta: 'Rebalance'
    },
    followUps: {
      "Fix my equity overweight": {
        response: "Tactical game plan to hit 60%. 🎯\n\n• **Step 1:** Sell ₹2L from Quant Small Cap (+64% — peak profit booking)\n• **Step 2:** Sell ₹2.5L from Parag Parikh\n• **Step 3:** Invest ₹4.5L into **HDFC Short Term Debt**\n\n### The \"So What\"\nCashing out \"house money\" from fat embedded gains before a potential dip. De-risking while you're ahead.\n\n### Tax Implications\nTotal LTCG ~₹1.1L → under ₹1.25L exemption → **Tax: ₹0**.",
        suggestions: ["Let's execute this", "I wanna keep Quant though"],
      },
      "Show fund-wise breakdown": {
        response: "Fund-by-fund x-ray. 📊\n\n🏆 Parag Parikh: ₹18.2L (24.3%) — 21.7% XIRR\n📈 Quant Small Cap: ₹12.4L (16.5%) — 42.1% XIRR\n📊 HDFC MidCap: ₹8.1L (10.8%) — 24.3% XIRR\n🥇 SGB Gold: ₹9L (12%) — 14.2% XIRR\n💰 HDFC Debt: ₹10.5L (14%) — 7.8%\n🏦 Liquid: ₹6L (8%) — 7.1%\n📉 Axis Bluechip: ₹2.1L (2.8%) — **-3%** 🚩\n📉 ICICI Value: ₹3L (4%) — 4%\n\n### The \"So What\"\nTop 3 = 51.6% of wealth, crushing it. Bottom 2 (**Axis -3%, ICICI 4%**) = ₹5.1L of dead weight earning below inflation.\n\n### Your Choices\n1. **Exit Axis + ICICI (₹5.1L):** Reinvest into winners. Boost XIRR ~1.5%.\n2. **Exit Axis only:** The -3% is indefensible. Give ICICI one more quarter.\n\n### Tax Implications\nAxis has ~₹63K **capital loss** → carry forward 8 years to offset future LTCG (saves up to ₹7,875).",
        suggestions: ["Exit Axis Bluechip?", "Pour more into Quant?"],
      },
      "How to reach ₹2Cr?": {
        response: "Road to ₹2 Crore. 🚀\n\nCurrent pace (18.4% XIRR + ₹35K SIP):\n📅 **₹2Cr by: March 2030** (4.5 years)\n\n### Your Choices\n1. **+₹15K SIP:** ₹2Cr by **Oct 2029** (8mo faster)\n2. **Annual bonus ₹2L:** ₹2Cr by **Dec 2029** (4mo faster)\n3. **Both (Recommended):** ₹2Cr by **Jun 2029** (12mo faster! 🚀)\n\n### The \"So What\"\nEach month saved = ~₹3.7L in future value. Conservative 14% XIRR scenario pushes to mid-2031 — plan for that.\n\n### Tax Implications\nRoute ₹15K extra through ELSS → close ₹18K 80C gap → ₹5,580/yr saved. At ₹2Cr, withdraw ₹10L/yr via SWP to stay under ₹1.25L LTCG threshold = **zero tax**.",
        visuals: {
          bars: [
            { label: 'Current → Mar 2030', pct: 63, color: '#94A3B8', detail: '₹35K SIP' },
            { label: '+₹15K → Oct 2029', pct: 78, color: '#4F46E5', detail: '+₹15K/mo' },
            { label: 'Both → Jun 2029', pct: 90, color: '#10B981', detail: 'SIP + Bonus' },
          ]
        },
        suggestions: ["Option 1 sounds good", "Can I swing Option 3?"],
      }
    }
  },

  // ── Money: Portfolio Mix ──
  "Analyze my portfolio allocation across 4 buckets — Liquid ₹6L, Short ₹9L, Medium ₹15L, Long ₹45L. Am I balanced?": {
    response: "Let's x-ray your 4-bucket strategy. 🩻\n\n### The \"So What\"\nBucketing ties investments to when you'll need the money. Right now, your **Long-term bucket (60%)** is way overweight vs a 50% target, while your **Short-term bucket (12%)** is starving at a target of 20% (₹6L gap). Think of it like having a mansion but no groceries in the fridge.\n\n### Risk Analysis\nThis imbalance means your capital isn't properly segmented for liquidity. If the market crashes by 20%, your short-term bucket only has ₹9L to absorb the shock. You might be forced to liquidate your Long-term equity at depressed prices to fund immediate needs within the next 24 months, realizing permanent capital loss.\n\n### Your Choices\n1. **Reallocate Capital:** Move ₹6L from Long-term equity into Short-term debt over the next 3 months to close the gap.\n2. **Hedge via Cashflow:** Keep current allocations but deploy 100% of your upcoming monthly SIPs strictly into Short-term debt for the next year.\n\n### Tax Implications\nIf we reallocate by selling Long-term equity, we must stagger the sales across months. By selling ₹2L per month, we keep the Long Term Capital Gains (LTCG) generated *under* the ₹1.25L tax-free threshold each time.\nResult: **0% Tax Liability.**",
    suggestions: ["Show me the rebalance plan", "What if markets tank?", "Is my liquid enough?"],
    followUps: {
      "Show me the rebalance plan": {
        response: "Tax-optimized 3-month rotation. 🎯\n\n• **Month 1:** Sell ₹2L Quant → HDFC Short Duration\n• **Month 2:** Sell ₹2L PPFAS → ICICI Savings Fund\n• **Month 3:** Sell ₹2L HDFC MidCap → SBI Medium Duration\n\n### The \"So What\"\nStaggered = no market-timing guesswork. Systematically shifting risk while staying invested.\n\n### Tax Implications\nMonthly gains (~₹40-70K each) stay under ₹1.25L annual LTCG → **Tax: ₹0**.",
        suggestions: ["Start month 1 now", "What if I procrastinate?"],
      },
      "What if markets crash?": {
        response: "Stress-testing a 25% Nifty crash. 💥\n\n### The \"So What\"\n**Current (60% Long):** Portfolio drops ~₹11.2L. Short buffer (₹9L) may force you to sell equity at crash prices.\n\n**Proposed (50% Long, 20% Short):** Drops only ~₹8.4L. ₹15L buffer → zero forced selling for 18-24 months.\n\nDifference: **₹3L in protected wealth.**\n\n### Your Choices\nBuild a \"cash moat\" to let equity compound undisturbed vs risk forced liquidation at market bottoms.\n\n### Tax Implications\nNo tax on the stress test. Goal = avoid panic selling that locks in losses.",
        suggestions: ["OK I'm convinced — rebalance", "Show me past crashes"],
      }
    }
  },

  // ── Money: Top Gainers ──
  "Show me all my fund returns: Quant Small Cap +64%, HDFC MidCap +41%, PPFAS +28%, SGB +14%. Should I book profits in small caps?": {
    response: "Team lineup — who's carrying? 🏀\n\n### The \"So What\"\nPortfolio alpha +8.2% vs Nifty. But **Axis Bluechip (-3%)** is dead weight — ₹2.1L earning below inflation. Quant is fire but fragile at 24%.\n\n### Risk Analysis\nSmall cap at 24% (target 15%). A 15% small-cap correction wipes massive absolute gains. Axis dragging by -17% vs index.\n\n### Your Choices\n1. **Let it ride:** Winners keep running, but exposed on both ends.\n2. **Strategic Reallocation (Recommended):** Trim **₹2L** from Quant + exit Axis (₹2.1L) → ₹4.1L into Balanced Advantage.\n\n### Tax Implications\nQuant LTCG ~₹76K (under ₹1.25L = ₹0 tax). Axis loss ~₹63K → carry forward to offset future gains.",
    visuals: {
      bars: [
        { label: '🏆 Quant Small Cap', pct: 100, color: '#10B981', detail: '+64%' },
        { label: '📊 HDFC MidCap', pct: 64, color: '#4F46E5', detail: '+41%' },
        { label: '📊 PPFAS Flexi', pct: 44, color: '#0EA5E9', detail: '+28%' },
        { label: '🥇 SGB Gold', pct: 22, color: '#F59E0B', detail: '+14%' },
        { label: '📉 Axis Bluechip', pct: 0, color: '#EF4444', detail: '-3%' },
      ]
    },
    suggestions: ["Trim Quant + ditch Axis", "Nah I'm bullish, keep everything", "Which balanced fund?"],
    cardData: {
      label: 'NICE PROBLEM',
      title: 'Quant is\non fire 🔥',
      desc: 'Small Cap at 24% (target 15%) — up 64%! Let\'s lock in some of that sweet, sweet profit.',
      color: '#059669',
      bg: 'linear-gradient(90deg, #10B981, #059669)',
      impact: 'Lock ₹7.7L gain',
      cta: 'Take Profits'
    },
    followUps: {
      "Trim Quant + Exit Axis": {
        response: "Two trades, one stone. 📝\n\n**Trade 1 — Trim Quant:** Sell ₹2L\n**Trade 2 — Exit Axis:** Sell ₹2.1L (full exit)\n\n**Reinvest ₹4.1L:**\n• ₹2.5L → HDFC BAF (auto-adjusts equity/debt)\n• ₹1.6L → ICICI Savings (boosts short-term bucket)\n\n### The \"So What\"\nBooking profits from the star + harvesting losses from the dud. Two birds, optimized portfolio.\n\n### Tax Implications\nQuant LTCG ~₹76K → under ₹1.25L = **₹0 tax**. Axis loss ~₹63K → carry forward 8 years to offset future gains.",
        suggestions: ["Pull the trigger on both", "Bad timing, let's wait"],
      },
      "What balanced fund?": {
        response: "**HDFC Balanced Advantage Fund** — the autopilot pick. 🎯\n\n📊 18.2% CAGR (3Y) | 0.74% expense\n🛡️ At Nifty PE 23x, already ~45% in debt = built-in crash protection.\n\n### The \"So What\"\nAlgorithmically adjusts equity 30-80% based on valuations. Automatic shock absorber.\n\n### Tax Implications\nClassified as equity (≥65% allocation) → LTCG 12.5% above ₹1.25L after 12mo. Equity tax, not debt — big win.",
        suggestions: ["Start ₹2.5L in HDFC BAF", "Stack it against ICICI BAF"],
      }
    }
  },

  // ── Money: Life Goals ──
  "Review my 4 life goals: Emergency Fund ₹6L (done), House Down-payment ₹20L (68% at ₹13.6L), Child Education ₹50L (22%), Retirement ₹3Cr (15%). Am I on track?": {
    response: "Life goals checkup! 🎯\n\n✅ Emergency Fund: ₹6L — Done! (over-funded by 2 months)\n🟡 House Down-payment: ₹13.6L / ₹20L — 68%. On track but tight.\n🟠 Child Education: ₹11L / ₹50L — 22%. ⚠️ SIP needs +₹5K/mo.\n🟢 Retirement: ₹45L / ₹3Cr — 15%. On track at 14% CAGR.\n\n### The \"So What\"\nChild Education SIP falls **₹5L short**. House has zero margin. Two of four flashing yellow.\n\n### Your Choices\n1. **Increase Education SIP by ₹5K/mo** (₹12K → ₹17K) — closes gap + inflation buffer.\n2. **Redirect Emergency surplus ₹1.5L** to House — instant acceleration.\n3. **Do nothing** — accept risk.\n\n### Tax Implications\nSIP increases = no tax event. Surplus redeployment tax negligible (~₹500).",
    visuals: {
      bars: [
        { label: '✅ Emergency Fund', pct: 100, color: '#10B981', detail: '₹6L ✓' },
        { label: '🟡 House ₹20L', pct: 68, color: '#F59E0B', detail: '₹13.6L' },
        { label: '🟠 Education ₹50L', pct: 22, color: '#F97316', detail: '₹11L' },
        { label: '🔴 Retirement ₹3Cr', pct: 15, color: '#EF4444', detail: '₹45L' },
      ]
    },
    suggestions: ["Fix the education gap", "Speed up house goal", "Is retirement math safe?"],
    followUps: {
      "Fix child education gap": {
        response: "Education SIP: **₹12K → ₹17K/mo**. Non-negotiable math. 📚\n\nAt 12% XIRR over 14 years:\n• ₹12K/mo → ₹45L (₹5L short)\n• ₹17K/mo → ₹53L (₹3L buffer)\n\n### The \"So What\"\n₹5K/mo gap today = **₹5L+ shortfall** at finish. Every month delayed costs ₹3,200 in future value.\n\n### Your Choices\nWhere to find ₹5K/mo:\n1. Cut Zomato by ₹2K\n2. Netflix ₹649 → ₹199 (₹450)\n3. iCloud downgrade (₹74)\n4. Remaining ₹2.5K from bonus\n\nOr: deploy annual bonus ₹1.5L lump-sum + keep SIP at ₹14K.\n\n### Tax Implications\nELSS route saves ₹46,800/yr in tax (80C at 30% slab).",
        visuals: {
          metrics: [
            { label: 'Current SIP', value: '₹12K', color: '#EF4444' },
            { label: 'Target SIP', value: '₹17K', color: '#10B981' },
            { label: 'Shortfall', value: '₹5L', color: '#F59E0B' },
          ]
        },
        suggestions: ["Set up ₹17K SIP now", "I really can't cut Zomato"],
      },
      "Accelerate house goal": {
        response: "House needs ₹6.4L more in 2.8 years. 🏡\n\nCurrent: ₹18K SIP → ₹20L by Mar 2029. Barely. Zero wiggle room.\n\n### The \"So What\"\nOne missed SIP or market dip = blown timeline. Need 3-6 months safety margin.\n\n### Your Choices\n1. **SIP ₹23K (+₹5K):** ₹20L by **Oct 2028** (6mo early)\n2. **Lump sum ₹1.5L bonus:** ₹20L by **Dec 2028** (4mo early)\n3. **Both (Recommended):** ₹20L by **Jul 2028** (9mo early = negotiating power!)\n\n### Tax Implications\nDebt fund gains taxed at slab. On ₹6.4L at 8%: ~₹50K gain → ₹15K tax.",
        visuals: {
          bars: [
            { label: 'Current Path → Mar 2029', pct: 68, color: '#94A3B8', detail: '₹18K SIP' },
            { label: 'Option 1 → Oct 2028', pct: 78, color: '#4F46E5', detail: '+₹5K SIP' },
            { label: 'Option 3 → Jul 2028', pct: 90, color: '#10B981', detail: 'SIP + Bonus' },
          ]
        },
        suggestions: ["Let's go with Option 3", "Keep it as is"],
      }
    }
  },

  // ── Spend: February Outflow ──
  "I've spent ₹27.4k this month out of my ₹45k budget. Travel is my biggest category at ₹9.6k. Help me stay on track for the rest of the month.": {
    response: "Budget check! 📅\n\n**61% used** — ₹27.4K of ₹45K with 26 days remaining.\n\n✈️ Travel: ₹9.6K (35%) — 🔴 The spike\n🍔 Food & Dining: ₹6.2K (23%) — ⚠️ Over by ₹1.4K\n🛍️ Shopping: ₹5.6K (20%) — ⚠️ Myntra spree\n🚗 Transport: ₹3.2K (12%)\n📱 Subs: ₹2.8K (10%)\n\n### The \"So What\"\nProjected month-end: **₹53K** (₹8K over). Entire overspend is discretionary — comes straight from SIP money.\n\n### Your Choices\n1. **Hard Freeze (Recommended):** Stop shopping/dining for 26 days. Safe-to-spend: **₹677/day**.\n2. **Soft Cap:** ₹2K dining, zero shopping. Finish at ₹40K.\n\n### Tax Implications\n₹10K surplus redirected to ELSS = ₹3,000 tax saved.",
    visuals: {
      metrics: [
        { label: 'Spent', value: '₹27.4K', color: '#F59E0B' },
        { label: 'Budget', value: '₹45K', color: '#64748B' },
        { label: 'Remaining', value: '₹17.6K', color: '#10B981' },
        { label: 'Safe/Day', value: '₹677', color: '#4F46E5' },
      ],
      bars: [
        { label: '✈️ Travel', pct: 100, color: '#EF4444', detail: '₹9.6K' },
        { label: '🍔 Food', pct: 65, color: '#F59E0B', detail: '₹6.2K' },
        { label: '🛍️ Shopping', pct: 58, color: '#8B5CF6', detail: '₹5.6K' },
        { label: '🚗 Transport', pct: 33, color: '#10B981', detail: '₹3.2K' },
        { label: '📱 Subs', pct: 29, color: '#0EA5E9', detail: '₹2.8K' },
      ]
    },
    suggestions: ["Set daily spend alerts", "Break down my food bill", "Can I still eat out once?"],
    cardData: {
      label: 'BUDGET CHECK',
      title: 'Can you do\n₹677/day?',
      desc: '₹17.6K left for 26 days. Freeze shopping, keep eating — you\'ve got this.',
      color: '#F97316',
      bg: 'linear-gradient(90deg, #F97316, #EA580C)',
      impact: '₹677/day limit',
      cta: 'Set Alerts'
    },
    followUps: {
      "Set daily spending alerts": {
        response: "Smart spending guardrails activated! 🎳\n\n🟡 ₹500+ spend → Yellow nudge\n🔴 ₹1,000+ in a day → Red alert\n📅 Weekly summary every Sunday 9 AM\n\n**Category Caps (rest of Feb):**\n• Food: ₹150/day\n• Transport: ₹100/day\n• Shopping: **₹0** (already over)\n\n### The \"So What\"\nReal-time alerts cut discretionary spend 15-20%. Without them, every swipe feels isolated. With them, your brain sees the damage in real-time.\n\n### Your Choices\n1. **Full Lock (Recommended):** All alerts + hard caps + ₹40K month-end projection trigger.\n2. **Soft Nudge:** Alerts only. Slower impact.",
        suggestions: ["Turn on all alerts", "₹150 for food? That's tight"],
      },
      "Break down my food costs": {
        response: "Dissecting ₹6.2K Food & Dining. 🍔\n\n🍔 Zomato/Swiggy: ₹3,800 (61%) — 10 orders, ₹380 avg\n☕ Starbucks: ₹1,200 (19%) — 4 visits\n🍕 Dining out: ₹800 (13%)\n🥤 Quick bites: ₹400 (7%)\n\n**vs 3mo avg: ₹4,800** → +29% 📈\n\n### The \"So What\"\nZomato orders doubled (5→10) = ₹1,900 extra. That's **₹22,800/yr** — one month of Child Education SIP gap.\n\n### Your Choices\n1. **Cap Zomato at 5/mo:** Saves ₹1,900/mo.\n2. **Swiggy One (₹149/mo):** Free delivery saves ~₹800/mo.\n3. **Meal prep Sundays:** Halves both Zomato and dining.",
        suggestions: ["Cap Zomato at 5/week", "How much do I save in a year?"],
      }
    }
  },

  // ── Spend: Credit Cards ──
  "I have 3 credit cards — HDFC Regalia (₹45k used), ICICI Amazon (₹12.1k used), Gold Member (₹24.75k used). Help me optimize which card to use for what.": {
    response: "Card optimization guide! 💳✨\n\n💳 **Regalia** → Dining & Travel (2.6% back, 4x points)\n💳 **ICICI Amazon** → Online shopping (5% Amazon, 2% others)\n💳 **Gold** → Groceries & Fuel (2% flat)\n\n### The \"So What\"\nWrong card = **₹4,800/yr lost** in rewards. Fixing routing: ₹20,400 → **₹25,200/yr**. Zero extra spending.\n\n### Risk Analysis\nRegalia at 38% utilization — watch if it crosses 50% (CIBIL risk).\n\n### Your Choices\n1. **Fixed card routing (Recommended):** Annual rewards ₹25,200.\n2. **Two-card simplify:** Regalia + Amazon captures 70%.\n\n### Tax Implications\nAll cashback/rewards non-taxable (classified as discounts).",
    visuals: {
      metrics: [
        { label: 'Current', value: '₹20.4K/yr', color: '#64748B' },
        { label: 'Optimized', value: '₹25.2K/yr', color: '#10B981' },
        { label: 'Gain', value: '+₹4.8K', color: '#4F46E5' },
        { label: 'Utilization', value: '20%', color: '#059669' },
      ]
    },
    suggestions: ["Show me monthly rewards", "Should I ditch any card?", "Best card for groceries?"],
    followUps: {
      "Show me monthly rewards earned": {
        response: "Monthly card rewards breakdown. 💸\n\n💳 **Regalia:** 1,200 pts (₹600) — Dining 800 + Travel 400\n💳 **Amazon:** ₹605 — Amazon ₹480 + Online ₹125\n💳 **Gold:** ₹495 — Groceries + Fuel + Others\n\n**Total: ₹1,700/mo (₹20,400/yr)**\n\n### The \"So What\"\nOptimized routing → **₹2,100/mo (₹25,200/yr)** = +₹4,800. Gap is from misrouted dining (Gold→Regalia) and online shopping (Regalia→Amazon).\n\n### Your Choices\n1. **Fix card routing (+₹400/mo):** Dining → Regalia, online → Amazon.\n2. **Redeem Regalia points now** before potential devaluation.",
        suggestions: ["Optimize automatically", "How do points even work?"],
      },
      "Should I close any card?": {
        response: "Let's crunch the numbers on each card: 🧮\n\n**Keep vs Close Analysis:**\n\n✅ **HDFC Regalia — KEEP**\n• Annual fee: ₹2,500 (waived at ₹3L spend)\n• Value delivered: ₹7,200/yr in points + lounges\n• ROI: 2.9x the fee\n\n✅ **ICICI Amazon — KEEP**\n• Annual fee: ₹0 (lifetime free!)\n• Value: ₹7,260/yr on Amazon alone\n• No-brainer keeper\n\n🤔 **Gold Member — REVIEW**\n• Annual fee: ₹1,000\n• Value: ₹5,940/yr cashback\n• ROI: 5.9x — actually great value!\n\n### The \"So What\"\nAll 3 cards earn more than their fees. Combined, they deliver **₹20,400/yr** in rewards against **₹3,500/yr** in total fees — a 5.8x return. Closing any card destroys value, not creates it.\n\n### Risk Analysis\n1. **Credit Limit Reduction:** Closing Gold Member removes ₹2L from your total credit limit, pushing combined utilization from 20% to 28%. This dents your CIBIL score by 15-20 points.\n2. **Average Account Age:** Closing your oldest card shortens credit history length — a key CIBIL factor. If Gold is your oldest card, never close it.\n3. **Fee Escalation:** Banks can raise annual fees. If Gold's fee rises to ₹2,000+, the ROI drops below 3x and closure becomes rational.\n\n### Your Choices\n1. **Keep All 3 (Recommended):** Combined value outweighs combined cost by 5.8x. No action needed.\n2. **Negotiate Fee Waivers:** Call HDFC and request Regalia fee waiver (cite ₹5L+ annual spend). Success rate: ~70%.\n3. **Close Gold (Only if):** You can route all offline spending through Regalia at 1% — but you'd lose the 2% flat cashback on groceries/fuel.\n\n### Tax Implications\n• Closing a credit card has **zero tax implications** — it's not a financial asset.\n• However, outstanding reward points at closure are forfeited. Redeem all Gold Member cashback before any closure decision.\n• Annual fees paid on cards used for business expenses can be claimed as a **business deduction** if you have freelance/consulting income.",
        suggestions: ["Good, keeping all 3", "Can I haggle the fees down?"],
      }
    }
  },

  // ── Spend: Upcoming Expenses ──
  "I have ₹2.8L in expenses coming up over 90 days: School fee ₹42k (funded), Insurance ₹28k (₹11k short), Summer trip ₹1.2L (budgeted), Car service ₹15k (not planned). Help me plan.": {
    response: "90-day expense runway. 📅\n\n✅ School Fee ₹42K (Mar 5) — RD auto-pay. Done.\n⚠️ Insurance ₹28K (Mar 20) — Gap: **₹11K**\n✅ Summer Trip ₹1.2L (May 15) — Budgeted.\n🔴 Car Service ₹15K (April) — No plan yet.\n\n### The \"So What\"\n**₹26K unfunded** (₹11K insurance + ₹15K car). Don't raid emergency fund or break SIPs.\n\n### Your Choices\n1. **Targeted transfers (Recommended):** ₹11K savings → salary a/c by Mar 15 + ₹15K from March salary for car.\n2. **Defer car to May:** Less budget pressure but risks higher repair cost.\n3. **Micro-liquidate ₹26K from Liquid Fund:** Minimal impact.\n\n### Tax Implications\nInsurance premium qualifies under 80D (₹28K @ 30% = ₹8,400 saved).",
    visuals: {
      metrics: [
        { label: 'Total Due', value: '₹2.8L', color: '#0F172A' },
        { label: 'Funded', value: '₹2.54L', color: '#10B981' },
        { label: 'Gap', value: '₹26K', color: '#EF4444' },
        { label: 'Tax Saved', value: '₹8.4K', color: '#059669' },
      ]
    },
    suggestions: ["Set up the transfers", "Can my SIPs cover this?", "What about the hotel?"],
    followUps: {
      "Set up the transfers": {
        response: "Funding waterfall ready! 🎰\n\n**Transfer 1 — Insurance gap:**\n📅 Mar 10 | ₹11K | Savings → Salary a/c\n⏰ Reminder: March 8\n\n**Transfer 2 — Car service:**\n📅 Mar 7 (post salary) | ₹15K | Sweep to RD\n\n### The \"So What\"\n₹26K gap covered by March salary (₹85K) without touching emergency fund or pausing SIPs.\n\nMarch budget: ₹85K - ₹35K SIP - ₹15K car = **₹35K** remaining = comfortable.\n\n### Tax Implications\nInsurance premium qualifies under **80D** (₹28K @ 30% = ₹8,400 saved).",
        suggestions: ["Set both reminders", "Will March be tight?"],
      }
    }
  },

  // ── Rewards: Gold Status ──
  "I'm a Gold member with 1,850 points, 150 away from Platinum. What's the fastest way to reach Platinum and what benefits do I unlock?": {
    response: "**Platinum is RIGHT there!** 🏃‍♂️ Just 150 more points.\n\n🥇 **No Spend Week (+500 pts)** — 2 more days. Easiest win.\n🥈 **Spending:** ~₹15K on Gold card = 150 pts\n🥉 **Referral:** 1 friend = +300 pts\n\n### The \"So What\"\nPlatinum = **₹13,500/yr** vs Gold's ₹4,000/yr. 3.4x upgrade for 150 points. No Spend Week gives 500 pts (3x what you need).\n\n### Your Choices\n1. **Finish No Spend Week (Recommended):** 2 days of chill = 500 pts. Overshoot by 350.\n2. **Referral + Challenges:** Slower but guaranteed.\n\n### Tax Implications\nAll tier benefits non-taxable. ₹5K Amazon voucher = tax-free.",
    visuals: {
      metrics: [
        { label: 'Current', value: '1,850', color: '#F59E0B' },
        { label: 'Target', value: '2,000', color: '#8B5CF6' },
        { label: 'Gap', value: '150', color: '#EF4444' },
        { label: 'Platinum Value', value: '₹13.5K/yr', color: '#10B981' },
      ]
    },
    suggestions: ["Help me smash No Spend Week", "Is the referral worth it?", "Gold vs Platinum side by side"],
    followUps: {
      "Help me finish No Spend Week": {
        response: "**Day 5 of 7** — 48-hour survival guide! 💪\n\n**Day 6:**\n☕ Home-brewed coffee | 🍱 Pack lunch | 🚶 WFH/walk | 🍳 Cook dinner\n\n**Day 7:**\nRepeat. You've got this.\n\n### The \"So What\"\n48 hours of zero spend = **500 points** = Platinum unlocked with 350-pt buffer. Effective earning: ₹6,750/day in annual benefit. Best ROI ever — by doing nothing. 🏠\n\n### Risk Analysis\n⚠️ Swiggy/Zomato notifications = #1 streak killer. A single ₹200 order resets everything.\n\n### Your Choices\n1. **Full Lockdown (Recommended):** Delete food apps from home screen. Pantry only.\n2. **Partial:** Allow essential transport. Riskier.",
        suggestions: ["I slipped up, what now?", "What if I only survive Day 6?"],
      },
      "Compare Gold vs Platinum": {
        response: "Side by side. 🥇 vs 🥈\n\n| Feature | Gold | Platinum |\n|---------|------|----------|\n| Cashback | 1% | **2%** |\n| Lounge | 4 domestic | **8 + 2 intl** |\n| Fee | ₹1,000/yr | **Waived** |\n| Voucher | — | **₹5K Amazon** |\n| Insurance | ₹2L | **₹5L** |\n\n### The \"So What\"\nPlatinum: **₹13,500/yr** vs Gold: **₹4,000/yr** = 3.4x upgrade. Cashback doubles, fee vanishes, lounges triple.\n\n### Your Choices\n1. **Sprint (Recommended):** Finish No Spend Week (2 days, 500 pts).\n2. **Organic:** Normal spending gets 150 pts in ~2 weeks.",
        suggestions: ["I'm sold, how do I get there?", "Is there anything above Platinum?"],
      }
    }
  },

  // ── Rewards: Challenges ──
  "I have 3 active challenges: No Spend Week (5/7 done), Credit Builder (pay early), and SIP Streak (6/12 months). Help me complete them all for 700 bonus points.": {
    response: "Let's crush all 3! 🎮\n\n🥇 **No Spend Week** ⏰ 2 days left → **500 pts**\n• 71% done — quickest win. Zero spend for 48 hours.\n\n🥈 **Credit Builder** 💳 → **Score +20 pts**\n• Pay Regalia ₹45K by Mar 1 (10 days early)\n\n🥉 **SIP Streak** 📈 6/12 → **200 pts**\n• Auto-debit = autopilot. Just keep balance >₹35K on SIP day.\n\n### The \"So What\"\n700 pts → **2,550 total** (Platinum + 550 buffer). Beyond points, each builds a real financial habit.\n\n### Risk Analysis\n⚠️ No Spend Week: One impulse buy kills 500 pts. Next 48hrs critical.\n💰 Credit Builder: Needs ₹45K on Mar 1. If salary late, window closes.\n\n### Your Choices\n1. **Priority Sequence (Recommended):** NSWeek first (2 days) → Regalia Mar 1 → SIP auto-continues.\n2. **Cherry-pick:** Just No Spend Week alone = Platinum.",
    suggestions: ["Help me crush No Spend Week", "When should I pay Regalia?", "What if I miss a SIP?"],
    followUps: {
      "When to pay Regalia?": {
        response: "Optimal timing: **March 1** (as soon as bill hits). ✅\n\nBill generated: ~Mar 1 | Due: Mar 11\n\n### The \"So What\"\nPaying Mar 1 vs Mar 11: Credit Builder ✅ + utilization drops 38%→0% + projected **+15-25 CIBIL boost** in 30 days.\n\n### Risk Analysis\nSalary (₹85K) on Mar 1. Paying ₹45K leaves ₹40K. After SIPs (₹35K) = ₹5K buffer — tight.\n\n### Your Choices\n1. **Mar 1 (Recommended):** Max CIBIL impact. Requires discipline with ₹40K.\n2. **Mar 5:** 4 days buffer. Still qualifies. Lower risk.",
        suggestions: ["Set March 1 reminder", "What about my other cards?"],
      },
      "What if I miss one SIP?": {
        response: "One miss = 12-month streak resets to zero. 😬\n\nBut here's the failsafe setup:\n\n1. ✅ Auto-debit on salary day (1st of month)\n2. ✅ Buffer: Keep ₹35K minimum in salary a/c\n3. ✅ Backup mandate on savings account\n4. ✅ I'll ping you 2 days before if balance is low\n\n### The \"So What\"\nBroken streak ≠ just 200 lost points. Missing SIP during a dip = missing cheap units that drive long-term returns. Discipline > timing.\n\n### Your Choices\n1. **Triple Failsafe (Recommended):** Auto-debit + backup mandate + alert.\n2. **Buffer Strategy:** Keep 1 month's SIP (₹35K) as permanent untouchable buffer.",
        suggestions: ["Set up backup mandate", "I'll be careful, promise"],
      }
    }
  },

  // ── Rewards: Rewards Earned ──
  "I've earned ₹8,240 in cashback & perks this year. How can I maximize my rewards across my 3 credit cards and available offers?": {
    response: "You're leaving ₹4,200 on the table. 💰\n\n💳 **Regalia:** ₹2,100 earned → **+₹1,800** (route dining & travel here)\n💳 **ICICI Amazon:** ₹1,400 → **+₹900** (all online shopping)\n💳 **Gold Member:** ₹620 → **+₹1,500** (groceries & fuel)\n\n### The \"So What\"\nCapturing only **66%** of max rewards. The ₹4,200 gap = one month of your Education SIP — free money unclaimed.\n\n### Risk\n⚠️ Points devalue (Regalia dropped 15% in 2023) — redeem regularly\n⚠️ SmartBuy offers change quarterly\n\n### Your Choices\n1. **Full Optimization (Recommended):** Card routing + hidden offers → **₹12,440/yr**\n2. **Quick Wins:** SmartBuy + dining to Regalia → ₹9,940\n3. **Status Quo:** Accept ₹8,240\n\n### Tax\n✅ All cashback is **non-taxable** (classified as discounts). Well below ₹50K threshold.",
    visuals: {
      metrics: [
        { label: 'Earned', value: '₹8,240', color: '#10B981' },
        { label: 'Potential', value: '+₹4,200', color: '#4F46E5' },
        { label: 'Capture Rate', value: '66%', color: '#F59E0B' },
        { label: 'Year Target', value: '₹12,440', color: '#059669' },
      ],
      bars: [
        { label: 'Regalia', pct: 52, color: '#3B82F6', detail: '₹2,100 → +₹1,800' },
        { label: 'ICICI Amazon', pct: 34, color: '#F59E0B', detail: '₹1,400 → +₹900' },
        { label: 'Gold Member', pct: 15, color: '#D97706', detail: '₹620 → +₹1,500' },
      ]
    },
    suggestions: ["Give me the spend routing cheat sheet", "How do I cash in points?", "Any hidden offers?"],
    followUps: {
      "Show me the spend routing cheat sheet": {
        response: "Screenshot this! 📸\n\n🍔 Dining → **Regalia** (2.6%)\n✈️ Travel → **Regalia** (2.6%)\n🛒 Amazon → **ICICI Amazon** (5%)\n👗 Online → **ICICI Amazon** (2%)\n🥦 Groceries → **Gold** (2%)\n⛽ Fuel → **Gold** (2%)\n💡 Bills → **Gold** (2%)\n📱 Subscriptions → **ICICI Amazon** (2%)\n\n### The \"So What\"\nThis table = **₹25,200/yr** vs ₹20,400 without. A **24% raise** on reward income, zero extra spending.\n\n### Risk\n⚠️ Most people forget within 8 weeks — rename cards in wallet (Gold → 'Groceries Card')\n\n### Your Choices\n1. **Follow strictly (Recommended):** ₹25,200/yr\n2. **2-rule version:** Dining/Travel → Regalia, rest → Gold. Captures 80%.\n\n### Tax\n✅ All optimized cashback remains **non-taxable**.",
        suggestions: ["Save this cheat sheet 💾", "What about EMIs?"],
      }
    }
  },

  // ═══════════════════════════════════════
  // FlipCard Deep-Dive Query Flows
  // ═══════════════════════════════════════

  "Break down my ₹1.25Cr net worth across every asset — equity funds, gold, property, savings. What percentage is each and where am I over-concentrated?": {
    response: "Full ₹1.25 Cr breakdown. 🏋️\n\n📊 Equity MFs: ₹49.5L (39.6%)\n🥇 Gold SGB: ₹9L (7.2%)\n📄 Debt Funds: ₹10.5L (8.4%)\n🏦 Liquid + Savings: ₹12L (9.6%)\n🏠 Property Equity: ₹44L (35.2%)\n\n### The \"So What\"\n75% Growth / 25% Safe. Quant Small Cap = **10% of entire net worth** in one volatile fund. Property (35%) is illiquid.\n\n### Your Choices\n1. **Maintain:** Keep 75% growth tilt. Accept severe volatility.\n2. **Trim Quant to 5% (Recommended):** Sell ₹6.2L → Debt. Tax: <₹2,000.\n\n### Tax Implications\n₹6.2L sale: Max LTCG exposure 12.5% on gains above ₹1.25L. Blended tax drag < ₹2K.",
    visuals: {
      segments: [
        { value: 39.6, color: '#4F46E5', label: 'Equity MFs' },
        { value: 35.2, color: '#0F172A', label: 'Property' },
        { value: 9.6, color: '#10B981', label: 'Liquid' },
        { value: 8.4, color: '#0EA5E9', label: 'Debt' },
        { value: 7.2, color: '#F59E0B', label: 'Gold' },
      ]
    },
    suggestions: ["Trim Quant exposure", "Is my property thing a problem?", "What's the ideal split?"],
  },

  "My short-term bucket is only ₹9L against a target of ₹12L. Is this risky? What emergency scenarios could this fail in?": {
    response: "Stress-testing your ₹9L bucket. 😰\n\n### The \"So What\"\nYour short-term buffer is a dam. Right now it's built too low.\n\n### Risk Analysis\n**Worst Case: Job loss + crash**\n• 6 months survival @ ₹45K/mo + ₹42K school fee = exhausted by month 5.\n• Any uninsured medical (₹2L) → forced equity liquidation at crash prices.\n• Fully funded ₹12L = zero forced liquidation.\n\n### Your Choices\n1. **Do nothing:** Accept tail risk.\n2. **Liquidate ₹3L equity → Debt over 30 days:** Build the wall.\n3. **Pause ₹35K SIPs for 8 months:** Stockpile cash.\n\n### Tax Implications\nSpread ₹3L sale over 2 months → stay under ₹1.25L LTCG → **Tax: ₹0**.",
    visuals: {
      metrics: [
        { label: 'Current', value: '₹9L', color: '#F59E0B' },
        { label: 'Target', value: '₹12L', color: '#10B981' },
        { label: 'Gap', value: '₹3L', color: '#EF4444' },
        { label: 'Cover', value: '5 months', color: '#64748B' },
      ]
    },
    suggestions: ["Fix the ₹3L gap now", "But I don't wanna sell equity..."],
  },

  "Quant Small Cap is +64% and my small cap allocation is 24% vs 15% target. Should I book partial profits now? How much and where to reinvest?": {
    response: "Yes — take chips off the table. 🎰\n\n### The \"So What\"\nSmall cap drifted to 24% (target 15%) on a tear. You've *won* this trade. Leaving it = gambling.\n\n### Risk Analysis\nSmall caps at peak PE (28x). Mean-reversion corrections: 15-20%.\n\n### Your Choices\n1. **Sell ₹3.5L (Recommended):** Back to 15%. ₹2L → HDFC BAF + ₹1.5L → Debt.\n2. **Staggered ₹1L/month:** DCA exit over 3 months.\n3. **Hold:** Accept crash risk.\n\n### Tax Implications\nGains ~₹1.36L vs ₹1.25L exemption → Tax **₹1,375** (0.39% of position). Phenomenally efficient.",
    visuals: {
      metrics: [
        { label: 'Current', value: '24%', color: '#EF4444' },
        { label: 'Target', value: '15%', color: '#10B981' },
        { label: 'Sell', value: '₹3.5L', color: '#4F46E5' },
        { label: 'Tax', value: '₹1,375', color: '#059669' },
      ]
    },
    suggestions: ["Make the trade", "What if Small Cap keeps running?", "Show me alternatives"],
  },

  "My house down-payment goal is ₹12L short with 2.8 years left. Currently saving ₹18k/mo via SIP. Can I close this gap faster by increasing SIP or using a bonus?": {
    response: "House gap acceleration plan. 🏡\n\nGap: ₹6.4L | SIP: ₹18K/mo | Timeline: 2.8 yrs\n\n### The \"So What\"\nCurrent ₹18K SIP reaches ₹20L by Mar 2029. Barely. Zero buffer for surprises.\n\n### Your Choices\n1. **SIP ₹23K (+₹5K):** ₹20L by **Oct 2028** (6mo early)\n2. **Lump sum ₹1.5L bonus:** ₹20L by **Dec 2028** (4mo early)\n3. **Both (Recommended):** ₹20L by **Jul 2028** (9mo early!)\n\n### Risk Analysis\nNever put 2-3yr goals in equity. Use Short Duration debt funds.\n\n### Tax Implications\nDebt fund gains at slab rate. ₹50K gain → ₹15K tax. ₹5K SIP from Feb surplus proves affordable.",
    visuals: {
      bars: [
        { label: 'Current → Mar 2029', pct: 68, color: '#94A3B8', detail: '₹18K SIP' },
        { label: 'Option 1 → Oct 2028', pct: 78, color: '#4F46E5', detail: '₹23K SIP' },
        { label: 'Option 3 → Jul 2028', pct: 90, color: '#10B981', detail: 'SIP + Bonus' },
      ]
    },
    suggestions: ["Set up ₹23K SIP", "Where to park the bonus?", "Best debt fund for this?"],
  },

  "Break down my ₹27.4k February spending by category — Travel ₹9.6k, Food ₹6.2k, Shopping ₹5.6k, Transport ₹3.2k, Subscriptions ₹2.8k. Flag where I am over my usual average.": {
    response: "Feb vs 3-month average: 📊\n\n✈️ Travel: ₹9.6K vs ₹4.1K → **+134%** 🔴\n🍔 Food: ₹6.2K vs ₹4.8K → +29% 🟡\n🛍️ Shopping: ₹5.6K vs ₹3.2K → **+75%** 🔴\n🚗 Transport: ₹3.2K vs ₹3.0K → +7% 🟢\n📱 Subs: ₹2.8K vs ₹2.8K → 0% 🟢\n\n### The \"So What\"\n**₹9.5K above average.** All overspend in discretionary: Travel, Shopping, Food. Structural costs (Transport, Subs) are fine.\n\n### Risk\n⚠️ 3 months of this → lifestyle creep resets your \"normal\"\n⚠️ ₹9.5K/mo overspend = **₹1.14L/yr** = your entire Education SIP gap\n\n### Your Choices\n1. **Freeze Travel + Shopping for rest of Feb (Recommended):** Cap Food at ₹4.8K. Finish at ~₹32K.\n2. **Travel sinking fund:** ₹3K/mo RD → ₹36K/yr budgeted for trips.\n3. **Accept & monitor March:** Riskier but less restrictive.\n\n### Tax\n₹1.14L redirected to ELSS = **₹34,200/yr tax savings**.",
    visuals: {
      bars: [
        { label: 'Travel', pct: 100, color: '#EF4444', detail: '₹9.6K (+134%)' },
        { label: 'Shopping', pct: 58, color: '#EF4444', detail: '₹5.6K (+75%)' },
        { label: 'Food', pct: 65, color: '#F59E0B', detail: '₹6.2K (+29%)' },
        { label: 'Transport', pct: 33, color: '#10B981', detail: '₹3.2K (ok)' },
        { label: 'Subs', pct: 29, color: '#10B981', detail: '₹2.8K (ok)' },
      ]
    },
    suggestions: ["Set category budgets", "The Goa trip was worth it 😎", "Help me resist impulse buys"],
  },

  "Which of my 3 cards (Regalia, Amazon, Gold) should I use for dining, shopping, travel, and groceries? Optimize for maximum rewards on each category.": {
    response: "Your card cheat sheet: 💳\n\n🍔 Dining → **Regalia** (2.6% • stack with Zomato Pro)\n👗 Online → **ICICI Amazon** (5% Amazon, 2% rest)\n✈️ Travel → **Regalia** (4x pts + SmartBuy 10x)\n🥦 Groceries/Fuel → **Gold** (2% flat)\n\n### The \"So What\"\nMonthly rewards jump from ₹1,700 → **₹2,100** = **₹4,800/yr boost** from swiping the right card. Zero extra spending.\n\n### Risk\n⚠️ SmartBuy offers change frequently — verify before booking\n⚠️ Some restaurants code as 'Entertainment' not 'Dining'\n⚠️ Never use reward cards for EMI — interest kills cashback\n\n### Your Choices\n1. **Full 4-category routing (Recommended):** Annual: ₹25,200\n2. **Simplified 2-card:** Regalia in-person, Amazon online. ~70% uplift.\n\n### Tax\n✅ All cashback is **non-taxable** (purchase discount).",
    visuals: {
      metrics: [
        { label: 'Current', value: '₹1,700/mo', color: '#F59E0B' },
        { label: 'Optimized', value: '₹2,100/mo', color: '#10B981' },
        { label: 'Annual Boost', value: '₹4,800', color: '#4F46E5' },
        { label: 'Cards', value: '3 Active', color: '#0EA5E9' },
      ]
    },
    suggestions: ["Save as my card rules 📌", "What about EMI purchases?", "Any offers I'm missing?"],
  },

  "I am 150 points from Platinum. I have 3 challenges worth 700 points total. What is the fastest way — complete challenges, earn through spending, or a combination?": {
    response: "3 paths, ranked by speed: 🏁\n\n🥇 **No Spend Week (2 days left):** +500 pts → instant Platinum. **Zero cost.**\n🥈 **Pay Regalia early (Credit Builder):** Score +15-25 pts. Today.\n🥉 **Spend ₹15K on Gold:** +150 pts. ~2 weeks. **Worst ROI.**\n\n### The \"So What\"\nChallenge path earns 500 pts by *not spending* — you save money AND earn rewards. Spending ₹15K for 150 pts = -99% ROI.\n\n### Risk\n⚠️ One purchase in 48 hrs resets No Spend streak (~30% failure rate)\n⚠️ Spending to earn points = #1 rewards program trap\n\n### Your Choices\n1. **No Spend Sprint (Recommended):** Finish 2 days. Zero cost, 500 pts.\n2. **Challenges + natural spending:** Best of both worlds.\n3. **Wait organically:** Normal spending gets 150 pts in ~2 weeks.\n\n### Tax\n₹15K in ELSS instead = **₹4,500 tax saved** — far more than 150 pts.",
    visuals: {
      metrics: [
        { label: 'Gap', value: '150 pts', color: '#F59E0B' },
        { label: 'Challenge Pool', value: '700 pts', color: '#4F46E5' },
        { label: 'Fastest', value: '2 days', color: '#10B981' },
        { label: 'Best Path', value: 'No Spend', color: '#059669' },
      ]
    },
    suggestions: ["Lock in No Spend Week", "Challenges + spending combo", "What comes after Platinum?"],
  },

  // ═══════════════════════════════════════════
  // Dashboard, Action, Money, Spend, Rewards — Card Context Flows
  // ═══════════════════════════════════════════

  // ── Dashboard: Car Insurance ──
  "My car insurance for the Creta is expiring in 12 days. The renewal quote is ₹18,400. Should I stick with this or look for better options?": {
    response: "You can do better than ₹18,400. 🚗\n\n❌ HDFC Ergo: **₹18,400** • IDV ₹7.2L • No engine cover\n✅ ICICI Lombard: **₹14,200** • IDV ₹7.4L • Engine + Consumables included\n✅ Bajaj Allianz: **₹15,100** • IDV ₹7.1L\n\n### The \"So What\"\nOverpaying **₹4,200/yr** for *less* coverage. ICICI = higher IDV + free engine protection (costs ₹2K extra on HDFC). Over car's life = **₹20K+ saved**.\n\n### Risk\n✅ NCB 35% transfers automatically (IRDAI mandated)\n⚠️ CSR: HDFC 98.1% vs ICICI 96.7% — marginal\n⚠️ Don't let it lapse — ₹2K fine + full liability\n\n### Your Choices\n1. **Switch to ICICI (Recommended):** 15 min online. Save ₹4,200/yr.\n2. **Negotiate HDFC:** Retention desk may match.\n3. **Renew as-is:** ₹18,400 for zero hassle.\n\n### Tax\n₹4,200 saved → ELSS = **₹1,302 tax savings**. Total: ₹5,502/yr.",
    visuals: {
      metrics: [
        { label: 'Current', value: '₹18,400', color: '#EF4444' },
        { label: 'Best Quote', value: '₹14,200', color: '#10B981' },
        { label: 'Savings', value: '₹4,200/yr', color: '#4F46E5' },
        { label: 'Deadline', value: '12 days', color: '#F59E0B' },
      ]
    },
    suggestions: ["Switch to ICICI Lombard", "Haggle with HDFC Ergo first", "Set a renewal reminder"],
  },

  // ── Dashboard: Electricity Bill ──
  "I have an electricity bill of ₹2,840 due in 2 days. Please pay it from my salary account.": {
    response: "On it! ⚡\n\n💳 **₹2,840** • Due in 2 days\n🏦 Source: HDFC Salary (₹85K balance)\n💰 Post-payment: ₹82,160\n\n### The \"So What\"\nPay via **Regalia instead** → 28 reward pts (₹14 free) + 45-day float keeping ₹2,840 in your salary account longer.\n\n### Your Choices\n1. **Pay via Regalia (Recommended):** Free points + float.\n2. **Direct debit:** Instant, simpler.\n3. **Set up auto-pay for all utilities:** Never track bills again.\n\n### Tax\n✅ Not deductible. Reward points from card payment are non-taxable.",
    visuals: {
      metrics: [
        { label: 'Amount', value: '₹2,840', color: '#F59E0B' },
        { label: 'Due', value: '2 days', color: '#EF4444' },
        { label: 'Points', value: '28 pts', color: '#10B981' },
        { label: 'Balance After', value: '₹82,160', color: '#4F46E5' },
      ]
    },
    suggestions: ["Pay via Regalia (smart)", "Just pay from salary", "Set up auto-pay for everything"],
  },

  // ── Dashboard: Surplus Cash ──
  "I have ₹15,000 surplus cash in my account. You suggested investing it. What's the best fund for this right now?": {
    response: "₹15K idle = losing ₹3.20/day to inflation. 💪\n\n### The \"So What\"\nSavings @ 3.5% vs inflation @ 5.5% = **2% real loss**. That's ₹300/yr in purchasing power destroyed.\n\n### Your Choices\n1. **ELSS (Recommended if 80C gap):** Closes 83% of your ₹18K gap. Tax saving: **₹4,650 instant**. 3yr lock-in, 14% CAGR.\n2. **Parag Parikh Flexi Cap:** Your best fund (21.7% XIRR). No lock-in.\n3. **Liquid Fund:** Park @ 7.1% while you decide. Move anytime.\n\n### Tax\n• ELSS: ₹15K × 31% = **₹4,650 saved** (45% instant return)\n• Flexi Cap: LTCG 12.5% above ₹1.25L after 12mo\n• Verdict: 80C gap exists → ELSS. Otherwise → Flexi Cap.",
    visuals: {
      metrics: [
        { label: 'Surplus', value: '₹15K', color: '#F59E0B' },
        { label: 'Daily Loss', value: '₹3.20', color: '#EF4444' },
        { label: 'ELSS Tax Save', value: '₹4,650', color: '#10B981' },
        { label: 'Best XIRR', value: '21.7%', color: '#4F46E5' },
      ]
    },
    suggestions: ["Put it in ELSS", "Add to Parag Parikh", "Just park in Liquid for now"],
  },

  // ── Dashboard: Health Top-up ──
  "I'm interested in the ₹15L health insurance top-up for ₹267/month. Can you explain the coverage details?": {
    response: "Smartest insurance move at ₹267/mo. 📦\n\n🏥 Base: ₹5L (HDFC Ergo)\n💡 Mumbai ICU: ₹10-15L\n⚠️ Gap: ₹5-10L uncovered\n\n### The \"So What\"\nFor less than Spotify, you add **₹15L coverage**. One cardiac surgery = ₹8-12L. Without this, you'd liquidate investments at the worst time. **₹3,204/yr protects ₹75L+ in wealth.**\n\n### Risk\n⚠️ Activates only after base ₹5L exhausted\n⚠️ 2-4yr waiting for pre-existing conditions — start now\n\n### Your Choices\n1. **Buy ₹15L Top-up (Recommended):** ₹267/mo for ₹20L total. Best-value insurance in India.\n2. **Upgrade base to ₹20L:** Simpler but ₹8-12K/yr.\n3. **Wait:** Not recommended — risk of health event.\n\n### Tax\n80D deductible: Tax saved = **₹993/yr**. Net cost: **₹184/mo** for ₹15L cover.",
    visuals: {
      metrics: [
        { label: 'Premium', value: '₹267/mo', color: '#10B981' },
        { label: 'Coverage', value: '₹15L', color: '#4F46E5' },
        { label: 'Total Cover', value: '₹20L', color: '#059669' },
        { label: 'Tax Saved', value: '₹993/yr', color: '#0EA5E9' },
      ]
    },
    suggestions: ["Buy ₹15L top-up", "Compare providers for me", "What about family floater?"],
  },

  // ── Money: Medium Term Bucket ──
  "My medium term bucket has 73% equity allocation against a target of 30%. Help me rebalance by moving ₹1.2L from high-risk equity to debt.": {
    response: "73% equity in a 2-5yr bucket = gambling with goals. 👕\n\n### The \"So What\"\nIf markets correct 25% when you need this money, ₹10.95L → ₹8.2L. Forced loss or delayed goals. Move to 30/70 target.\n\n### Risk\n⚠️ ₹1.2L move only closes 19% of ₹6.45L gap — need systematic monthly transfers\n⚠️ Debt fund selection: Short Duration > Ultra Short > Liquid\n\n### Your Choices\n1. **₹1.2L now + ₹1L/mo for 5 months (Recommended):** Hits 30/70 by month 6, tax-optimized.\n2. **₹1.2L only:** Drops to 65%. Better but still overweight.\n3. **Full ₹6.45L at once:** Fastest but LTCG tax = ₹8,625.\n\n### Tax\n₹1.2L sale: LTCG ~₹36K (within ₹1.25L exemption) → **Tax: ₹0**.",
    visuals: {
      metrics: [
        { label: 'Current', value: '73%', color: '#EF4444' },
        { label: 'Target', value: '30%', color: '#10B981' },
        { label: 'Overweight', value: '₹6.45L', color: '#F59E0B' },
        { label: 'Tax', value: '₹0', color: '#059669' },
      ],
      bars: [
        { label: 'Equity (Current)', pct: 73, color: '#EF4444', detail: '₹10.95L' },
        { label: 'Equity (Target)', pct: 30, color: '#10B981', detail: '₹4.5L' },
      ]
    },
    suggestions: ["Start ₹1.2L + monthly plan", "Just move ₹1.2L for now", "Show me debt fund options"],
  },

  // ── Money: Term Insurance ──
  "I don't have any term insurance. I'm 32 with a ₹75L portfolio and dependents. What's the right term plan coverage and which provider should I pick?": {
    response: "Your **#1 financial gap**. 🚨\n\n₹75L portfolio lasts only 12-15 years without income replacement. A ₹1.5Cr term plan = **25+ years** for just ₹1K/mo.\n\n### The \"So What\"\nAt 32, you get the cleanest underwriting. Every year of delay = 5-8% premium hike + risk of medical loading.\n\n### Risk\n⚠️ ₹1Cr sounds enough but = ₹75L in 2040 (inflation). Go ₹1.5Cr minimum.\n⚠️ Consider splitting across 2 insurers for claim diversification.\n\n### Your Choices\n1. **HDFC Click 2 Protect ₹1.5Cr (Recommended):** ₹12,400/yr, 98.7% CSR\n2. **₹2Cr future-proof:** ₹16,800/yr — extra ₹4,400 buys ₹50L more\n3. **Split: ₹1Cr HDFC + ₹50L Max Life:** Diversified claim risk\n\n### Tax\n80C deduction: Tax saved = **₹3,844/yr**. Effective cost: **₹713/mo**. Death benefit is **100% tax-free**.",
    visuals: {
      metrics: [
        { label: 'Cover', value: '₹1.5Cr', color: '#4F46E5' },
        { label: 'Premium', value: '₹12,400/yr', color: '#10B981' },
        { label: 'Tax Saved', value: '₹3,844/yr', color: '#0EA5E9' },
        { label: 'CSR', value: '98.7%', color: '#059669' },
      ]
    },
    suggestions: ["Apply for HDFC Life ₹1.5Cr", "Show me ₹2Cr options", "Which riders do I need?"],
  },

  // ── Money: Infra Sector ──
  "Infrastructure sector is booming. I don't hold any infra-specific funds. Should I add SBI Bluechip or an Infra thematic fund to my portfolio?": {
    response: "Govt capex at ₹11.1L Cr is massive — but thematic = cyclical weapon. 🌟\n\n### The \"So What\"\nSBI Bluechip has ~15% infra exposure but isn't an infra play. Dedicated thematic funds boom +38% but bust -25 to -40%. Can you stomach a 40% drawdown?\n\n### Risk\n⚠️ ~3 years into upcycle. 2-4yr tailwind left but entry at elevated valuations.\n⚠️ Hidden overlap with Quant Small Cap (holds L&T, ABB)\n⚠️ 90% of thematic investors hold too long\n\n### Your Choices\n1. **5% tactical — ICICI Pru Infra (Recommended):** 32.1% 3Y CAGR. Set 2yr review.\n2. **SBI Bluechip:** Safer diversified. Not true infra alpha.\n3. **Skip thematic:** Add to PPFAS / HDFC MidCap instead.\n\n### Tax\nSame equity LTCG: 12.5% above ₹1.25L after 12mo. Hold >12mo before exiting.",
    visuals: {
      metrics: [
        { label: 'SBI Bluechip', value: '15.8%', color: '#0EA5E9' },
        { label: 'ICICI Infra', value: '32.1%', color: '#10B981' },
        { label: 'Nippon Infra', value: '38.4%', color: '#059669' },
        { label: 'Allocation', value: '5%', color: '#4F46E5' },
      ]
    },
    suggestions: ["Put 5% in ICICI Infra", "Play it safe with SBI Bluechip", "Skip thematic entirely"],
  },

  // ── Rewards: Referral Program ──
  "How does the referral program work? I want to refer a friend and earn 300 points.": {
    response: "Easiest points you'll ever earn. 🤝\n\n🎁 You: **300 pts** per referral\n🎁 Friend: **200 pts** on signup\n✅ Friend must complete KYC + link 1 account\n\n### The \"So What\"\n5 referrals = 1,500 pts → past Platinum (you need only 150). **Highest pts-per-effort activity**. 2 minutes each.\n\n### Risk\n⚠️ Duplicate/self-referrals get reversed\n⚠️ Points expire in 12 months\n\n### Your Choices\n1. **Refer 1 now (Recommended):** 300 pts → instant Platinum\n2. **Batch 5 friends:** 1,500 pts = permanent cushion\n\n### Tax\n✅ Loyalty rewards = **non-taxable** under current rules.",
    visuals: {
      metrics: [
        { label: 'You Earn', value: '300 pts', color: '#10B981' },
        { label: 'Friend Gets', value: '200 pts', color: '#4F46E5' },
        { label: 'To Platinum', value: '150 pts', color: '#F59E0B' },
        { label: '5 Referrals', value: '1,500 pts', color: '#059669' },
      ]
    },
    suggestions: ["Share my referral link", "How many can I refer?"],
  },

  // ── Rewards: KYC Update ──
  "I need to update my KYC. Walk me through the process and confirm the 100 points reward.": {
    response: "5 minutes for **100 pts** — easiest ever. 🎯\n\n1️⃣ Profile → KYC Verification\n2️⃣ Upload Aadhaar (or DigiLocker)\n3️⃣ Live selfie for face match\n4️⃣ PAN auto-verified\n5️⃣ E-sign declaration\n\n### The \"So What\"\nBeyond 100 pts: unlocks higher limits, auto-pay, and premium advisory. It's mandatory for most investment actions anyway.\n\n### Your Choices\n1. **Complete now (Recommended):** 5 min → 100 pts + full access\n2. **Defer:** Basic features work but investment actions blocked\n\n### Tax\nKYC enables ELSS/NPS → gateway to **₹33,600/yr** in tax savings.",
    visuals: {
      metrics: [
        { label: 'Points', value: '100 pts', color: '#10B981' },
        { label: 'Time', value: '5 min', color: '#4F46E5' },
        { label: 'Unlocks', value: 'Full Access', color: '#059669' },
        { label: 'Tax Savings', value: '₹33,600/yr', color: '#0EA5E9' },
      ]
    },
    suggestions: ["Let's do KYC now", "What docs do I need?"],
  },

  // ── Rewards: Link Bank Account ──
  "I want to link my bank account for auto-tracking. What do I earn and how safe is it?": {
    response: "Full auto-tracking unlocked. ✨\n\n🎁 **200 pts** on first link\n📊 Auto expense categorization\n🔔 Real-time balance alerts\n📋 Smart bill detection\n\n### The \"So What\"\nManual tracking has 90% dropout in 30 days. Auto-tracking = proactive alerts on overspending, bills, and idle cash — *before* you think about it.\n\n### Risk\n✅ RBI-regulated Account Aggregator — **read-only** (can never move money)\n✅ Credentials never stored. Revocable anytime.\n\n### Your Choices\n1. **Link HDFC salary (Recommended):** Primary account → 200 pts + full tracking\n2. **Link all accounts:** Complete financial picture\n3. **Skip:** Manual entry (less accurate, high effort)",
    visuals: {
      metrics: [
        { label: 'Points', value: '200 pts', color: '#10B981' },
        { label: 'Security', value: 'Read-only', color: '#4F46E5' },
        { label: 'Framework', value: 'RBI AA', color: '#059669' },
        { label: 'Dropout', value: '90% manual', color: '#EF4444' },
      ]
    },
    suggestions: ["Link my HDFC account", "How secure is this really?"],
  },

  // ── Spend: Summer Trip Budget ──
  "I've already booked flights for my summer trip, but I need to plan for the hotel bills which I'll pay during the trip. Help me budgert for this.": {
    response: "Don't let the trip wreck your SIPs. ✈️\n\n✅ Flights: Booked\n🏨 Hotels (5N): ₹45-60K\n🚕 Transport: ₹8-12K\n🍽 Food: ₹15-20K\n🎒 Activities: ₹10-15K\n**Total: ₹78K-₹1.07L**\n\n### The \"So What\"\n~2.5x your monthly budget as a one-time hit. Without planning, you'll skip a month of SIPs.\n\n### Risk\n⚠️ Trip spending typically exceeds budget by 20-30%\n⚠️ Credit card float trap: ₹1L on Regalia at 3.5%/mo = ₹3,500 penalty\n\n### Your Choices\n1. **Trip RD: ₹25K/mo × 3 months (Recommended):** ₹75K by May. Top up ₹25K from surplus. Zero SIP disruption.\n2. **Liquid Fund withdrawal:** ₹1.2L from ₹6L. Leaves 5.3mo emergency cover (tight).\n3. **Card EMI:** Avoid — costs negate cashback.\n\n### Tax\n💡 Book hotels via SmartBuy = 10x Regalia points (3.3% back). On ₹60K = **₹1,980 free**.",
    visuals: {
      metrics: [
        { label: 'Est. Total', value: '₹1.07L', color: '#F59E0B' },
        { label: 'RD Plan', value: '₹25K/mo', color: '#4F46E5' },
        { label: 'SIP Impact', value: 'Zero', color: '#10B981' },
        { label: 'SmartBuy', value: '₹1,980', color: '#059669' },
      ]
    },
    suggestions: ["Start ₹25K RD for the trip", "Pull from Liquid Fund", "Book hotels via SmartBuy"],
  },

  // ── Spend: Netflix Subscription ──
  "You mentioned my Netflix usage is low compared to the cost. Should I cancel it or downgrade?": {
    response: "Cold math on Netflix. 🍿\n\n🎥 **Premium:** ₹649/mo • ~3 hrs/mo • **₹216/hr**\nA PVR ticket is cheaper at ₹150/hr.\n\n### The \"So What\"\nPaying for 4 screens + 4K but watching 3 hrs on 1 device. Basic with Ads = same content, saves **₹6,000/yr**.\n\n### Risk\n⚠️ Usage may spike for new releases (still fine on Basic at ₹15/hr)\n⚠️ Check if family uses other screens before downgrading\n\n### Your Choices\n1. **Basic with Ads ₹149/mo (Recommended):** Save ₹500/mo (₹6K/yr). Minor ads.\n2. **Standard ₹499/mo:** Save ₹150/mo. No ads, 1080p.\n3. **Cancel:** Save ₹649/mo. Use YouTube/JioCinema free.\n4. **Keep Premium:** If family uses 2+ screens.\n\n### Tax\n₹6K saved → ELSS = **₹1,860 extra tax savings**. Total benefit: ₹7,860/yr.",
    visuals: {
      metrics: [
        { label: 'Current', value: '₹649/mo', color: '#EF4444' },
        { label: 'Recommended', value: '₹149/mo', color: '#10B981' },
        { label: 'Savings', value: '₹6K/yr', color: '#4F46E5' },
        { label: 'Cost/hr', value: '₹216', color: '#F59E0B' },
      ]
    },
    suggestions: ["Drop to Basic with Ads", "Downgrade to Standard", "Check if family uses it first"],
  },

  // ── Action/Advisor: Insurance Switch ──
  "I noticed you're paying ₹18k for HDFC Ergo. ICICI Lombard offers better coverage for ₹14k. Shall we switch?": {
    response: "Side-by-side — spoiler: switch wins. 📊\n\n✅ ICICI Lombard: **₹14K/yr** • IDV ₹7.4L • Engine + Consumables included\n❌ HDFC Ergo: **₹18K/yr** • IDV ₹7.2L • Engine protection ₹2K extra\n\n### The \"So What\"\n**₹4,000/yr saved** with *better* coverage — higher IDV, free engine + consumables. Over 5 years = **₹20,000 saved**.\n\n### Risk\n⚠️ CSR gap: HDFC 98.1% vs ICICI 96.7% — marginal (1 in 70 claims)\n✅ NCB 35% transfers automatically (IRDAI mandate)\n⚠️ Verify ICICI cashless garages in your area\n\n### Your Choices\n1. **Switch to ICICI Lombard (Recommended):** 15-min online. Same cover + ₹4K saved.\n2. **Negotiate with HDFC:** Call retention desk with ICICI quote.\n3. **Wait for renewal:** Cleaner switch but delays savings.\n\n### Tax\n₹4K saved → ELSS = **₹1,240 tax savings**. Total: ₹5,240/yr.",
    visuals: {
      metrics: [
        { label: 'HDFC Ergo', value: '₹18K/yr', color: '#EF4444' },
        { label: 'ICICI Lombard', value: '₹14K/yr', color: '#10B981' },
        { label: 'Savings', value: '₹4K/yr', color: '#4F46E5' },
        { label: '5-Year', value: '₹20K', color: '#059669' },
      ]
    },
    suggestions: ["Switch to ICICI Lombard", "Haggle with HDFC Ergo", "Show me more options"],
  },
}

/* ─── Fallback response ─── */
const fallbackResponse = {
  response: "Ooh, good one! Let me dig into your numbers and give you a proper answer — no generic advice here. 🔍\n\nWhat do you want to start with?",
  suggestions: ["How's my portfolio doing?", "Where's my money going?", "Any tax hacks left?"],
}

export default function Advisor() {
  const location = useLocation()
  const navigate = useNavigate()
  const { initialQuery, activeItem, context, allItems = [] } = location.state || {}
  const type = {
    display: 'var(--font-display)',
    body: 'var(--font-body)',
    mono: 'var(--font-mono)',
  }
  
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [activeCard, setActiveCard] = useState(activeItem || null)
  const [hasStartedChat, setHasStartedChat] = useState(false)
  const [showDetailScreen, setShowDetailScreen] = useState(!!activeItem)
  const [detailLevel, setDetailLevel] = useState(1)
  const [activeInsight, setActiveInsight] = useState(null)
  const [showNewsFeed, setShowNewsFeed] = useState(false)
  const [newsStartIndex, setNewsStartIndex] = useState(0)
  const chatEndRef = useRef(null)
  const inputRef = useRef(null)

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  // Process incoming card context
  useEffect(() => {
    if (activeCard && activeCard.context && !showDetailScreen) {
      setHasStartedChat(true)
      const prompt = activeCard.context
      
      setMessages([
        { role: 'user', text: prompt, isHidden: true }
      ])
      
      setIsTyping(true)
      setTimeout(() => {
        const flow = chatFlows[prompt]
        if (flow) {
          setMessages([
            { role: 'user', text: prompt, isHidden: true },
            { 
                role: 'ai', 
                text: flow.response, 
                suggestions: flow.suggestions, 
                flowKey: prompt,
                cardData: flow.cardData 
            }
          ])
        } else {
          setMessages([
            { role: 'user', text: prompt, isHidden: true },
            { role: 'ai', text: fallbackResponse.response, suggestions: fallbackResponse.suggestions }
          ])
        }
        setIsTyping(false)
      }, 1200)
    } else if (initialQuery) {
      setHasStartedChat(true)
      handleUserMessage(initialQuery, true)
    }
  }, [activeCard, showDetailScreen])

  /* ─── Deep-dive options per action card ─── */
  const getDeepDives = (item) => {
    const map = {
      // ── Existing Action Card entries ──
      'rebalance': [
        { label: 'Show me the math', query: item.context },
        { label: 'Which funds to sell first?', query: 'Which specific funds should I sell first to rebalance my equity from 73% to 60%? Factor in LTCG tax impact.' },
        { label: 'How long can I wait safely?', query: 'What happens if I delay this rebalance by 3 months? What is the downside risk?' },
      ],
      'insurance-gap': [
        { label: 'How much cover exactly?', query: item.context },
        { label: 'Term vs ULIP — which wins?', query: "I'm considering term insurance. What's the fundamental difference vs ULIP and why should I choose term?" },
        { label: 'Compare top 3 plans', query: 'Compare the top 3 term insurance plans for a 32-year-old wanting ₹1Cr cover. Give premiums and claim settlement ratios.' },
      ],
      'gold-correction': [
        { label: 'Should I buy at this dip?', query: item.context },
        { label: 'SGB vs Gold ETF — right now?', query: 'SGB vs Gold ETF — which is better given the current 4% dip in gold prices?' },
        { label: "What's my ideal exposure?", query: 'Calculate my optimal gold allocation given my ₹75L portfolio and current 11% exposure in SGB.' },
      ],
      // ── Money FlipCard entries ──
      'net-worth': [
        { label: 'Break down my ₹1.25Cr', query: 'Break down my ₹1.25Cr net worth across every asset — equity funds, gold, property, savings. What percentage is each and where am I over-concentrated?' },
        { label: 'How to reach ₹2Cr faster?', query: 'I have ₹1.25Cr net worth growing at 18.4% XIRR. What is the fastest realistic path to ₹2Cr? Factor in my current SIPs and market conditions.' },
        { label: 'Am I too concentrated anywhere?', query: 'Is my ₹1.25Cr portfolio too concentrated in any single asset class or fund? Check diversification and suggest specific rebalancing moves.' },
      ],
      'portfolio-mix': [
        { label: 'Is short-term bucket dangerously low?', query: 'My short-term bucket is only ₹9L against a target of ₹12L. Is this risky? What emergency scenarios could this fail in?' },
        { label: 'Rebalance with zero tax hit', query: 'Give me a step-by-step rebalance plan to fix my 4-bucket allocation. Minimize tax impact while moving ₹3L to the short-term bucket.' },
        { label: 'Best allocation for my age & risk', query: 'What is the ideal 4-bucket allocation for a 32-year-old with moderate risk appetite, ₹75L invested, and goals including house purchase and retirement?' },
      ],
      'top-gainers': [
        { label: 'Should I book profits in small caps?', query: 'Quant Small Cap is +64% and my small cap allocation is 24% vs 15% target. Should I book partial profits now? How much and where to reinvest?' },
        { label: 'What to do about Axis Bluechip?', query: 'Axis Bluechip is at -3% return while Nifty is up 15%. Should I exit, hold, or switch to a better large cap fund? Compare alternatives.' },
        { label: 'Reinvest profits where?', query: 'If I trim ₹2L from my top gainers, where should I redeploy — debt funds, balanced advantage, or international equity? Consider current market conditions.' },
      ],
      'life-goals': [
        { label: 'How to close ₹12L house gap?', query: 'My house down-payment goal is ₹12L short with 2.8 years left. Currently saving ₹18k/mo via SIP. Can I close this gap faster by increasing SIP or using a bonus?' },
        { label: 'Is retirement SIP of ₹25k enough?', query: 'My retirement goal is ₹3Cr, currently at ₹45L (15%). Is ₹25k/mo SIP on track to reach ₹3Cr by 2050 or do I need to increase it? Show me projections.' },
        { label: 'Child education needs ₹39L more', query: 'Child education goal needs ₹39L more over 14 years. My SIP is ₹12k/mo. Is the XIRR assumption of 12% realistic? What if returns are lower?' },
      ],
      // ── Spend FlipCard entries ──
      'feb-outflow': [
        { label: 'Where exactly am I overspending?', query: 'Break down my ₹27.4k February spending by category — Travel ₹9.6k, Food ₹6.2k, Shopping ₹5.6k, Transport ₹3.2k, Subscriptions ₹2.8k. Flag where I am over my usual average.' },
        { label: 'Daily budget to stay on track', query: 'I have ₹17.6k left for 26 days in February. What is my safe daily budget? Which categories should I cut first to stay within ₹45k?' },
        { label: 'Compare with last 3 months', query: 'Compare my February spending of ₹27.4k with December, January, and November. Show me the trend and flag any escalating categories.' },
      ],
      'credit-cards': [
        { label: 'Best card for each category', query: 'Which of my 3 cards (Regalia, Amazon, Gold) should I use for dining, shopping, travel, and groceries? Optimize for maximum rewards on each category.' },
        { label: 'Am I losing rewards anywhere?', query: 'Analyze my card usage: Regalia ₹45k, Amazon ₹12.1k, Gold ₹24.75k. Am I using the wrong card for any spending category and losing potential cashback?' },
        { label: 'Should I close any card?', query: 'I have 3 credit cards with annual fees. Is each card justified? Should I close any card or consolidate spending to fewer cards?' },
      ],
      'upcoming-expenses': [
        { label: 'Fund the ₹11k insurance gap', query: 'Insurance premium needs ₹11k more by Mar 20. Where should this come from — salary account, savings, or liquid fund? What is the safest source without disrupting SIPs?' },
        { label: 'Plan the ₹15k car service', query: 'Car service is ₹15k in April with no funding planned. Help me set aside money from the next salary cycle without disrupting my ₹35k/mo SIP commitment.' },
        { label: 'Auto-fund future expenses', query: 'How can I set up automatic funding for big upcoming expenses so I am never caught short? Suggest RD, sweep-in, or goal-based saving strategies.' },
      ],
      // ── Rewards FlipCard entries ──
      'gold-status': [
        { label: 'Fastest path to Platinum', query: 'I am 150 points from Platinum. I have 3 challenges worth 700 points total. What is the fastest way — complete challenges, earn through spending, or a combination?' },
        { label: 'Is Platinum worth the effort?', query: 'Platinum gives 2% cashback, 8 lounge visits, ₹5k voucher, fee waiver, AI concierge. For my ₹1.2L annual card spend, is the total value worth pursuing?' },
        { label: 'Gold vs Platinum side-by-side', query: 'Show me a side-by-side comparison of my current Gold tier benefits vs Platinum benefits. Quantify the annual value difference in rupees.' },
      ],
      'challenges': [
        { label: 'How to win No Spend Week?', query: 'I am on day 5 of 7 in No Spend Week challenge. Give me tactical tips — meal prep, free entertainment, avoiding triggers — to survive 2 more days.' },
        { label: 'Credit Builder — pay early how?', query: 'Credit Builder challenge: pay a card bill 10+ days before due date. Which card should I pay, how much does it improve my credit score, and when is the optimal timing?' },
        { label: 'Automate SIP streak forever', query: 'SIP streak is 6/12 months. How do I ensure I never miss a month? Set up failsafes — backup mandates, alerts, buffer in salary account — so this runs on autopilot.' },
      ],
      'rewards-earned': [
        { label: 'How to earn ₹4.2k more this year', query: 'Break down exactly what actions I need to take to earn ₹4.2k more in rewards: which card for which category, which offers to activate, and points to redeem vs accumulate.' },
        { label: 'Redeem or accumulate points?', query: 'I have reward points across 3 cards. Should I redeem now for cashback or accumulate for bigger redemptions like flight upgrades or hotel nights?' },
        { label: 'Card optimization cheat sheet', query: 'Create a simple card optimization cheat sheet: for every spending category in my life, tell me which of my 3 cards to swipe for maximum rewards.' },
      ],
    }
    return map[item.id] || [
      { label: 'Analyze this for me', query: item.context },
      { label: "What's my best next step?", query: `Based on: ${item.title} — ${item.subtitle}. What is the single best next step I should take?` },
      { label: 'Show me the financial impact', query: `What is the quantified financial impact of: ${item.title}? Give me numbers and timelines.` },
    ]
  }

  /* ─── Card Visual Data (rich context per FlipCard) ─── */
  const getCardVisual = (cardId) => {
    const v = {
      'net-worth': {
        metrics: [
          { label: 'Assets', value: '₹1.40Cr', color: '#10B981' },
          { label: 'Debts', value: '₹12.4L', color: '#EF4444' },
          { label: 'XIRR', value: '18.4%', color: '#4F46E5' },
          { label: 'SIP/Mo', value: '₹35k', color: '#0EA5E9' },
        ],
        bars: [
          { label: 'Real Estate', pct: 36, color: '#E11D48', detail: '₹50L • 8.5%' },
          { label: 'Equity MFs', pct: 28, color: '#4F46E5', detail: '₹38.8L • 22.1%' },
          { label: 'FDs & Bonds', pct: 7, color: '#0EA5E9', detail: '₹10.5L • 7.4%' },
          { label: 'Gold (SGB)', pct: 4, color: '#F59E0B', detail: '₹5.5L • 14.8%' },
          { label: 'Stocks/ETFs', pct: 6, color: '#10B981', detail: '₹8L • 16.2%' },
        ],
        sparkline: [18, 22, 25, 28, 34, 42, 55, 62, 75, 88, 102, 125],
        alerts: [
          { type: 'warning', text: 'Equity at 65% — above 60% target. Rebalance ₹3.8L → debt' },
          { type: 'positive', text: '18.4% XIRR beating 12% benchmark by 6.4%' },
        ],
      },
      'portfolio-mix': {
        metrics: [
          { label: 'Liquid', value: '₹6L (8%)', color: '#10B981' },
          { label: 'Short', value: '₹9L (12%)', color: '#0EA5E9' },
          { label: 'Medium', value: '₹15L (20%)', color: '#F59E0B' },
          { label: 'Long', value: '₹45L (60%)', color: '#4F46E5' },
        ],
        segments: [
          { value: 8, color: '#10B981' },
          { value: 12, color: '#0EA5E9' },
          { value: 20, color: '#F59E0B' },
          { value: 60, color: '#4F46E5' },
        ],
        bars: [
          { label: 'Liquid (< 6mo)', pct: 8, color: '#10B981', detail: '5.2% XIRR' },
          { label: 'Short (6mo–2yr)', pct: 12, color: '#0EA5E9', detail: '7.8% XIRR' },
          { label: 'Medium (2–5yr)', pct: 20, color: '#F59E0B', detail: '12.4% XIRR' },
          { label: 'Long (5yr+)', pct: 60, color: '#4F46E5', detail: '22.1% XIRR' },
        ],
        alerts: [
          { type: 'warning', text: 'Short-term bucket needs +₹3L to hit target' },
          { type: 'warning', text: 'Medium bucket 73% equity — rebalance ₹1.2L to debt' },
        ],
      },
      'top-gainers': {
        metrics: [
          { label: 'Best Fund', value: '+64%', color: '#10B981' },
          { label: 'Alpha vs Nifty', value: '+8.2%', color: '#059669' },
          { label: 'Sharpe', value: '1.7', color: '#4F46E5' },
          { label: 'Funds in Green', value: '4 of 6', color: '#10B981' },
        ],
        funds: [
          { name: 'Quant Small Cap', ret: '+64%', val: '₹12.4L', tag: '📈 Book Profit', tagColor: '#92400E', tagBg: '#FEF3C7' },
          { name: 'HDFC MidCap', ret: '+41%', val: '₹8.1L', tag: '✅ Hold', tagColor: '#065F46', tagBg: '#ECFDF5' },
          { name: 'PPFAS Flexi', ret: '+28%', val: '₹18.2L', tag: '✅ Hold', tagColor: '#065F46', tagBg: '#ECFDF5' },
          { name: 'SGB 2028', ret: '+14%', val: '₹5.5L', tag: '🛡️ Steady', tagColor: '#475569', tagBg: '#F1F5F9' },
          { name: 'ICICI Pru Value', ret: '+4%', val: '₹3L', tag: '👀 Watch', tagColor: '#92400E', tagBg: '#FFFBEB' },
          { name: 'Axis Bluechip', ret: '-3%', val: '₹2.1L', tag: '🚫 Exit', tagColor: '#991B1B', tagBg: '#FEF2F2' },
        ],
        alerts: [
          { type: 'warning', text: 'Small Cap ₹12.4L — high concentration. Trim ₹2L' },
          { type: 'negative', text: 'Axis Bluechip negative 12mo — consider exiting' },
        ],
      },
      'life-goals': {
        metrics: [
          { label: 'Goals', value: '4 Active', color: '#4F46E5' },
          { label: 'On Track', value: '2 of 4', color: '#10B981' },
          { label: 'Monthly SIP', value: '₹55k', color: '#0EA5E9' },
          { label: 'Biggest Gap', value: '₹2.55Cr', color: '#EF4444' },
        ],
        goals: [
          { label: 'Emergency Fund', saved: '₹6L', target: '₹6L', pct: 100, color: '#10B981', status: 'Done ✓' },
          { label: 'House Down-pay', saved: '₹13.6L', target: '₹20L', pct: 68, color: '#E11D48', status: '₹6.4L away' },
          { label: 'Child Education', saved: '₹11L', target: '₹50L', pct: 22, color: '#F59E0B', status: '14 yrs left' },
          { label: 'Retirement', saved: '₹45L', target: '₹3Cr', pct: 15, color: '#4F46E5', status: '24 yrs left' },
        ],
        alerts: [
          { type: 'warning', text: 'Child Education SIP needs +₹5k/mo for 12% track' },
          { type: 'positive', text: 'House down-payment on track for Mar 2029' },
        ],
      },
      'feb-outflow': {
        metrics: [
          { label: 'Spent', value: '₹27.4k', color: '#F97316' },
          { label: 'Budget', value: '₹45k', color: '#64748B' },
          { label: 'Safe/Day', value: '₹677', color: '#10B981' },
          { label: 'vs Last Mo', value: '-12%', color: '#10B981' },
        ],
        gauge: { value: 61, label: '61% Used' },
        categories: [
          { label: 'Travel', val: 9.6, max: 12, color: '#F97316' },
          { label: 'Food & Dining', val: 6.2, max: 10, color: '#EF4444' },
          { label: 'Shopping', val: 5.6, max: 6, color: '#8B5CF6' },
          { label: 'Transport', val: 3.2, max: 5, color: '#0EA5E9' },
          { label: 'Subscriptions', val: 2.8, max: 4, color: '#10B981' },
        ],
        alerts: [
          { type: 'warning', text: 'Shopping ₹5.6k — 93% of category budget used' },
          { type: 'positive', text: '12% less than January — good trend' },
        ],
      },
      'credit-cards': {
        metrics: [
          { label: 'Used', value: '₹81.9k', color: '#4F46E5' },
          { label: 'Limit', value: '₹4L', color: '#64748B' },
          { label: 'Utilization', value: '20%', color: '#10B981' },
          { label: 'Cards', value: '3 Active', color: '#0EA5E9' },
        ],
        cards: [
          { name: 'HDFC Regalia', used: '₹45k', limit: '₹1.2L', pct: 38, color: '#3B82F6', tip: '4x dining' },
          { name: 'ICICI Amazon', used: '₹12.1k', limit: '₹80k', pct: 15, color: '#F59E0B', tip: '5% Amazon' },
          { name: 'Gold Member', used: '₹24.75k', limit: '₹2L', pct: 12, color: '#D97706', tip: '2% cashback' },
        ],
        alerts: [
          { type: 'info', text: 'Switch dining to Regalia — saves ~₹1,200/yr' },
          { type: 'positive', text: '20% utilization — excellent for credit score' },
        ],
      },
      'upcoming-expenses': {
        metrics: [
          { label: 'Total Due', value: '₹2.8L', color: '#EF4444' },
          { label: 'Funded', value: '₹1.62L', color: '#10B981' },
          { label: 'Gap', value: '₹26k', color: '#F59E0B' },
          { label: 'Timeline', value: '90 days', color: '#0EA5E9' },
        ],
        expenses: [
          { label: 'School Fee', when: 'Mar 5', amount: '₹42k', pct: 100, color: '#10B981', status: 'Funded' },
          { label: 'Insurance', when: 'Mar 20', amount: '₹28k', pct: 60, color: '#F59E0B', status: '₹11k short' },
          { label: 'Summer Trip', when: 'May', amount: '₹1.2L', pct: 100, color: '#0EA5E9', status: 'Budgeted' },
          { label: 'Car Service', when: 'Apr', amount: '₹15k', pct: 0, color: '#EF4444', status: 'Unplanned' },
        ],
        alerts: [
          { type: 'warning', text: 'Move ₹11k to salary a/c by Mar 15 for insurance' },
          { type: 'negative', text: 'Car service ₹15k completely unfunded' },
        ],
      },
      'gold-status': {
        metrics: [
          { label: 'Points', value: '1,850', color: '#D97706' },
          { label: 'Status', value: 'Gold', color: '#F59E0B' },
          { label: 'To Platinum', value: '150 pts', color: '#4F46E5' },
          { label: 'Progress', value: '92%', color: '#D97706' },
        ],
        progressBar: { value: 92, label: 'Gold → Platinum', color: '#D97706' },
        benefits: [
          { label: '2% Cashback', value: '~₹6k/yr', color: '#4F46E5' },
          { label: 'Lounge Access', value: '8 visits/yr', color: '#0EA5E9' },
          { label: '₹5k Voucher', value: 'On upgrade', color: '#10B981' },
          { label: 'Fee Waiver', value: '₹2,500', color: '#F59E0B' },
        ],
        alerts: [
          { type: 'positive', text: '92% there — complete 1 challenge to cross' },
          { type: 'info', text: 'Platinum value: ~₹13.5k/yr in perks' },
        ],
      },
      'challenges': {
        metrics: [
          { label: 'Active', value: '3', color: '#4F46E5' },
          { label: 'Points Pool', value: '700 pts', color: '#F59E0B' },
          { label: 'Closest', value: '2 days', color: '#10B981' },
          { label: 'Impact', value: 'Platinum', color: '#D97706' },
        ],
        challenges: [
          { label: 'No Spend Week', progress: 71, color: '#F59E0B', reward: '+500 pts', status: '5/7 days', tip: 'Avoid Swiggy for 2 more days' },
          { label: 'Credit Builder', progress: 40, color: '#8B5CF6', reward: 'Score+', status: 'Pay early', tip: 'Pay HDFC ₹12k by Mar 10' },
          { label: 'SIP Streak', progress: 50, color: '#4F46E5', reward: '+200 pts', status: '6/12 mo', tip: 'Keep auto-SIP running' },
        ],
        alerts: [
          { type: 'positive', text: 'No Spend Week — just 2 more days to earn 500 pts!' },
          { type: 'info', text: 'Complete all 3 → instant Platinum upgrade' },
        ],
      },
      'rewards-earned': {
        metrics: [
          { label: 'Earned', value: '₹8,240', color: '#10B981' },
          { label: 'Possible', value: '+₹4.2k', color: '#4F46E5' },
          { label: 'Best Card', value: 'Regalia', color: '#3B82F6' },
          { label: 'This Month', value: '₹1.1k', color: '#F59E0B' },
        ],
        rewards: [
          { label: 'Card Cashback', amount: '₹4,120', pct: 50, color: '#4F46E5' },
          { label: 'Offer Savings', amount: '₹2,300', pct: 28, color: '#10B981' },
          { label: 'Points Redeemed', amount: '₹1,200', pct: 15, color: '#F59E0B' },
          { label: 'Fee Waivers', amount: '₹620', pct: 7, color: '#0EA5E9' },
        ],
        alerts: [
          { type: 'info', text: 'Switch grocery to Regalia — saves ₹200/mo' },
          { type: 'positive', text: 'On track for ₹12.4k this year' },
        ],
      },
      'portfolio-rebalance': {
        metrics: [
          { label: 'Target Equity', value: '30%', color: '#10B981' },
          { label: 'Current Equity', value: '73%', color: '#EF4444' },
          { label: 'Action', value: 'Move ₹1.2L', color: '#F59E0B' },
          { label: 'Bucket', value: 'Medium', color: '#0EA5E9' },
        ],
        bars: [
          { label: 'Current Mix', pct: 73, color: '#EF4444', detail: 'Heavy Equity' },
          { label: 'Target Mix', pct: 30, color: '#10B981', detail: 'Balanced' },
        ],
        alerts: [
          { type: 'warning', text: 'High risk exposure on Medium Term goals. Protect your gains by moving ₹1.2L away from equity.' }
        ]
      },
      'rebalance': { // Alias for Money.jsx mapping
        metrics: [
          { label: 'Target Equity', value: '30%', color: '#10B981' },
          { label: 'Current Equity', value: '73%', color: '#EF4444' },
          { label: 'Action', value: 'Move ₹1.2L', color: '#F59E0B' },
        ],
        bars: [
          { label: 'Current Mix', pct: 73, color: '#EF4444', detail: 'Heavy Equity' },
          { label: 'Target Mix', pct: 30, color: '#10B981', detail: 'Balanced' },
        ],
        alerts: [
          { type: 'warning', text: 'High risk exposure on Medium Term goals. Protect your gains.' }
        ]
      },
      'insurance-gap': {
        metrics: [
          { label: 'Current Life Cover', value: '₹0', color: '#EF4444' },
          { label: 'Required Cover', value: '₹1 Cr', color: '#10B981' },
          { label: 'Est. Premium', value: '₹800/mo', color: '#0EA5E9' },
          { label: 'Dependents', value: '2', color: '#F59E0B' },
        ],
        bars: [
          { label: 'Protection Gap', pct: 100, color: '#EF4444', detail: '₹1 Cr Unfunded Exposure' },
          { label: 'Current Cover', pct: 5, color: '#F8FAFC', detail: '₹0' },
        ],
        alerts: [
          { type: 'negative', text: 'Zero life cover detected for a ₹75L portfolio owner with dependents.' },
          { type: 'info', text: 'A ₹1 Cr term plan provides total peace of mind for just ~₹800/month.' }
        ]
      },
      'tax-nps': {
        metrics: [
          { label: 'Refund Prop.', value: '₹15,600', color: '#10B981' },
          { label: 'Required Inv.', value: '₹50,000', color: '#4F46E5' },
          { label: 'Section', value: '80CCD(1B)', color: '#0EA5E9' },
          { label: 'Deadline', value: 'Mar 31', color: '#EF4444' },
        ],
        bars: [
          { label: 'Max 80CCD limit', pct: 100, color: '#10B981', detail: '₹50,000' },
          { label: 'Current NPS Inv.', pct: 0, color: '#E2E8F0', detail: '₹0' },
        ],
        alerts: [
          { type: 'positive', text: 'Investing ₹50,000 in NPS drops your tax liability instantly.' },
          { type: 'warning', text: 'Only 3 weeks remaining to claim this deduction for FY23-24.' }
        ]
      },
      'insurance-review': {
        metrics: [
          { label: 'Current Premium', value: '₹18,000', color: '#EF4444' },
          { label: 'New Premium', value: '₹14,000', color: '#10B981' },
          { label: 'Net Savings', value: '₹4,000/yr', color: '#059669' },
          { label: 'Coverage', value: 'Matched', color: '#4F46E5' },
        ],
        bars: [
          { label: 'HDFC Ergo (Current)', pct: 100, color: '#EF4444', detail: '₹18,000' },
          { label: 'ICICI Lombard (New)', pct: 77, color: '#10B981', detail: '₹14,000' },
        ],
        alerts: [
          { type: 'positive', text: 'Switching saves ₹4,000 annually with identical coverage bounds.' },
          { type: 'info', text: 'Takes ~5 mins. Zero paperwork required.' }
        ]
      },
      'idle-cash': {
        metrics: [
          { label: 'Idle Cash', value: '₹1.3L', color: '#EF4444' },
          { label: 'Savings Rate', value: '3.0%', color: '#F59E0B' },
          { label: 'Liquid Fund', value: '7.2%', color: '#10B981' },
          { label: 'Gain Gained', value: '+₹4.9k/yr', color: '#059669' },
        ],
        bars: [
          { label: 'Liquid Fund Ret.', pct: 100, color: '#10B981', detail: '7.2%' },
          { label: 'Savings A/C Ret.', pct: 41, color: '#F59E0B', detail: '3.0%' },
        ],
        alerts: [
          { type: 'warning', text: '₹1.3L is losing purchasing power against 6% inflation.' },
          { type: 'positive', text: 'Liquid funds offer identical liquidity but double the returns.' }
        ]
      },
      'zomato-spend': {
        metrics: [
          { label: 'Feb Spend', value: '₹8,420', color: '#EF4444' },
          { label: 'Trend', value: '+32%', color: '#F97316' },
          { label: 'Proposed Cap', value: '₹6k/mo', color: '#10B981' },
          { label: 'Annual Save', value: '₹24,000', color: '#4F46E5' },
        ],
        bars: [
          { label: 'February', pct: 100, color: '#EF4444', detail: '₹8,420' },
          { label: 'January', pct: 75, color: '#F59E0B', detail: '₹6,380' },
          { label: 'Target', pct: 71, color: '#10B981', detail: '₹6,000' },
        ],
        alerts: [
          { type: 'negative', text: 'Zomato/Swiggy expenses have grown for 3 straight months.' },
          { type: 'info', text: 'Capping at ₹1,500/week saves enough for an extra SIP.' }
        ]
      },
      'house-goal': {
        metrics: [
          { label: 'Target', value: '₹20L', color: '#4F46E5' },
          { label: 'Saved', value: '₹13.6L', color: '#10B981' },
          { label: 'Gap', value: '₹6.4L', color: '#EF4444' },
          { label: 'Timeline', value: 'Mar 2029', color: '#0EA5E9' },
        ],
        bars: [
          { label: 'Current Progress', pct: 68, color: '#10B981', detail: '68% Funded' },
          { label: 'Remaining Gap', pct: 32, color: '#E2E8F0', detail: '32% away' },
        ],
        alerts: [
          { type: 'positive', text: 'You are perfectly on track for the Mar 2029 deadline.' },
          { type: 'info', text: 'Continue the current ₹28k/mo SIP mapping to hit the target securely.' }
        ]
      },
      'platinum-push': {
        metrics: [
          { label: 'To Platinum', value: '150 pts', color: '#4F46E5' },
          { label: 'Current Level', value: 'Gold', color: '#D97706' },
          { label: 'Value Unlock', value: '₹13.5k/yr', color: '#10B981' },
          { label: 'Fastest Path', value: '2 days', color: '#0EA5E9' },
        ],
        bars: [
          { label: 'Progress to Platinum', pct: 92, color: '#4F46E5', detail: '1850 / 2000' },
        ],
        alerts: [
          { type: 'positive', text: 'Just 1 challenge completion away from a massive perk upgrade.' },
          { type: 'info', text: 'Finish the "No Spend Week" challenge to instantly earn 500 pts.' }
        ]
      },
      'credit-score': {
        metrics: [
          { label: 'Utilization', value: '45%', color: '#EF4444' },
          { label: 'Safe Limit', value: '<30%', color: '#10B981' },
          { label: 'Equifax Score', value: '740', color: '#F59E0B' },
          { label: 'Impact', value: 'Score Dip -15', color: '#EF4444' },
        ],
        bars: [
          { label: 'Spiked Utilization', pct: 45, color: '#EF4444', detail: 'Above 30% safe zone' },
        ],
        alerts: [
          { type: 'negative', text: 'Credit utilization breached the 30% threshold this month.' },
          { type: 'warning', text: 'Pay down ₹12,000 immediately to recover score points next cycle.' }
        ]
      },
      'small-cap-trim': {
        metrics: [
          { label: 'Fund Return', value: '+64%', color: '#10B981' },
          { label: 'Current Val', value: '₹12.4L', color: '#4F46E5' },
          { label: 'Allocation', value: '28%', color: '#EF4444' },
          { label: 'Action', value: 'Trim ₹2L', color: '#F59E0B' },
        ],
        bars: [
          { label: 'Small Cap All.', pct: 28, color: '#EF4444', detail: 'Concentration Risk' },
          { label: 'Target All.', pct: 15, color: '#10B981', detail: 'Safe Zone' },
        ],
        alerts: [
          { type: 'warning', text: 'Small Cap exposure has grown to 28% of equity due to massive rally.' },
          { type: 'positive', text: 'Booking ₹2L profit now locks in gains tax-efficiently.' }
        ]
      },
      'expenses-funding': {
        metrics: [
          { label: 'Total Needed', value: '₹1.25L', color: '#EF4444' },
          { label: 'Available', value: '₹95k', color: '#10B981' },
          { label: 'Shortfall', value: '₹30k', color: '#F59E0B' },
          { label: 'Timeline', value: 'Jun / Jul', color: '#0EA5E9' },
        ],
        bars: [
          { label: 'Funded', pct: 76, color: '#10B981', detail: '₹95,000' },
          { label: 'Shortfall', pct: 24, color: '#EF4444', detail: '₹30,000' },
        ],
        alerts: [
          { type: 'warning', text: 'Upcoming Vacation (₹80K) + Insurance (₹45K) have a ₹30K gap.' },
          { type: 'info', text: 'We can pause 1 discretionary SIP for 2 months to bridge this without debt.' }
        ]
      },
      'gold-correction': {
        metrics: [
          { label: 'SGB Price', value: '₹5,788', color: '#10B981' },
          { label: 'Correction', value: '-4.0%', color: '#EF4444' },
          { label: 'Curr. Exp.', value: '11%', color: '#F59E0B' },
          { label: 'Target Exp.', value: '15%', color: '#4F46E5' },
        ],
        bars: [
          { label: 'Target Allocation', pct: 15, color: '#10B981', detail: '15%' },
          { label: 'Current Allocation', pct: 11, color: '#F59E0B', detail: '11% (₹0.51L)' },
        ],
        alerts: [
          { type: 'positive', text: 'Gold is trading at a 4% discount from peak, offering a buying window.' },
          { type: 'info', text: 'Adding ₹20k SGB now brings exposure closer to the 15% target.' }
        ]
      },
      'portfolio': {
        metrics: [
          { label: 'Total Value', value: '₹1.25 Cr', color: '#10B981' },
          { label: 'XIRR', value: '18.4%', color: '#4F46E5' },
          { label: 'Risk Level', value: 'High', color: '#EF4444' },
          { label: 'Status', value: 'Needs Rebalance', color: '#F59E0B' },
        ],
        segments: [
          { value: 65, color: '#4F46E5' }, // Equity
          { value: 20, color: '#0EA5E9' }, // Debt
          { value: 10, color: '#F59E0B' }, // Gold
          { value: 5, color: '#10B981' },  // Cash
        ],
        alerts: [
          { type: 'warning', text: 'Equity allocation is 65%, exceeding your 50% target. High risk detected.' },
          { type: 'positive', text: 'Portfolio XIRR is beating inflation by 11.4%.' }
        ]
      },
      'tax': {
        metrics: [
          { label: 'Total Tax', value: '₹4.2L', color: '#EF4444' },
          { label: 'Saved', value: '₹1.1L', color: '#10B981' },
          { label: 'Pending Optim.', value: '₹33k', color: '#0EA5E9' },
          { label: 'Deadline', value: 'Mar 31', color: '#EF4444' },
        ],
        bars: [
          { label: '80C Filled', pct: 100, color: '#10B981', detail: '₹1.5L / ₹1.5L' },
          { label: '80CCD(1B)', pct: 0, color: '#E2E8F0', detail: '₹0 / ₹50k' },
        ],
        alerts: [
          { type: 'info', text: 'You still have ₹50k headroom in NPS and ₹25k in Health Insurance.' },
          { type: 'warning', text: 'Act before March 31st to claim the remaining ₹33k in refunds.' }
        ]
      },
      'spend': {
        metrics: [
          { label: 'This Month', value: '₹27.4k', color: '#F59E0B' },
          { label: 'Budget', value: '₹45k', color: '#10B981' },
          { label: 'Trend', value: '-12%', color: '#0EA5E9' },
          { label: 'Flag', value: 'Dining Spk', color: '#EF4444' },
        ],
        bars: [
          { label: 'Travel', pct: 80, color: '#F97316', detail: '₹9.6k' },
          { label: 'Dining', pct: 95, color: '#EF4444', detail: '₹8.4k' },
        ],
        alerts: [
          { type: 'negative', text: 'Food delivery expenses are 32% higher than your 3-month average.' },
          { type: 'positive', text: 'Overall spending is well under the ₹45k budget for February.' }
        ]
      },
      'goals': {
        metrics: [
          { label: 'Active Goals', value: '4', color: '#4F46E5' },
          { label: 'On Track', value: '2', color: '#10B981' },
          { label: 'At Risk', value: '1', color: '#EF4444' },
          { label: 'Total SIP', value: '₹55k', color: '#0EA5E9' },
        ],
        bars: [
          { label: 'House Downpayment', pct: 68, color: '#10B981', detail: 'On track' },
          { label: 'Child Education', pct: 22, color: '#F59E0B', detail: 'Lagging' },
        ],
        alerts: [
          { type: 'warning', text: 'Child Education SIP needs an extra ₹5k/mo to catch up to inflation.' },
          { type: 'info', text: 'Emergency fund is 100% complete and fully deployed in Liquid Funds.' }
        ]
      },
    }

    // Default Fallback for Action Items and Insights
    const actionFallback = {
      metrics: [
        { label: 'Status', value: 'Action Required', color: '#F59E0B' },
        { label: 'Impact', value: 'High', color: '#10B981' },
      ],
      alerts: [
        { type: 'info', text: 'This action is based on your recent financial data.' }
      ]
    }

    if (!v[cardId]) {
      // Map known actions to some basic visual structure so the UI isn't blank
      if (cardId === 'insurance-review') {
        return {
          metrics: [
            { label: 'Current Premium', value: '₹18,000', color: '#EF4444' },
            { label: 'New Premium', value: '₹14,000', color: '#10B981' },
            { label: 'Net Savings', value: '₹4,000/yr', color: '#059669' },
            { label: 'Coverage', value: 'Matched', color: '#4F46E5' },
          ],
          bars: [
            { label: 'HDFC Ergo (Current)', pct: 100, color: '#EF4444', detail: '₹18,000' },
            { label: 'ICICI Lombard (New)', pct: 77, color: '#10B981', detail: '₹14,000' },
          ],
          alerts: [
            { type: 'positive', text: 'Switching saves ₹4,000 annually with identical coverage bounds.' },
            { type: 'info', text: 'Takes ~5 mins. Zero paperwork required.' },
          ]
        }
      }
      if (cardId === 'rebalance') {
        return {
          metrics: [
            { label: 'Target Equity', value: '30%', color: '#10B981' },
            { label: 'Current Equity', value: '73%', color: '#EF4444' },
            { label: 'Action', value: 'Move ₹1.2L', color: '#F59E0B' },
          ],
          bars: [
            { label: 'Current Mix', pct: 73, color: '#EF4444', detail: 'Heavy Equity' },
            { label: 'Target Mix', pct: 30, color: '#10B981', detail: 'Balanced' },
          ],
          alerts: [
            { type: 'warning', text: 'High risk exposure on Medium Term goals. Protect your gains.' }
          ]
        }
      }
      return actionFallback
    }

    return v[cardId]
  }

  /* ─── Intent Paths: Why did the customer tap this card? ─── */
  const getIntentPaths = (cardId) => {
    const paths = {
      'net-worth': [
        { label: 'Am I growing fast enough?', sublabel: 'Growth vs inflation & peers', query: 'Am I building wealth fast enough? Compare my 18.4% XIRR against inflation, Nifty, and peers.' },
        { label: 'Where should I invest next?', sublabel: 'Best allocation for next ₹1L', query: 'Given 65% equity, 7% gold, 17% debt — where should I deploy my next ₹1L for best risk-adjusted returns?' },
        { label: 'How safe is my portfolio?', sublabel: 'Crash stress-test', query: 'Stress test my ₹1.25Cr portfolio. What happens in a 20% market crash?' },
      ],
      'portfolio-mix': [
        { label: 'Is my allocation optimal?', sublabel: 'Risk vs returns balance', query: 'Is my 4-bucket allocation optimal? Liquid 8%, Short 12%, Medium 20%, Long 60% — should I rebalance?' },
        { label: 'Short-term bucket too low?', sublabel: 'Should I add ₹3L', query: 'My short-term bucket is ₹3L below target. Should I move money from long-term, or deploy fresh capital?' },
        { label: 'What if I need money in 3 years?', sublabel: 'Liquidity planning', query: 'If I need ₹10L in 3 years for a house, which buckets should I pull from?' },
      ],
      'top-gainers': [
        { label: 'Should I book profits?', sublabel: 'Quant +64% — too high?', query: 'Quant Small Cap is +64%. Should I book partial profits? What are the tax implications?' },
        { label: 'What about the losers?', sublabel: 'Axis -3% — exit or hold?', query: 'Axis Bluechip is -3% for 12 months. Should I exit, switch to another fund, or keep holding?' },
        { label: 'Am I too concentrated?', sublabel: 'Small Cap exposure check', query: 'My small cap is ₹12.4L. Am I overexposed to high-risk funds? What should my ideal allocation be?' },
      ],
      'life-goals': [
        { label: 'Will I reach my house goal?', sublabel: '₹20L by Mar 2029', query: 'I need ₹20L for house down-payment by Mar 2029, saved ₹13.6L so far. Am I on track at current SIP rate?' },
        { label: 'Is retirement realistic?', sublabel: '₹3Cr with ₹45L saved', query: 'My retirement goal is ₹3Cr by 2050, I have ₹45L. Is my ₹25k SIP enough, or do I need to increase?' },
        { label: 'Should I adjust my SIPs?', sublabel: 'Optimize across 4 goals', query: 'I\'m running ₹55k in SIPs across 4 goals. Help me optimize the split — should I prioritize one over another?' },
      ],
      'feb-outflow': [
        { label: 'Where am I overspending?', sublabel: 'Category-wise analysis', query: 'My February spending is ₹27.4k with Travel at ₹9.6k. Where exactly am I overspending compared to my budget?' },
        { label: 'Can I stay within budget?', sublabel: '₹17.6k for 26 days', query: 'I have ₹17.6k left for 26 days (₹677/day). Give me a realistic daily plan to stay within budget.' },
        { label: 'How does this compare?', sublabel: 'vs last 3 months', query: 'Compare my February spending to the last 3 months — am I trending better or worse?' },
      ],
      'credit-cards': [
        { label: 'Which card for what?', sublabel: 'Optimize rewards by category', query: 'I have 3 credit cards. Tell me which card to use for dining, shopping, travel, and online — maximize rewards.' },
        { label: 'Is my utilization healthy?', sublabel: 'Impact on credit score', query: 'My credit card utilization is 20% overall. Is this optimal for my credit score? Should I adjust?' },
        { label: 'Any hidden fees I\'m paying?', sublabel: 'Annual fee & charge audit', query: 'Audit all charges across my 3 credit cards — annual fees, late charges, foreign exchange fees. Am I overpaying?' },
      ],
      'upcoming-expenses': [
        { label: 'How to fund the gap?', sublabel: '₹26k needs to come from somewhere', query: 'I have ₹26k unfunded across upcoming expenses. Should I use savings, redeem investments, or adjust budget?' },
        { label: 'Set up auto-funding', sublabel: 'Never be caught short again', query: 'Help me set up automatic funding for recurring expenses — school fees, insurance, etc. What accounts should I use?' },
        { label: 'What if trip costs more?', sublabel: 'Summer trip buffer', query: 'My summer trip is budgeted at ₹1.2L but hotel is pending ₹45k. What if total goes to ₹1.5L — where does the extra come from?' },
      ],
      'gold-status': [
        { label: 'How to reach Platinum fastest?', sublabel: '150 pts away', query: 'I need 150 more points for Platinum. What\'s the fastest way — spend more, complete challenges, or referrals?' },
        { label: 'Is Platinum worth it?', sublabel: '₹13.5k/yr in perks', query: 'Is Platinum status actually worth it for my spending pattern? Break down the ₹13.5k value claim.' },
        { label: 'How do I keep it?', sublabel: 'Retention requirements', query: 'Once I reach Platinum, what do I need to do to keep it next year? What are the retention criteria?' },
      ],
      'challenges': [
        { label: 'Help me finish No Spend Week', sublabel: '2 days left — stay strong', query: 'I\'m on day 5 of No Spend Week. Give me a survival plan for the last 2 days — meal ideas, entertainment, transport.' },
        { label: 'When should I pay my card?', sublabel: 'Credit Builder challenge', query: 'For the Credit Builder challenge, I need to pay 10 days early. When exactly should I pay my HDFC card and how much?' },
        { label: 'Are SIPs auto-running?', sublabel: 'Check streak status', query: 'Is my SIP streak still intact? Check if March SIP is scheduled and no pauses are pending.' },
      ],
      'rewards-earned': [
        { label: 'How to earn ₹4.2k more?', sublabel: 'Unlock remaining potential', query: 'I have ₹4.2k in unclaimed reward potential. Break it down — what exactly do I need to do to earn each part?' },
        { label: 'Best card per category', sublabel: 'Maximize cashback routing', query: 'Show me which credit card gives the best return for each spending category — dining, shopping, travel, groceries.' },
        { label: 'Should I redeem points now?', sublabel: 'Hold or spend', query: 'I have accumulated reward points. Is it better to redeem now or save for a bigger reward? What are my options?' },
      ],
      'insurance-review': [
        { label: 'Walk me through the switch', sublabel: 'Step-by-step', query: "How do I switch from HDFC Ergo to ICICI Lombard without losing my No Claim Bonus?" },
        { label: 'Is ICICI Lombard good?', sublabel: 'Claim settlement ratio', query: 'What is the claim settlement ratio and reviews for ICICI Lombard car insurance compared to HDFC Ergo?' },
      ],
      'rebalance': [
        { label: 'Why am I moving to Debt?', sublabel: 'Risk analysis', query: "Why is 73% equity risky for my medium term bucket? Why move ₹1.2L to debt now?" },
        { label: 'Which Debt fund to choose?', sublabel: 'Safe parking', query: "If I move ₹1.2L from equity, which debt fund or instrument should I move it into for safety and decent returns?" },
      ],
      'portfolio-rebalance': [
        { label: 'Why am I moving to Debt?', sublabel: 'Risk analysis', query: "Why is 73% equity risky for my medium term bucket? Why move ₹1.2L to debt now?" },
        { label: 'Which Debt fund to choose?', sublabel: 'Safe parking', query: "If I move ₹1.2L from equity, which debt fund or instrument should I move it into for safety and decent returns?" },
      ],
      'insurance-gap': [
        { label: 'How much cover do I need?', sublabel: 'Calculation', query: "How did you arrive at the ₹1 Cr cover recommendation? What factors are considered?" },
        { label: 'Suggest term plans', sublabel: 'Best options', query: "Suggest the top 3 term insurance plans available for a ₹1 Cr cover with a premium around ₹800/mo." },
      ],
      'tax-nps': [
        { label: 'How does 80CCD(1B) work?', sublabel: 'Tax rules explained', query: "Explain Section 80CCD(1B) and how investing ₹50K gives me a ₹15.6K refund." },
        { label: 'How to open an NPS account?', sublabel: 'Step-by-step setup', query: "What is the fastest way to open an NPS Tier 1 account online before the deadline?" },
      ],
      'idle-cash': [
        { label: 'Liquid Fund vs FD', sublabel: 'Which is better?', query: "Why are you suggesting a Liquid Fund giving 7.2% instead of just booking a 1-year Fixed Deposit?" },
        { label: 'How fast can I withdraw?', sublabel: 'Liquidity check', query: "If I have an emergency and need this ₹1.3L cash, how soon will the liquid fund credit it back to my bank account?" },
      ],
      'zomato-spend': [
        { label: 'Where is the money going?', sublabel: 'Detailed breakdown', query: "Show me a detailed breakdown of my ₹8,420 food delivery spend. How much went to delivery fees vs food?" },
        { label: 'Create a budget rule', sublabel: 'Action plan', query: "Set up a strict ₹1,500/week budget rule for food delivery and notify me when I reach 80%." },
      ],
      'house-goal': [
        { label: 'What if property prices rise?', sublabel: 'Inflation check', query: "Property prices in Pune are rising. If the house cost goes up from ₹20L down-payment to ₹25L, how do I adjust my SIPs?" },
        { label: 'Can I reach it faster?', sublabel: 'Accelerate goal', query: "I want to buy the house in Dec 2027 instead of Mar 2029. How much extra SIP do I need to start now?" },
      ],
      'platinum-push': [
        { label: 'What is "No Spend Week"?', sublabel: 'Challenge details', query: "Explain the 'No Spend Week' challenge. What counts as spending and what doesn't?" },
        { label: 'Are Platinum perks worth it?', sublabel: 'Deep dive', query: "Break down the exact ₹13.5k/yr value of Platinum status based on my personal spending habits." },
      ],
      'credit-score': [
        { label: 'How long to recover my score?', sublabel: 'Timeline impact', query: "If I pay down the ₹12,000 today, when will my Equifax score update and recover the lost 15 points?" },
        { label: 'Should I ask for a limit increase?', sublabel: 'Permanent fix', query: "Instead of paying early, should I just request HDFC to increase my credit limit from ₹1.2L to ₹2L to lower utilization?" },
      ],
      'small-cap-trim': [
        { label: 'Are there exit loads or taxes?', sublabel: 'Cost of selling', query: "If I book ₹2L profit from Quant Small Cap now, what are the exact exit loads and long-term capital gains tax implications?" },
        { label: 'Where do I reinvest the ₹2L?', sublabel: 'Next steps', query: "After I withdraw the ₹2L profit from Small Cap, where exactly should I park or reinvest it?" },
      ],
      'expenses-funding': [
        { label: 'Which SIPs should I pause?', sublabel: 'Optimization', query: "Which specific SIPs should I pause for 2 months to find the ₹30K gap, without ruining my long-term goals?" },
        { label: 'Should I use idle cash instead?', sublabel: 'Alternative', query: "I have ₹1.3L idle cash in my savings account. Should I use that to fund the ₹30K gap instead of pausing my SIPs?" },
      ],
      'gold-correction': [
        { label: 'SGB vs physical gold', sublabel: 'Comparison', query: "Why are you suggesting buying SGB instead of digital gold or physical gold coins on this dip?" },
        { label: 'When is the next SGB issue?', sublabel: 'Timeline', query: "When is the government launching the next SGB tranche, or should I buy from the secondary market now?" },
      ],
      'portfolio': [
        { label: 'Run full health check', sublabel: 'Risk analysis', query: "Give me a quick health check of my investment portfolio — XIRR, allocation balance, and any risk flags." },
        { label: 'How to rebalance?', sublabel: 'Action steps', query: "My equity seems high. How exactly do I rebalance back to my 50% target?" },
      ],
      'tax': [
        { label: 'Find hidden deductions', sublabel: 'Get up to ₹33k', query: "Help me find any unclaimed tax deductions I can still use this financial year — 80C, 80CCD, 80D etc." },
        { label: 'NPS vs ELSS', sublabel: 'Comparison', query: "For my pending tax optimization, should I invest the remaining amount in NPS or an ELSS Mutual Fund?" },
      ],
      'spend': [
        { label: 'Audit my spending', sublabel: 'Where did it go?', query: "Do a full audit of my monthly spending — categorize it, flag overspends, and suggest savings." },
        { label: 'Set a dining budget', sublabel: 'Control Spikes', query: "My dining and Swiggy spends are too high. Help me set up a realistic weekly budget." },
      ],
      'goals': [
        { label: 'Check my progress', sublabel: 'Goal tracking', query: "Am I on track for my financial goals? Check my ₹1Cr target, emergency fund, and school fee planning." },
        { label: 'Fix my lagging goals', sublabel: 'Intervention', query: "My child education goal is at risk. How much extra SIP do I need to start today to fix it?" },
      ]
    }

    if (!paths[cardId]) {
      // Generic fallback intents for actions
      return [
        { label: 'Tell me more', sublabel: 'Detailed breakdown', query: "Can you give me a detailed breakdown of this action item?" },
        { label: 'Help me execute this', sublabel: 'Step by step guide', query: "What are the exact steps I need to take to complete this recommendation?" },
        { label: 'Show financial impact', sublabel: 'Numbers \& Timelines', query: "What is the quantified financial impact of doing this? Give me numbers." },
      ]
    }

    return paths[cardId]
  }

  const handleUserMessage = (text, hideUserBubble = false) => {
    if (!text.trim()) return
    setHasStartedChat(true)
    
    const userMsg = { role: 'user', text, isHidden: hideUserBubble }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      // Check direct flows first
      const directFlow = chatFlows[text]
      if (directFlow) {
        setMessages(prev => [...prev, { 
          role: 'ai', 
          text: directFlow.response, 
          suggestions: directFlow.suggestions, 
          flowKey: text,
          cardData: directFlow.cardData,
          visuals: directFlow.visuals,
          commitments: directFlow.commitments
        }])
        setIsTyping(false)
        return
      }

      // Check if it's a follow-up suggestion from a previous AI message
      const lastAiMsg = [...messages, userMsg].filter(m => m.role === 'ai').pop()
      if (lastAiMsg?.flowKey) {
        const parentFlow = chatFlows[lastAiMsg.flowKey]
        if (parentFlow?.followUps?.[text]) {
          const followUp = parentFlow.followUps[text]
          setMessages(prev => [...prev, { 
            role: 'ai', 
            text: followUp.response, 
            suggestions: followUp.suggestions,
            flowKey: lastAiMsg.flowKey,
            cardData: followUp.cardData,
            visuals: followUp.visuals,
            commitments: followUp.commitments
          }])
          setIsTyping(false)
          return
        }
      }

      // Search all flows for matching follow-ups (handles multi-level)
      for (const [key, flow] of Object.entries(chatFlows)) {
        if (flow.followUps?.[text]) {
          const followUp = flow.followUps[text]
          setMessages(prev => [...prev, { 
            role: 'ai', 
            text: followUp.response, 
            suggestions: followUp.suggestions,
            flowKey: key,
            cardData: followUp.cardData,
            visuals: followUp.visuals,
            commitments: followUp.commitments
          }])
          setIsTyping(false)
          return
        }
        // Check nested follow-ups (level 3)
        if (flow.followUps) {
          for (const [fKey, fFlow] of Object.entries(flow.followUps)) {
            if (fFlow.followUps?.[text]) {
              const deepFollowUp = fFlow.followUps[text]
              setMessages(prev => [...prev, { 
                role: 'ai', 
                text: deepFollowUp.response, 
                suggestions: deepFollowUp.suggestions,
                cardData: deepFollowUp.cardData,
                visuals: deepFollowUp.visuals,
                commitments: deepFollowUp.commitments
              }])
              setIsTyping(false)
              return
            }
          }
        }
      }

      // Fallback
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: fallbackResponse.response, 
        suggestions: fallbackResponse.suggestions 
      }])
      setIsTyping(false)
    }, 1000)
  }

  const handleSend = () => {
    if (!input.trim()) return
    handleUserMessage(input)
  }

  const handleSuggestionClick = (suggestion) => {
    handleUserMessage(suggestion)
  }

  const handleTopicClick = (topic) => {
    setActiveCard(topic)
  }

  const pendingItems = allItems.filter(i => activeCard && i.id !== activeCard.id)

  return (
    <Page paddingTop={100} bg="var(--bg-2)">
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 140px)' }}>
        
        {/* ─── Header ─── */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24, flexShrink: 0, paddingLeft: 4 }}>
          {(showDetailScreen || hasStartedChat) && (
            <motion.button 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={() => {
                if (showDetailScreen && detailLevel > 1) {
                  setDetailLevel(1)
                  setActiveInsight(null)
                } else if (showDetailScreen) {
                  navigate(-1)
                } else if (activeCard && !activeItem) {
                  setActiveCard(null)
                  setMessages([])
                  setHasStartedChat(false)
                } else {
                  navigate(-1)
                }
              }}
              style={{ 
                background: 'white', border: '1px solid #F1F5F9', borderRadius: 16, 
                width: 44, height: 44, cursor: 'pointer', marginRight: 16, 
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748B',
                flexShrink: 0,
                boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
              }}
            >
              <ChevronLeft size={24} />
            </motion.button>
          )}
          <div style={{ flex: 1 }}>
            {!hasStartedChat && !showDetailScreen && (
              <h1 style={{ fontSize: 38, fontWeight: 900, letterSpacing: -1.5, color: '#0F172A', lineHeight: 1.05, fontFamily: type.display }}>
                Command<span style={{ color: '#7C3AED' }}>.</span>
              </h1>
            )}
            {showDetailScreen && activeCard && (
              <>
                <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0F172A', margin: 0, letterSpacing: -0.5, fontFamily: type.display }}>
                  {detailLevel > 1 ? 'Insight Detail' : 'Advisor'}
                </h1>
                <span style={{ fontSize: 13, color: '#64748B', fontWeight: 500 }}>
                  {activeCard.title}
                </span>
              </>
            )}
            {hasStartedChat && !showDetailScreen && (
              <>
                <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0F172A', margin: 0, letterSpacing: -0.5, fontFamily: type.display }}>
                  Advisor
                </h1>
                <span style={{ fontSize: 13, color: '#64748B', fontWeight: 500 }}>
                  {activeCard ? <>Helping with <span style={{ fontWeight: 700, color: '#4F46E5' }}>{activeCard.title}</span></> : 'Analyzing your finances'}
                </span>
              </>
            )}
          </div>
        </div>

        {/* ─── MAIN CONTENT ─── */}
        <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 100 }} className="hide-scroll">
          
          {showDetailScreen && activeCard ? (
            /* ─── RICH DETAIL / CONTEXT SCREEN ─── */
            <motion.div
              key={`detail-${detailLevel}`}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              style={{ paddingTop: 8 }}
            >
              {detailLevel === 1 ? (() => {
                const visual = getCardVisual(activeCard.id)
                const intents = getIntentPaths(activeCard.id)
                return (
                  <>
                    {/* ── Compact Hero: Icon + Title + Benefit ── */}
                    <div style={{
                      display: 'flex', gap: 16, alignItems: 'flex-start', marginBottom: 20,
                      background: `linear-gradient(140deg, ${activeCard.color}12 0%, ${activeCard.color}04 100%)`,
                      border: `1.5px solid ${activeCard.color}25`,
                      borderRadius: 22, padding: '18px 20px'
                    }}>
                      <div style={{
                        width: 52, height: 52, borderRadius: 16,
                        background: `${activeCard.color}18`, border: `1.5px solid ${activeCard.color}35`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                      }}>
                        {activeCard.icon && <activeCard.icon size={26} color={activeCard.color} strokeWidth={2} />}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h2 style={{ fontSize: 20, fontWeight: 900, color: '#0F172A', letterSpacing: -0.5, marginBottom: 4, lineHeight: 1.2, fontFamily: type.display }}>
                          {activeCard.title}
                        </h2>
                        <p style={{ fontSize: 13, color: '#64748B', fontWeight: 500, lineHeight: 1.4, marginBottom: activeCard.benefit ? 8 : 0,
                          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {activeCard.subtitle}
                        </p>
                        {activeCard.benefit && (
                          <div style={{
                            display: 'inline-flex', background: activeCard.color, color: 'white',
                            borderRadius: 100, padding: '4px 12px', fontSize: 11, fontWeight: 800, letterSpacing: 0.3
                          }}>
                            {activeCard.benefit}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* ── Metrics Grid (4 KPIs) ── */}
                    {visual?.metrics && (
                      <div style={{
                        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20,
                      }}>
                        {visual.metrics.map((m, i) => (
                          <div key={i} style={{
                            background: '#fff', borderRadius: 16, padding: '14px 16px',
                            border: '1px solid rgba(0,0,0,0.05)',
                          }}>
                            <div style={{ fontSize: 10, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 }}>
                              {m.label}
                            </div>
                            <div style={{ fontSize: 22, fontWeight: 900, color: m.color, letterSpacing: -0.8, lineHeight: 1 }}>
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* ── Card-Specific Visual Data ── */}
                    <div style={{
                      background: '#fff', borderRadius: 22, padding: '18px 18px 14px',
                      border: '1px solid rgba(0,0,0,0.05)', marginBottom: 20
                    }}>
                      <div style={{ fontSize: 11, fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 14 }}>
                        {activeCard.id === 'top-gainers' ? 'Fund Verdicts' :
                         activeCard.id === 'life-goals' ? 'Goal Progress' :
                         activeCard.id === 'feb-outflow' ? 'Category Breakdown' :
                         activeCard.id === 'credit-cards' ? 'Card Utilization' :
                         activeCard.id === 'upcoming-expenses' ? 'Expense Timeline' :
                         activeCard.id === 'gold-status' ? 'Platinum Benefits' :
                         activeCard.id === 'challenges' ? 'Active Quests' :
                         activeCard.id === 'rewards-earned' ? 'Reward Sources' :
                         'Breakdown'}
                      </div>

                      {/* Segment bar for portfolio-mix */}
                      {visual?.segments && (
                        <div style={{ marginBottom: 16 }}>
                          <SegmentBar height={12} segments={visual.segments} />
                        </div>
                      )}

                      {/* Gauge for feb-outflow */}
                      {visual?.gauge && (
                        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
                          <GaugeArc value={visual.gauge.value} max={100} size={120} stroke={10} color={activeCard.color} track="rgba(0,0,0,0.06)">
                            <span style={{ fontSize: 16, fontWeight: 900, color: activeCard.color }}>{visual.gauge.label}</span>
                          </GaugeArc>
                        </div>
                      )}

                      {/* Progress bar for gold-status */}
                      {visual?.progressBar && (
                        <div style={{ marginBottom: 16 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                            <span style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>{visual.progressBar.label}</span>
                            <span style={{ fontSize: 13, fontWeight: 800, color: visual.progressBar.color }}>{visual.progressBar.value}%</span>
                          </div>
                          <Bar value={visual.progressBar.value} max={100} color={visual.progressBar.color} h={10} />
                        </div>
                      )}

                      {/* Sparkline for net-worth */}
                      {visual?.sparkline && (
                        <div style={{ marginBottom: 12 }}>
                          <Sparkline data={visual.sparkline} width={260} height={48} color={activeCard.color} strokeW={2.5} />
                          <div style={{ fontSize: 10, color: '#94A3B8', fontWeight: 600, marginTop: 4, textAlign: 'center' }}>12-month growth trend</div>
                        </div>
                      )}

                      {/* Generic bars (net-worth, portfolio-mix) */}
                      {visual?.bars && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          {visual.bars.map((b, i) => (
                            <div key={i}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                  <div style={{ width: 8, height: 8, borderRadius: 4, background: b.color, flexShrink: 0 }} />
                                  <span style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>{b.label}</span>
                                </div>
                                <span style={{ fontSize: 11, fontWeight: 700, color: '#64748B' }}>{b.detail}</span>
                              </div>
                              <Bar value={b.pct} max={100} color={b.color} h={5} delay={i * 0.08} />
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Fund list (top-gainers) */}
                      {visual?.funds && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          {visual.funds.map((f, i) => (
                            <div key={i} style={{
                              display: 'flex', alignItems: 'center', gap: 10,
                              padding: '10px 12px', background: '#F8FAFC', borderRadius: 14
                            }}>
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontSize: 13, fontWeight: 800, color: '#0F172A' }}>{f.name}</div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                                  <span style={{ fontSize: 16, fontWeight: 900, color: f.ret.startsWith('-') ? '#DC2626' : '#059669' }}>{f.ret}</span>
                                  <span style={{ fontSize: 11, color: '#64748B', fontWeight: 600 }}>{f.val}</span>
                                </div>
                              </div>
                              <div style={{ background: f.tagBg, padding: '5px 10px', borderRadius: 10, fontSize: 11, fontWeight: 800, color: f.tagColor, whiteSpace: 'nowrap', flexShrink: 0 }}>{f.tag}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Goal progress (life-goals) */}
                      {visual?.goals && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          {visual.goals.map((g, i) => (
                            <div key={i} style={{ padding: '10px 12px', background: '#F8FAFC', borderRadius: 14 }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                  <div style={{ width: 8, height: 8, borderRadius: 4, background: g.color }} />
                                  <span style={{ fontSize: 14, fontWeight: 800 }}>{g.label}</span>
                                </div>
                                <span style={{ fontSize: 13, fontWeight: 800, color: g.color }}>{g.saved}<span style={{ color: '#64748B', fontWeight: 500, fontSize: 11 }}> / {g.target}</span></span>
                              </div>
                              <Bar value={g.pct} max={100} color={g.color} h={5} delay={i * 0.1} />
                              <div style={{ fontSize: 11, fontWeight: 700, color: g.pct >= 100 ? '#10B981' : '#64748B', marginTop: 4, textAlign: 'right' }}>{g.status}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Spend categories (feb-outflow) */}
                      {visual?.categories && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          {visual.categories.map((c, i) => (
                            <div key={i}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                                <span style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>{c.label}</span>
                                <span style={{ fontSize: 13, fontWeight: 800, color: c.color }}>₹{c.val}k</span>
                              </div>
                              <Bar value={c.val} max={c.max} color={c.color} h={6} delay={i * 0.1} />
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Credit cards (credit-cards) */}
                      {visual?.cards && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          {visual.cards.map((c, i) => (
                            <div key={i} style={{ padding: '10px 12px', background: '#F8FAFC', borderRadius: 14 }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                  <div style={{ width: 8, height: 8, borderRadius: 4, background: c.color }} />
                                  <span style={{ fontSize: 14, fontWeight: 800 }}>{c.name}</span>
                                </div>
                                <span style={{ fontSize: 12, fontWeight: 800, color: c.pct > 30 ? '#F59E0B' : '#10B981' }}>{c.pct}%</span>
                              </div>
                              <Bar value={c.pct} max={100} color={c.color} h={6} delay={i * 0.15} />
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}>
                                <span style={{ fontSize: 11, color: '#64748B', fontWeight: 600 }}>{c.used} / {c.limit}</span>
                                <span style={{ fontSize: 11, fontWeight: 700, color: c.color }}>{c.tip}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Upcoming expenses */}
                      {visual?.expenses && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          {visual.expenses.map((e, i) => (
                            <div key={i} style={{ padding: '10px 12px', background: '#F8FAFC', borderRadius: 14 }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                  <div style={{ width: 8, height: 8, borderRadius: 4, background: e.color }} />
                                  <span style={{ fontSize: 14, fontWeight: 800 }}>{e.label}</span>
                                  <span style={{ fontSize: 11, color: '#64748B', fontWeight: 600 }}>{e.when}</span>
                                </div>
                                <span style={{ fontSize: 14, fontWeight: 800, color: e.color }}>{e.amount}</span>
                              </div>
                              <Bar value={Math.max(e.pct, 3)} max={100} color={e.color} h={5} delay={i * 0.1} />
                              <div style={{ fontSize: 11, fontWeight: 700, color: e.pct >= 100 ? '#10B981' : e.pct > 0 ? '#F59E0B' : '#EF4444', marginTop: 4, textAlign: 'right' }}>{e.status}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Platinum benefits (gold-status) */}
                      {visual?.benefits && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          {visual.benefits.map((b, i) => (
                            <div key={i} style={{
                              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                              padding: '10px 12px', background: '#F8FAFC', borderRadius: 14
                            }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <div style={{ width: 8, height: 8, borderRadius: 4, background: b.color }} />
                                <span style={{ fontSize: 13, fontWeight: 800, color: '#0F172A' }}>{b.label}</span>
                              </div>
                              <span style={{ fontSize: 12, fontWeight: 700, color: b.color }}>{b.value}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Active challenges */}
                      {visual?.challenges && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          {visual.challenges.map((c, i) => (
                            <div key={i} style={{ padding: '10px 12px', background: '#F8FAFC', borderRadius: 14 }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                  <div style={{ width: 8, height: 8, borderRadius: 4, background: c.color }} />
                                  <span style={{ fontSize: 14, fontWeight: 800 }}>{c.label}</span>
                                </div>
                                <span style={{ fontSize: 12, fontWeight: 800, color: c.color }}>{c.reward}</span>
                              </div>
                              <Bar value={c.progress} max={100} color={c.color} h={6} delay={i * 0.1} />
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}>
                                <span style={{ fontSize: 11, color: '#64748B', fontWeight: 600 }}>{c.status}</span>
                                <span style={{ fontSize: 11, fontWeight: 700, color: '#0F172A' }}>{c.tip}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Reward breakdown */}
                      {visual?.rewards && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          {visual.rewards.map((r, i) => (
                            <div key={i}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                                <span style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>{r.label}</span>
                                <span style={{ fontSize: 13, fontWeight: 800, color: r.color }}>{r.amount}</span>
                              </div>
                              <Bar value={r.pct} max={100} color={r.color} h={5} delay={i * 0.1} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* ── Proactive Insights: What I Already Know ── */}
                    {visual?.alerts && visual.alerts.length > 0 && (
                      <div style={{ marginBottom: 24 }}>
                        <h3 style={{ fontSize: 12, fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>
                          What I Already Know
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          {visual.alerts.map((alert, i) => (
                            <motion.button
                              key={i}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => { setDetailLevel(2); setActiveInsight(alert) }}
                              style={{
                                background: alert.type === 'warning' ? '#FFFBEB' : alert.type === 'negative' ? '#FEF2F2' : alert.type === 'positive' ? '#ECFDF5' : '#EFF6FF',
                                border: `1.5px solid ${alert.type === 'warning' ? '#FDE68A' : alert.type === 'negative' ? '#FECACA' : alert.type === 'positive' ? '#A7F3D0' : '#BFDBFE'}`,
                                borderRadius: 16, padding: '14px 16px',
                                display: 'flex', alignItems: 'center', gap: 12,
                                cursor: 'pointer', textAlign: 'left', width: '100%'
                              }}
                            >
                              <span style={{ fontSize: 18, flexShrink: 0 }}>
                                {alert.type === 'warning' ? '⚠️' : alert.type === 'negative' ? '🚨' : alert.type === 'positive' ? '✅' : '💡'}
                              </span>
                              <span style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', lineHeight: 1.35, flex: 1 }}>
                                {alert.text}
                              </span>
                              <ChevronRight size={16} color="#94A3B8" style={{ flexShrink: 0 }} />
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* ── Why You're Here: Intent-Aware Paths ── */}
                    {intents.length > 0 && (
                      <div style={{ marginBottom: 24 }}>
                        <h3 style={{ fontSize: 12, fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>
                          How Can I Help?
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          {intents.map((intent, i) => (
                            <motion.button
                              key={i}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => { setShowDetailScreen(false); handleUserMessage(intent.query, true) }}
                              style={{
                                background: 'white', border: '1px solid #E2E8F0',
                                borderRadius: 18, padding: '14px 18px',
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                cursor: 'pointer', textAlign: 'left', width: '100%'
                              }}
                            >
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A', lineHeight: 1.3, marginBottom: 2 }}>{intent.label}</div>
                                <div style={{ fontSize: 12, fontWeight: 500, color: '#94A3B8' }}>{intent.sublabel}</div>
                              </div>
                              <ChevronRight size={18} color="#94A3B8" style={{ flexShrink: 0, marginLeft: 12 }} />
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Contextual Simulator */}
                    {simulatorForTopic[activeCard?.id] && (
                      <div style={{
                        background: 'linear-gradient(135deg, #EEF2FF, #F5F3FF)',
                        border: '1.5px solid #C7D2FE',
                        borderRadius: 20, padding: 20, marginBottom: 24
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                          <span style={{ fontSize: 20 }}>🧪</span>
                          <span style={{ fontSize: 12, fontWeight: 800, color: '#4F46E5', textTransform: 'uppercase', letterSpacing: 1 }}>Try a Simulator</span>
                        </div>
                        <p style={{ fontSize: 14, fontWeight: 600, color: '#334155', lineHeight: 1.4, marginBottom: 14 }}>
                          Run the <strong style={{ color: '#0F172A' }}>{simulatorForTopic[activeCard.id]}</strong> to model different scenarios for this.
                        </p>
                        <motion.button
                          whileTap={{ scale: 0.97 }}
                          onClick={() => {
                            setShowDetailScreen(false);
                            handleUserMessage(`Open ${simulatorForTopic[activeCard.id]} for my ${activeCard.title || 'situation'}`, true);
                          }}
                          style={{
                            background: '#4F46E5', color: 'white', border: 'none',
                            borderRadius: 14, padding: '12px 20px', fontSize: 14, fontWeight: 700,
                            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
                            boxShadow: '0 4px 14px rgba(79,70,229,0.25)'
                          }}
                        >
                          <Play size={14} strokeWidth={3} />
                          Launch {simulatorForTopic[activeCard.id]}
                        </motion.button>
                      </div>
                    )}

                    {/* ── Full Analysis CTA ── */}
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => { setShowDetailScreen(false); handleUserMessage(activeCard.context, true) }}
                      style={{
                        width: '100%', padding: '18px 24px', borderRadius: 24,
                        background: '#0F172A', color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        border: 'none', cursor: 'pointer',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
                      }}
                    >
                      <span style={{ fontSize: 17, fontWeight: 800 }}>Start Full Analysis</span>
                      <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'white', color: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ArrowRight size={18} strokeWidth={3} />
                      </div>
                    </motion.button>
                  </>
                )
              })() : (
                /* ─── LEVEL 2: Focused Insight Detail ─── */
                (() => {
                  const visual = getCardVisual(activeCard.id)
                  const deepDives = getDeepDives(activeCard)
                  return (
                    <>
                      {/* Insight Hero */}
                      <div style={{
                        background: activeInsight?.type === 'warning' ? 'linear-gradient(140deg, #FFFBEB, #FEF3C7)' :
                                    activeInsight?.type === 'negative' ? 'linear-gradient(140deg, #FEF2F2, #FFE4E6)' :
                                    activeInsight?.type === 'positive' ? 'linear-gradient(140deg, #ECFDF5, #D1FAE5)' :
                                    'linear-gradient(140deg, #EFF6FF, #DBEAFE)',
                        borderRadius: 24, padding: 24, marginBottom: 24,
                        border: `1.5px solid ${activeInsight?.type === 'warning' ? '#FDE68A' : activeInsight?.type === 'negative' ? '#FECACA' : activeInsight?.type === 'positive' ? '#A7F3D0' : '#BFDBFE'}`
                      }}>
                        <div style={{ fontSize: 36, marginBottom: 12 }}>
                          {activeInsight?.type === 'warning' ? '⚠️' : activeInsight?.type === 'negative' ? '🚨' : activeInsight?.type === 'positive' ? '✅' : '💡'}
                        </div>
                        <h2 style={{ fontSize: 22, fontWeight: 900, color: '#0F172A', letterSpacing: -0.8, lineHeight: 1.3, marginBottom: 12, fontFamily: type.display }}>
                          {activeInsight?.text}
                        </h2>
                        <p style={{ fontSize: 14, color: '#475569', fontWeight: 500, lineHeight: 1.5 }}>
                          {activeInsight?.type === 'warning' ? 'This needs your attention. Here\'s what the data shows and what I recommend.' :
                           activeInsight?.type === 'negative' ? 'This is a red flag. Let me show you the details and my suggested action.' :
                           activeInsight?.type === 'positive' ? 'Good news — here\'s why this is working well and how to maintain it.' :
                           'Here\'s a deeper look at this insight and what you can do about it.'}
                        </p>
                      </div>

                      {/* Supporting Data */}
                      <div style={{
                        background: '#fff', borderRadius: 20, padding: 18, marginBottom: 20,
                        border: '1px solid rgba(0,0,0,0.05)'
                      }}>
                        <div style={{ fontSize: 11, fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 14 }}>
                          Supporting Data
                        </div>
                        {/* Show relevant metrics */}
                        {visual?.metrics && (
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
                            {visual.metrics.slice(0, 4).map((m, i) => (
                              <div key={i} style={{ padding: '10px 12px', background: '#F8FAFC', borderRadius: 12 }}>
                                <div style={{ fontSize: 10, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 }}>{m.label}</div>
                                <div style={{ fontSize: 18, fontWeight: 900, color: m.color, letterSpacing: -0.5 }}>{m.value}</div>
                              </div>
                            ))}
                          </div>
                        )}
                        {/* Show top 3 bars if available */}
                        {visual?.bars && (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {visual.bars.slice(0, 3).map((b, i) => (
                              <div key={i}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                                  <span style={{ fontSize: 12, fontWeight: 700, color: '#334155' }}>{b.label}</span>
                                  <span style={{ fontSize: 11, fontWeight: 700, color: '#64748B' }}>{b.detail}</span>
                                </div>
                                <Bar value={b.pct} max={100} color={b.color} h={5} delay={i * 0.08} />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Advisor Recommendation */}
                      <div style={{
                        background: `linear-gradient(140deg, ${activeCard.color}10, ${activeCard.color}05)`,
                        border: `1.5px solid ${activeCard.color}25`,
                        borderRadius: 20, padding: 20, marginBottom: 24
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                          <Sparkles size={16} color={activeCard.color} strokeWidth={2.5} />
                          <span style={{ fontSize: 12, fontWeight: 800, color: activeCard.color, textTransform: 'uppercase', letterSpacing: 1 }}>Advisor Recommendation</span>
                        </div>
                        <p style={{ fontSize: 15, fontWeight: 600, color: '#0F172A', lineHeight: 1.5 }}>
                          {activeInsight?.type === 'warning' ? `I recommend addressing this soon. Tap below and I'll walk you through the exact steps to fix it, including specific amounts and timelines.` :
                           activeInsight?.type === 'negative' ? `This requires action. Let me analyze this in full detail and give you a concrete plan with alternatives.` :
                           activeInsight?.type === 'positive' ? `This is working well — let's make sure it stays that way. I can show you how to optimize further or protect these gains.` :
                           `I have specific suggestions for you. Tap below and I'll lay out a detailed plan tailored to your situation.`}
                        </p>
                      </div>

                      {/* Deep Dive Actions */}
                      <div style={{ marginBottom: 20 }}>
                        <h3 style={{ fontSize: 12, fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>
                          Explore Further
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          {deepDives.map((dive, i) => (
                            <motion.button
                              key={i}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => { setShowDetailScreen(false); setDetailLevel(1); setActiveInsight(null); handleUserMessage(dive.query, true) }}
                              style={{
                                background: 'white', border: '1px solid #E2E8F0',
                                borderRadius: 16, padding: '12px 16px',
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                cursor: 'pointer', textAlign: 'left', width: '100%'
                              }}
                            >
                              <span style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', lineHeight: 1.3 }}>{dive.label}</span>
                              <ChevronRight size={16} color="#94A3B8" style={{ flexShrink: 0, marginLeft: 12 }} />
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      {/* Contextual Simulator */}
                      {simulatorForTopic[activeCard?.id] && (
                        <div style={{
                          background: 'linear-gradient(135deg, #EEF2FF, #F5F3FF)',
                          border: '1.5px solid #C7D2FE',
                          borderRadius: 20, padding: 20, marginBottom: 24
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                            <span style={{ fontSize: 20 }}>🧪</span>
                            <span style={{ fontSize: 12, fontWeight: 800, color: '#4F46E5', textTransform: 'uppercase', letterSpacing: 1 }}>Try a Simulator</span>
                          </div>
                          <p style={{ fontSize: 14, fontWeight: 600, color: '#334155', lineHeight: 1.4, marginBottom: 14 }}>
                            Run the <strong style={{ color: '#0F172A' }}>{simulatorForTopic[activeCard.id]}</strong> to model different scenarios for this.
                          </p>
                          <motion.button
                            whileTap={{ scale: 0.97 }}
                            onClick={() => {
                              setShowDetailScreen(false); setDetailLevel(1); setActiveInsight(null);
                              handleUserMessage(`Open ${simulatorForTopic[activeCard.id]} for my ${activeCard.title || 'situation'}`, true);
                            }}
                            style={{
                              background: '#4F46E5', color: 'white', border: 'none',
                              borderRadius: 14, padding: '12px 20px', fontSize: 14, fontWeight: 700,
                              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
                              boxShadow: '0 4px 14px rgba(79,70,229,0.25)'
                            }}
                          >
                            <Play size={14} strokeWidth={3} />
                            Launch {simulatorForTopic[activeCard.id]}
                          </motion.button>
                        </div>
                      )}

                      {/* Discuss This CTA */}
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          setShowDetailScreen(false); setDetailLevel(1); setActiveInsight(null)
                          handleUserMessage(`About "${activeInsight?.text}" — ${activeCard.context}`, true)
                        }}
                        style={{
                          width: '100%', padding: '18px 24px', borderRadius: 24,
                          background: activeCard.color, color: 'white',
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          border: 'none', cursor: 'pointer',
                          boxShadow: `0 8px 24px ${activeCard.color}40`
                        }}
                      >
                        <span style={{ fontSize: 17, fontWeight: 800 }}>Discuss This With Me</span>
                        <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <ArrowRight size={18} strokeWidth={3} />
                        </div>
                      </motion.button>
                    </>
                  )
                })()
              )}
            </motion.div>
          ) : !hasStartedChat ? (
            /* ─── COMMAND CENTER LANDING ─── */
            <motion.div
              variants={stagger.container} initial="hidden" animate="show"
            >
              {/* Grand AI Greeting */}
              <motion.div variants={stagger.item} style={{ marginBottom: 32, marginTop: 16 }}>
                <h2 style={{ fontSize: 28, fontWeight: 800, color: '#0F172A', letterSpacing: -1, lineHeight: 1.2, marginBottom: 8, fontFamily: type.display }}>
                  Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, Ankur.
                </h2>
                <p style={{ fontSize: 16, color: '#64748B', fontWeight: 500, lineHeight: 1.4 }}>
                  Your money copilot — always on your side. What should we figure out together?
                </p>
              </motion.div>

              {/* Suggested Topics (Chips) */}
              <motion.div variants={stagger.item} style={{ marginBottom: 36 }}>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {quickTopics.map((topic) => {
                    const Icon = topic.icon
                    return (
                      <motion.button
                        key={topic.id}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => handleTopicClick(topic)}
                        style={{
                          background: 'white', borderRadius: 100, padding: '10px 18px',
                          cursor: 'pointer', boxShadow: 'none',
                          border: `1px solid ${topic.color}35`,
                          display: 'flex', alignItems: 'center', gap: 8
                        }}
                      >
                        <Icon size={16} color={topic.color} strokeWidth={2.5} />
                        <span style={{ fontSize: 12, fontWeight: 700, color: '#0F172A' }}>{topic.title}</span>
                      </motion.button>
                    )
                  })}
                </div>
              </motion.div>

              {/* ─── Simulators & Tools (Horizontal Scroll) ─── */}
              <motion.div variants={stagger.item} style={{ marginBottom: 8 }}>
                <SectionLabel>Simulators & Tools</SectionLabel>
                <ScrollRow gap={12} style={{ paddingBottom: 12 }}>
                  {[
                    { label: 'What-If Simulator', emoji: '🎛️', desc: 'Play with SIP, risk & time', path: '/money', state: { simulator: 'whatif' }, color: '#0284C7' },
                    { label: 'Goal Playground', emoji: '🎯', desc: 'Track house, education, retirement', path: '/money', state: { simulator: 'goals' }, color: '#E11D48' },
                    { label: 'Debt Payoff', emoji: '💳', desc: 'Avalanche vs snowball strategy', path: '/money', state: { simulator: 'debt' }, color: '#7C3AED' },
                    { label: 'Peer Benchmarks', emoji: '👥', desc: 'Compare spending vs peers', path: '/spend', state: { simulator: 'peers' }, color: '#10B981' },
                    { label: 'Voice Notes', emoji: '🎤', desc: 'Speak quick notes, AI formats them', path: '/voice-notes', state: null, color: '#0D9488' },
                    { label: 'Tax Optimizer', emoji: '📋', desc: 'Find hidden deductions', path: null, action: () => handleUserMessage("Help me find any unclaimed tax deductions I can still use this financial year — 80C, 80CCD, 80D etc.", true), color: '#4F46E5' },
                    { label: 'Insurance Check', emoji: '🛡️', desc: 'Gap analysis & savings', path: null, action: () => handleUserMessage("Check if my current health and life insurance covers my family adequately. Flag any gaps.", true), color: '#DC2626' },
                  ].map(sim => (
                    <motion.button
                      key={sim.label}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => sim.path ? navigate(sim.path, { state: sim.state }) : sim.action?.()}
                      style={{
                        width: 140, minWidth: 140, flexShrink: 0,
                        background: '#fff', borderRadius: 14, padding: '14px 12px',
                        border: `1px solid ${sim.color}35`, cursor: 'pointer',
                        textAlign: 'left', boxShadow: 'none',
                        position: 'relative',
                      }}
                    >
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, borderTopLeftRadius: 14, borderTopRightRadius: 14, background: sim.color }} />
                      <div style={{ fontSize: 22, marginBottom: 8 }}>{sim.emoji}</div>
                      <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', marginBottom: 3, lineHeight: 1.2 }}>{sim.label}</div>
                      <div style={{ fontSize: 10, fontWeight: 600, color: '#64748B', lineHeight: 1.3 }}>{sim.desc}</div>
                    </motion.button>
                  ))}
                </ScrollRow>
              </motion.div>

              {/* ─── Holdings News Feed ─── */}
              <motion.div variants={stagger.item} style={{ marginBottom: 8 }}>
                <SectionLabel color="#4F46E5">Your Holdings News</SectionLabel>
                <ScrollRow gap={12} style={{ paddingBottom: 12 }}>
                  {holdingsNews.map((item, i) => (
                    <motion.div
                      key={item.id}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => { setNewsStartIndex(i); setShowNewsFeed(true) }}
                      style={{
                        width: 220, minWidth: 220, flexShrink: 0,
                        background: item.bg1,
                        borderRadius: 16, padding: 14,
                        color: '#0B0B0D', cursor: 'pointer',
                        position: 'relative', overflow: 'hidden',
                        border: '1px solid rgba(0,0,0,0.14)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                        <span style={{ fontSize: 9, fontWeight: 800, background: 'rgba(255,255,255,0.65)', padding: '3px 9px', borderRadius: 100, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                          {item.category}
                        </span>
                        <span style={{ fontSize: 9, opacity: 0.55 }}>{item.time}</span>
                      </div>

                      <h4 style={{ fontSize: 13, fontWeight: 800, lineHeight: 1.3, marginBottom: 8, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {item.headline}
                      </h4>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: item.impactColor }} />
                        <span style={{ fontSize: 11, fontWeight: 700, color: '#0B0B0D' }}>{item.impact}</span>
                      </div>

                      {/* Play indicator */}
                      <div style={{
                        position: 'absolute', bottom: 14, right: 14,
                        width: 28, height: 28, borderRadius: '50%',
                        background: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Play size={12} fill="#0B0B0D" color="#0B0B0D" />
                      </div>
                    </motion.div>
                  ))}
                </ScrollRow>
              </motion.div>

              {/* ─── Proactive Insights (Horizontal Scroll) ─── */}
              <motion.div variants={stagger.item}>
                <SectionLabel>Proactive Insights</SectionLabel>
                <ScrollRow gap={12} style={{ paddingBottom: 12 }}>
                  {urgentActions.slice(0, 4).map((action) => (
                    <motion.div
                      key={action.id}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleUserMessage(action.query, true)}
                      style={{
                        width: 240, flexShrink: 0,
                        background: '#fff', borderRadius: 16, padding: 14,
                        boxShadow: 'none', border: `1px solid ${action.color}55`,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                        <div style={{ width: 32, height: 32, borderRadius: 10, background: `${action.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <action.icon size={16} color={action.color} />
                        </div>
                        <div style={{ fontSize: 10, fontWeight: 800, color: action.color, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                          {action.impact}
                        </div>
                      </div>
                      <h4 style={{ fontSize: 13, fontWeight: 800, color: '#0F172A', marginBottom: 6, lineHeight: 1.3 }}>
                        {action.title}
                      </h4>
                      <p style={{ fontSize: 11, color: '#64748B', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {action.detail}
                      </p>
                    </motion.div>
                  ))}
                </ScrollRow>
              </motion.div>

            </motion.div>
          ) : (
            /* ─── CHAT VIEW ─── */
            <div style={{ padding: '0 4px' }}>
              
              {/* Removed large 'Active Card' block to declutter. Relying on Header for context. */}

              {/* Messages */}
              <div style={{ padding: '0 2px' }}>
                {messages.map((msg, i) => !msg.isHidden && (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    style={{ marginBottom: 24 }}
                  >
                    {msg.role === 'ai' ? (
                      <div style={{ display: 'flex', gap: 12 }}>
                        {/* Minimal AI Icon */}
                        <div style={{ 
                          width: 28, height: 28, borderRadius: 8, 
                          background: '#F1F5F9',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', 
                          marginTop: 4, flexShrink: 0
                        }}>
                          <Sparkles size={16} color="#4F46E5" strokeWidth={2.5} />
                        </div>
                        
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <RichResponse text={msg.text} cardData={msg.cardData} visuals={msg.visuals} />

                          {/* Suggestion Chips - Simplified */}
                          {msg.suggestions && !isTyping && i === messages.length - 1 && (
                            <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
                              {msg.suggestions.map((s, j) => (
                                <motion.button
                                  key={j}
                                  whileTap={{ scale: 0.96 }}
                                  onClick={() => handleSuggestionClick(s)}
                                  style={{ 
                                    border: '1px solid #E2E8F0', 
                                    background: 'white', 
                                    padding: '8px 16px', 
                                    borderRadius: 100,
                                    fontSize: 13, fontWeight: 600, color: '#475569', 
                                    cursor: 'pointer',
                                  }}
                                >
                                  {s}
                                </motion.button>
                              ))}
                            </div>
                          )}

                          {/* Micro-Commitment Pledges */}
                          {msg.commitments && !isTyping && i === messages.length - 1 && (
                            <MicroCommitments commitments={msg.commitments} />
                          )}
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
                        <div style={{ 
                          background: '#F1F5F9', color: '#0F172A', padding: '12px 20px', 
                          borderRadius: '20px 20px 4px 20px', fontSize: 16, maxWidth: '85%',
                          lineHeight: 1.5,
                          fontWeight: 500
                        }}>
                          {msg.text}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
                
                {/* Typing indicator */}
                {isTyping && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    style={{ display: 'flex', gap: 16, marginBottom: 24 }}
                  >
                    <div style={{ 
                      width: 36, height: 36, borderRadius: 14, 
                      background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      boxShadow: '0 4px 12px rgba(79, 70, 229, 0.2)'
                    }}>
                      <Sparkles size={18} color="white" />
                    </div>
                    <div style={{ 
                      background: '#FFFFFF', borderRadius: '4px 24px 24px 24px', 
                      padding: '16px 24px', 
                      boxShadow: '0 2px 10px rgba(0,0,0,0.03), 0 0 0 1px rgba(0,0,0,0.03)',
                      display: 'flex', gap: 6, alignItems: 'center',
                      minHeight: 50
                    }}>
                      {[0, 1, 2].map(j => (
                        <motion.div
                          key={j}
                          animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.1, 1] }}
                          transition={{ duration: 1.2, repeat: Infinity, delay: j * 0.2 }}
                          style={{ width: 8, height: 8, borderRadius: '50%', background: '#64748B' }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                <div ref={chatEndRef} />
              </div>

              {/* Pending items from navigation */}
              {pendingItems.length > 0 && (
                <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 16, paddingLeft: 4 }}>
                    Also analyze
                  </div>
                  <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8, paddingLeft: 2 }} className="hide-scroll">
                    {pendingItems.map(item => (
                      <motion.div 
                        key={item.id}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          setActiveCard(item)
                          setMessages([])
                        }}
                        style={{ 
                          minWidth: 200, background: 'white', padding: 14, borderRadius: 18,
                          cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12,
                          boxShadow: '0 4px 12px rgba(0,0,0,0.03), 0 0 0 1px rgba(0,0,0,0.03)',
                          border: `1px solid ${item.color}20` // Subtle hint of color
                        }}
                      >
                        <div style={{ 
                          width: 36, height: 36, borderRadius: 12, background: `${item.color}15`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: item.color || '#4F46E5', flexShrink: 0
                        }}>
                          {item.icon ? <item.icon size={18} strokeWidth={2.5} /> : <Sparkles size={18} />}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 700, color: '#1E293B', lineHeight: 1.3, marginBottom: 2 }}>
                            {item.title}
                          </div>
                          <div style={{ fontSize: 11, color: '#64748B', fontWeight: 500 }}>
                            Tap to view
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ─── INPUT BAR (Always visible) ─── */}
        <div style={{ 
          position: 'fixed', 
          bottom: 'calc(72px + env(safe-area-inset-bottom, 8px))', 
          left: '50%', 
          transform: 'translateX(-50%)',
          width: 'min(calc(100% - 32px), 400px)', 
          maxWidth: 400, 
          zIndex: 50
        }}>
          <div style={{ 
            display: 'flex', alignItems: 'center', gap: 12,
            background: '#FFFFFF', 
            borderRadius: 32, 
            padding: '10px 10px 10px 24px',
            boxShadow: '0 24px 48px -12px rgba(0,0,0,0.25), 0 0 0 2px rgba(255,255,255,0.8) inset, 0 8px 16px rgba(0,0,0,0.1)',
            border: '1px solid #E2E8F0'
          }}>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything..."
              style={{
                flex: 1, border: 'none', outline: 'none', background: 'transparent',
                fontSize: 17, color: '#0F172A', fontWeight: 600, fontFamily: 'inherit',
                minWidth: 0,
                letterSpacing: -0.3
              }}
            />
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleSend}
              style={{
                width: 48, height: 48, borderRadius: 24,
                background: input.trim() ? '#4F46E5' : '#0F172A',
                border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 0.2s',
                boxShadow: input.trim() ? '0 8px 16px rgba(79, 70, 229, 0.4)' : '0 4px 12px rgba(15, 23, 42, 0.2)'
              }}
            >
              <Send size={20} color="white" strokeWidth={2.5} style={{ marginLeft: 2 }} />
            </motion.button>
          </div>
        </div>
      </div>

      {/* News Feed Overlay */}
      <AnimatePresence>
        {showNewsFeed && (
          <NewsFeedViewer
            news={holdingsNews}
            startIndex={newsStartIndex}
            onClose={() => setShowNewsFeed(false)}
            onAskAI={(query) => {
              setShowNewsFeed(false);
              setHasStartedChat(true);
              setShowDetailScreen(false);
              setTimeout(() => handleUserMessage(query, true), 300);
            }}
          />
        )}
      </AnimatePresence>
    </Page>
  )
}
