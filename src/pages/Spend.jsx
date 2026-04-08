import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import { 
  CreditCard, ShoppingBag, Coffee, ChevronRight, 
  Sparkles, AlertCircle, Calendar, ArrowUpRight,
  School, Plane, Hotel, ArrowRight, Target, CheckCircle2, Flame,
  Users
} from 'lucide-react'
import { Page, ScrollRow, stagger, SectionLabel, ListRow, ActionCard } from '../components/UI'
import MoodGlyph, { moodFromSeed } from '../components/ui/MoodGlyph'
import { GaugeArc, Bar, SegmentBar, Donut } from '../components/Charts'
import { getJSON, setJSON } from '../utils/storage'

const upcomingExpenses = [
  {
    id: 101,
    icon: School,
    color: '#10B981',
    bg: '#ECFDF5',
    title: 'Reyaan\'s School Fee',
    subtitle: 'Due Mar 5.',
    visual: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 800, color: '#10B981' }}>
          <span>Funded</span>
          <span>100%</span>
        </div>
        <Bar value={100} max={100} color="#10B981" track="rgba(16, 185, 129, 0.15)" h={14} />
      </div>
    ),
    impact: 'RD already covers it 🙌',
    amount: '₹42,000',
    benefit: 'Auto-Pay On',
    context: "I have a big school fee payment of ₹42,000 due on March 5th. Can we check if my salary account has enough float or if I need to liquidate something?"
  },
  {
    id: 102,
    icon: Plane,
    color: '#0EA5E9',
    bg: '#E0F2FE',
    title: 'Summer Trip ✈️',
    subtitle: 'Flights & hotel.',
    visual: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 800, color: '#0EA5E9' }}>
          <span>Funded</span>
          <span>100%</span>
        </div>
        <Bar value={100} max={100} color="#0EA5E9" track="rgba(14, 165, 233, 0.15)" h={14} />
      </div>
    ),
    impact: 'Fully funded ✅',
    amount: '₹1.2 L',
    benefit: 'Goal ✅',
    context: "I've already booked flights for my summer trip, but I need to plan for the hotel bills which I'll pay during the trip. Help me budget for this."
  },
]

const spendInsights = [
  {
    id: 1,
    icon: ShoppingBag,
    color: '#EF4444',
    bg: '#FEF2F2',
    title: 'Cut Back Shopping',
    subtitle: 'Re-budget or pause for now.',
    visual: (
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 16, height: 56, width: '100%' }}>
        <div style={{ width: 24, height: '60%', background: '#CBD5E1', borderRadius: 4 }} />
        <div style={{ width: 24, height: '55%', background: '#CBD5E1', borderRadius: 4 }} />
        <div style={{ width: 24, height: '65%', background: '#CBD5E1', borderRadius: 4 }} />
        <div style={{ width: 24, height: '100%', background: '#EF4444', borderRadius: 4 }} />
      </div>
    ),
    impact: 'Build recovery plan',
    amount: '₹5.6 k',
    benefit: 'You Decide',
    context: "I seem to have overspent on shopping this month (₹5.6k). Can you break down my recent shopping transactions and suggest a cap?"
  },
  {
    id: 2,
    icon: Calendar,
    color: '#8B5CF6',
    bg: '#F5F3FF',
    title: 'Cancel Netflix?',
    subtitle: 'Downgrade to save ₹649/mo.',
    visual: (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, width: '100%', padding: '12px 0' }}>
        <Donut value={10} max={100} size={56} stroke={8} color="#8B5CF6" track="rgba(139, 92, 246, 0.15)" />
        <div style={{ fontSize: 13, fontWeight: 800, color: '#475569', lineHeight: 1.3 }}>
          Only 10%<br/>Usage
        </div>
      </div>
    ),
    impact: 'Waste of ₹649/mo?',
    amount: '₹649',
    benefit: 'Your Call',
    context: "You mentioned my Netflix usage is low compared to the cost. Should I cancel it or downgrade?"
  },
]

const subscriptions = [
  { id: 'netflix', name: 'Netflix Premium', amount: '₹649/mo', nextDate: 'Mar 15', icon: '🍿', color: '#E50914', via: 'UPI Autopay' },
  { id: 'spotify', name: 'Spotify Standard', amount: '₹119/mo', nextDate: 'Mar 21', icon: '🎧', color: '#1DB954', via: 'HDFC Regalia' },
  { id: 'chatgpt', name: 'ChatGPT Plus', amount: '₹1,950/mo', nextDate: 'Mar 12', icon: '🤖', color: '#10A37F', via: 'Apple Pay' },
  { id: 'swiggy', name: 'Swiggy One', amount: '₹299/3mo', nextDate: 'Apr 05', icon: '🍔', color: '#F97316', via: 'UPI Autopay' },
]

const creditCards = [
  { id: 1, name: 'HDFC Regalia', last4: '4242', limit: 120000, used: 45000, color: '#3B82F6', network: 'VISA',
    topSpend: 'Travel', optimal: true, status: 'Great for Lounge',
    bg: 'linear-gradient(165deg, #EFF6FF 0%, #DBEAFE 100%)',
    breakdown: [
      { label: 'Travel', color: '#3B82F6', pct: '40%' },
      { label: 'Dining', color: '#F59E0B', pct: '30%' },
      { label: 'Grocery', color: '#10B981', pct: '15%' },
    ]
  },
  { id: 2, name: 'ICICI Amazon', last4: '8812', limit: 80000, used: 12100, color: '#F59E0B', network: 'MasterCard',
    topSpend: 'Shopping', optimal: false, status: 'Use Regalia for Dining',
    bg: 'linear-gradient(165deg, #FFFBEB 0%, #FEF3C7 100%)',
    breakdown: [
      { label: 'Shopping', color: '#EF4444', pct: '70%' },
      { label: 'Subscriptions', color: '#8B5CF6', pct: '20%' },
    ]
  },
  { id: 3, name: 'Gold Member', last4: '7821', limit: 200000, used: 24750, color: '#D97706', network: 'Gold Tier',
    topSpend: 'Luxury', optimal: true, status: '2% Flat Cashback',
    bg: 'linear-gradient(165deg, #FEF3C7 0%, #FDE68A 100%)',
    breakdown: [
      { label: 'Premium', color: '#D97706', pct: '50%' },
      { label: 'Dining', color: '#F59E0B', pct: '20%' },
      { label: 'Other', color: '#FDE68A', pct: '10%' },
    ]
  },
]

const recentTrans = [
  { id: 1, name: 'Uber', cat: 'Transport', amount: -450, time: '2h ago', icon: '🚗' },
  { id: 2, name: 'Zomato', cat: 'Food', amount: -624, time: '5h ago', icon: '🍔' },
  { id: 3, name: 'Starbucks', cat: 'Dining', amount: -350, time: 'Yesterday', icon: '☕' },
  { id: 4, name: 'Myntra', cat: 'Shopping', amount: -2100, time: 'Yesterday', icon: '🛍️' },
  { id: 5, name: 'Salary', cat: 'Income', amount: 85000, time: '01 Feb', icon: '💰' },
]

/* ─── Flippable Card Wrapper ─── */
const cardStyle = {
  minWidth: 'calc(100% - 36px)',
  scrollSnapAlign: 'center',
  height: 'clamp(500px, 68vh, 600px)',
  perspective: 1200,
  borderRadius: 36,
}

const faceBase = {
  position: 'absolute',
  width: '100%',
  height: '100%',
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
  borderRadius: 36,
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

/* ─── Recovery Plans Component ─── */
const recoveryPlans = [
  {
    id: 'food-overspend',
    emoji: '🍔',
    title: '14-Day Food Reset',
    reframe: 'That\'s ₹86/day extra. A 14-day reset gets you back on track.',
    plan: '₹171/day cap for 14 days',
    dailyTarget: 171,
    totalDays: 14,
    commitments: [
      { text: 'Cook dinner 3x this week', points: 50, id: 'cook3' },
      { text: 'Skip one Swiggy order today', points: 20, id: 'skip1' },
      { text: 'Meal prep on Sunday', points: 30, id: 'mealprep' },
    ],
    color: '#F97316',
    bgColor: '#FFF7ED',
    visual: (
      <div style={{ padding: '8px 0', width: '100%' }}>
         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13, fontWeight: 700, color: '#F97316' }}>
            <span>Target</span>
            <span>₹171/day cap</span>
         </div>
         <Bar value={40} max={100} color="#F97316" track="rgba(249, 115, 22, 0.15)" h={14} />
      </div>
    ),
    impact: '₹171/day cap'
  },
  {
    id: 'shopping-overspend',
    emoji: '🛍️',
    title: '10-Day Shopping Freeze',
    reframe: 'You spent ₹5.6k vs your ₹4k norm. Freeze shopping for 10 days — you still have everything you need.',
    plan: '10-day shopping freeze',
    dailyTarget: 0,
    totalDays: 10,
    commitments: [
      { text: 'Delete Myntra from home screen', points: 30, id: 'delmyntra' },
      { text: 'Unsubscribe from sale emails', points: 20, id: 'unsub' },
      { text: '24hr rule: wait before buying', points: 40, id: 'wait24' },
    ],
    color: '#8B5CF6',
    bgColor: '#F5F3FF',
    visual: (
       <div style={{ padding: '8px 0', width: '100%' }}>
         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13, fontWeight: 700, color: '#8B5CF6' }}>
            <span>Status</span>
            <span>0 spend ahead</span>
         </div>
         <Bar value={100} max={100} color="#8B5CF6" track="rgba(139, 92, 246, 0.15)" h={14} />
      </div>
    ),
    impact: 'Zero-spend week'
  },
]

function RecoveryPlans({ navigate }) {
  return (
    <div>
      <SectionLabel color="#F97316">Recovery Plans</SectionLabel>
      <ScrollRow gap={12} style={{ paddingBottom: 12 }}>
        {recoveryPlans.map((plan) => (
          <ActionCard
            key={plan.id}
            iconColor={plan.color}
            title={plan.title}
            subtitle={`${plan.reframe}`}
            visual={plan.visual}
            impact={plan.impact}
            rightColor={plan.color}
            onClick={() => navigate('/advisor', { state: { initialQuery: `${plan.reframe} Build me a short, realistic weekly recovery plan with concrete steps and reminders.` } })}
          />
        ))}
      </ScrollRow>
    </div>
  )
}

/* ─── Peer Benchmarks ─── */
const peerData = [
  { category: 'Food & Dining', you: 12200, peers: 8500, emoji: '🍔', color: '#EF4444' },
  { category: 'Shopping', you: 5600, peers: 6200, emoji: '🛍️', color: '#8B5CF6' },
  { category: 'Transport', you: 4200, peers: 5100, emoji: '🚗', color: '#0EA5E9' },
  { category: 'Subscriptions', you: 2580, peers: 1800, emoji: '📱', color: '#F59E0B' },
  { category: 'Savings Rate', you: 28, peers: 18, emoji: '💰', color: '#10B981', isPct: true },
]

function PeerBenchmarks({ navigate }) {
  return (
    <div>
      <SectionLabel color="#4F46E5">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Users size={14} /> How You Compare
        </div>
      </SectionLabel>
      <div style={{ fontSize: 12, color: '#475569', fontWeight: 600, marginBottom: 14, marginTop: -8 }}>
        vs peers (30-35, similar income, Pune)
      </div>
      <div style={{
        background: '#FFFFFF', borderRadius: 20, padding: 20,
        boxShadow: '0 4px 12px -4px rgba(0,0,0,0.06)',
        border: '1px solid rgba(0,0,0,0.04)'
      }}>
        {peerData.map((item, i) => {
          const max = Math.max(item.you, item.peers) * 1.2
          const isBetter = item.isPct ? item.you > item.peers : item.you < item.peers
          return (
            <div key={item.category} style={{
              paddingBottom: i < peerData.length - 1 ? 14 : 0,
              marginBottom: i < peerData.length - 1 ? 14 : 0,
              borderBottom: i < peerData.length - 1 ? '1px solid #F5F5F4' : 'none'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 16 }}>{item.emoji}</span>
                  <span style={{ fontSize: 13, fontWeight: 800, color: '#0F172A' }}>{item.category}</span>
                </div>
                <span style={{
                  fontSize: 12, fontWeight: 800,
                  color: isBetter ? '#059669' : '#DC2626',
                  background: isBetter ? '#ECFDF5' : '#FEF2F2',
                  padding: '3px 8px', borderRadius: 6
                }}>
                  {isBetter ? '✓ Better' : '↑ Higher'}
                </span>
              </div>
              
              {/* You bar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#0F172A', width: 32 }}>You</span>
                <div style={{ flex: 1, height: 8, borderRadius: 4, background: '#F1F5F9', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.you / max) * 100}%` }}
                    transition={{ duration: 0.6, delay: i * 0.08 }}
                    style={{ height: '100%', borderRadius: 4, background: item.color }}
                  />
                </div>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', minWidth: 50, textAlign: 'right' }}>
                  {item.isPct ? `${item.you}%` : `₹${(item.you / 1000).toFixed(1)}k`}
                </span>
              </div>
              
              {/* Peers bar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#64748B', width: 32 }}>Avg</span>
                <div style={{ flex: 1, height: 8, borderRadius: 4, background: '#F1F5F9', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.peers / max) * 100}%` }}
                    transition={{ duration: 0.6, delay: i * 0.08 + 0.1 }}
                    style={{ height: '100%', borderRadius: 4, background: '#CBD5E1' }}
                  />
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#64748B', minWidth: 50, textAlign: 'right' }}>
                  {item.isPct ? `${item.peers}%` : `₹${(item.peers / 1000).toFixed(1)}k`}
                </span>
              </div>
            </div>
          )
        })}

        {/* Summary */}
        <div style={{
          marginTop: 14, padding: 14, borderRadius: 16,
          background: 'linear-gradient(135deg, #EFF6FF, #EEF2FF)',
          border: '1px solid #C7D2FE'
        }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#1E40AF', lineHeight: 1.4 }}>
            🎯 You save {peerData.find(p => p.isPct).you - peerData.find(p => p.isPct).peers}% more than peers, but spend {Math.round(((peerData[0].you - peerData[0].peers) / peerData[0].peers) * 100)}% more on food.
          </div>
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={() => navigate('/advisor', { state: { initialQuery: `Compare my spending in detail with peers in my demographic (30-35, similar income, Pune). Where am I doing better and where am I overspending? Give me specific action items.` } })}
        style={{
          width: '100%', marginTop: 12, padding: '16px 20px', borderRadius: 28,
          background: '#0F172A', color: 'white', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          fontSize: 14, fontWeight: 800
        }}
      >
        <Users size={16} /> Get Personalized Insights
      </button>
    </div>
  )
}

function SpendMosaicBoard({ navigate }) {
  return (
    <div>
      <SectionLabel color="#EA580C">Spend Board</SectionLabel>

      <ScrollRow gap={12} style={{ paddingBottom: 12 }}>
        <ActionCard
          iconColor="#65A30D"
          title="Status: Monthly Budget"
          subtitle="You've used 61% so far."
          impact="₹17.6k left for 26 days"
          rightColor="#65A30D"
          onClick={() => navigate('/advisor', { state: { initialQuery: 'Review my spend board (overspending, subscriptions, upcoming expenses) and give me a weekly action plan with exact limits.' } })}
        />

        {spendInsights.map((insight) => (
          <ActionCard
            key={insight.id}
            iconColor={insight.color}
            title={insight.title}
            subtitle={insight.subtitle}
            visual={insight.visual}
            impact={insight.impact}
            rightColor={insight.color}
            onClick={() => navigate('/advisor', { state: { activeItem: insight, context: 'spend', allItems: spendInsights }})}
          />
        ))}

        {upcomingExpenses.map((exp) => (
          <ActionCard
            key={exp.id}
            iconColor={exp.color}
            title={exp.title}
            subtitle={exp.subtitle}
            visual={exp.visual}
            impact={exp.impact}
            rightColor={exp.color}
            onClick={() => navigate('/advisor', { state: { activeItem: exp, context: 'expenses', allItems: upcomingExpenses }})}
          />
        ))}

        {subscriptions.slice(0, 3).map((sub) => (
          <ActionCard
            key={sub.id}
            iconColor={sub.color}
            title={sub.name}
            subtitle={`Renews ${sub.nextDate} via ${sub.via}`}
            impact={`${sub.amount}`}
            rightColor={sub.color}
            onClick={() => navigate('/advisor', { state: { initialQuery: `Review my ${sub.name} subscription (${sub.amount}) and tell me whether I should keep, downgrade, or cancel it based on my usage and spending goals.` } })}
          />
        ))}

        <ActionCard
          iconColor="#1D4ED8"
          title="Activity: Recent Moves"
          subtitle="Lots of movement lately."
          impact="Review last 10 txns"
          rightColor="#1D4ED8"
          onClick={() => navigate('/advisor', { state: { initialQuery: 'Analyze my last 10 transactions and highlight what should change immediately this week.' } })}
        />
      </ScrollRow>
    </div>
  )
}

export default function Spend() {
  const navigate = useNavigate()
  const location = useLocation()
  const activeSimulator = location.state?.simulator || null

  const closeSimulator = () => navigate('/spend', { replace: true })

  if (activeSimulator === 'peers') {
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
            Peer Benchmarks
          </div>
        </div>
        
        <div style={{ padding: '16px', paddingBottom: 40, minHeight: '100svh' }}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: 400, margin: '0 auto' }}>
            <PeerBenchmarks navigate={navigate} />
          </motion.div>
        </div>
      </Page>
    )
  }

  return (
    <Page paddingTop={100} bg="var(--bg-2)">
      <motion.div variants={stagger.container} initial="hidden" animate="show">

      {/* ─── Hero Cards: Feb Outflow + All Credit Cards (Horizontal Scroll) ─── */}
      <motion.div variants={stagger.item} style={{ marginBottom: 26, minHeight: 'calc(100svh - 300px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <ScrollRow gap={16} style={{ paddingBottom: 12 }}>

          {/* ── Card 1: February Outflow ── */}
          <FlipCard
            bg="linear-gradient(165deg, #FFF7ED 0%, #FFEDD5 100%)"
            front={
              <>
                {/* Header: Pill Label + Circle Dot */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: 1.5, background: 'rgba(255,255,255,0.5)', padding: '10px 18px', borderRadius: 100 }}>
                    February Outflow
                  </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 4, opacity: 0.6, marginTop: 10 }}>
                      <span>Flip</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
                    </div>
                  </div>

                {/* Hero Content */}
                <section style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <h4 style={{ fontSize: 44, fontWeight: 900, color: '#0F172A', marginBottom: 16, letterSpacing: -1.5, lineHeight: 1.0, fontFamily: type.mono }}>
                    ₹27.4k Spent
                  </h4>
                  <p style={{ fontSize: 16, color: '#475569', lineHeight: 1.5, fontWeight: 400, letterSpacing: -0.4, maxWidth: '95%' }}>
                    61% of your ₹45k budget used. Travel was the big one.
                  </p>
                  <div style={{ marginTop: 16 }}>
                      <div style={{ marginBottom: 8 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                          <span style={{ fontSize: 12, fontWeight: 700, color: '#9A3412' }}>Budget Used</span>
                          <span style={{ fontSize: 12, fontWeight: 800, color: '#F97316' }}>61%</span>
                        </div>
                        <Bar value={61} max={100} color="#F97316" h={6} />
                      </div>
                    </div>
                </section>

                  {/* Callout + CTA pinned to bottom */}
                  <div style={{ marginTop: 'auto' }}>
                    <div style={{ display: 'inline-flex', marginBottom: 12, maxWidth: '100%' }}>
                      <div style={{ background: '#FEF08A', border: '2px solid #0F172A', borderRadius: 14, padding: '9px 14px', fontSize: 13, fontWeight: 800, color: '#0F172A', boxShadow: 'none', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        ₹17.6k Remaining
                      </div>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate('/advisor', { state: { activeItem: { id: 'feb-outflow', title: 'February — ₹27.4k Spent', subtitle: '61% of ₹45k budget used. Travel ₹9.6k biggest category. ₹17.6k remaining, 26 days left. Safe spend: ₹677/day.', color: '#F97316', icon: ShoppingBag, benefit: '₹17.6k Left', context: "I've spent ₹27.4k this month out of my ₹45k budget. Travel is my biggest category at ₹9.6k. Help me stay on track for the rest of the month." } } }) }}
                    style={{ width: '100%', padding: '16px 20px', borderRadius: 28, background: '#0F172A', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: 'none', cursor: 'pointer', boxShadow: 'none' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: -0.5 }}>Track Spending</span>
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
                {/* Back: Spend Breakdown with GaugeArc + Category bars */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div>
                    <h3 style={{ fontSize: 24, fontWeight: 900, margin: 0, letterSpacing: -0.8 }}>Budget Tracker</h3>
                    <p style={{ fontSize: 12, color: '#9A3412', fontWeight: 600, marginTop: 4 }}>61% used • 26 days left</p>
                  </div>
                  <GaugeArc value={61} max={100} size={80} stroke={8} color="#F97316" track="rgba(0,0,0,0.06)">
                    <span style={{ fontSize: 16, fontWeight: 900, color: '#EA580C', marginTop: -8 }}>61%</span>
                  </GaugeArc>
                </div>

                {/* Category breakdown with animated bars */}
                <section style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                    { cat: 'Travel', val: 9.6, max: 12, color: '#F97316', icon: '✈️' },
                    { cat: 'Food & Dining', val: 6.2, max: 10, color: '#EF4444', icon: '🍔' },
                    { cat: 'Shopping', val: 5.6, max: 6, color: '#8B5CF6', icon: '🛍️' },
                    { cat: 'Transport', val: 3.2, max: 5, color: '#0EA5E9', icon: '🚗' },
                    { cat: 'Subscriptions', val: 2.8, max: 4, color: '#10B981', icon: '📱' },
                  ].map((c, i) => (
                    <div key={i}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontSize: 12 }}>{c.icon}</span>
                          <span style={{ fontSize: 13, fontWeight: 700, color: '#1E293B' }}>{c.cat}</span>
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 800, color: c.color }}>₹{c.val}k</span>
                      </div>
                      <Bar value={c.val} max={c.max} color={c.color} h={6} delay={i * 0.1} />
                    </div>
                  ))}
                </section>

                {/* Bottom stats */}
                <div style={{ paddingTop: 12, borderTop: '1px solid rgba(0,0,0,0.06)', display: 'flex', gap: 20 }}>
                  <div>
                    <div style={{ fontSize: 12, color: '#475569', fontWeight: 700, letterSpacing: 0.5 }}>SAFE/DAY</div>
                    <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2, color: '#10B981' }}>₹677</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: '#475569', fontWeight: 700, letterSpacing: 0.5 }}>PROJECTION</div>
                    <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2, color: '#10B981' }}>₹35k</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: '#475569', fontWeight: 700, letterSpacing: 0.5 }}>VS LAST MO</div>
                    <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2, color: '#10B981' }}>-12%</div>
                  </div>
                </div>
              </>
            }
          />

          {/* ── Card 2: All Credit Cards in One ── */}
          <FlipCard
            bg="linear-gradient(165deg, #F0F4FF 0%, #E0E7FF 100%)"
            front={
              <>
                {/* Header: Pill Label + Circle Dot */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: 1.5, background: 'rgba(255,255,255,0.5)', padding: '10px 18px', borderRadius: 100 }}>
                    Credit Cards
                  </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 4, opacity: 0.6, marginTop: 10 }}>
                      <span>Flip</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
                    </div>
                  </div>

                {/* Hero Content */}
                <section style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <h4 style={{ fontSize: 44, fontWeight: 900, color: '#0F172A', marginBottom: 16, letterSpacing: -1.5, lineHeight: 1.0, fontFamily: type.mono }}>
                    ₹81.9k Used
                  </h4>
                  <p style={{ fontSize: 16, color: '#475569', lineHeight: 1.5, fontWeight: 600, letterSpacing: -0.4, maxWidth: '95%' }}>
                    3 cards active • 20% utilization across ₹4L. All looking healthy 👍
                  </p>
                  <div style={{ marginTop: 12 }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 10 }}>
                        {[
                          { name: 'Regalia', pct: 38, color: '#3B82F6' },
                          { name: 'Amazon', pct: 15, color: '#F59E0B' },
                          { name: 'Gold', pct: 12, color: '#D97706' },
                        ].map((c, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ fontSize: 12, fontWeight: 700, color: '#475569', width: 48 }}>{c.name}</span>
                            <div style={{ flex: 1 }}>
                              <Bar value={c.pct} max={100} color={c.color} h={5} delay={i * 0.1} />
                            </div>
                            <span style={{ fontSize: 12, fontWeight: 800, color: c.color, width: 28 }}>{c.pct}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                </section>

                {/* Callout + CTA pinned to bottom */}
                <div style={{ marginTop: 'auto' }}>
                  <div style={{ display: 'inline-flex', marginBottom: 12, maxWidth: '100%' }}>
                    <div style={{ background: '#FEF08A', border: '2px solid #0F172A', borderRadius: 14, padding: '9px 14px', fontSize: 13, fontWeight: 800, color: '#0F172A', boxShadow: 'none', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      20% Used • All Healthy
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate('/advisor', { state: { activeItem: { id: 'credit-cards', title: '3 Cards — ₹81.9k Used', subtitle: 'Regalia ₹45k (38%), Amazon ₹12.1k (15%), Gold ₹24.75k (12%). 20% utilization. Switch dining to Regalia for 4x points.', color: '#4F46E5', icon: CreditCard, benefit: '20% Utilization', context: "I have 3 credit cards — HDFC Regalia (₹45k used), ICICI Amazon (₹12.1k used), Gold Member (₹24.75k used). Help me optimize which card to use for what." } } }) }}
                    style={{ width: '100%', padding: '16px 20px', borderRadius: 28, background: '#0F172A', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: 'none', cursor: 'pointer', boxShadow: 'none' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: -0.5 }}>Optimize Cards</span>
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
                {/* Back: Card Utilization with visual bars + Donut */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
                  <div>
                    <h3 style={{ fontSize: 24, fontWeight: 900, margin: 0, letterSpacing: -0.8, color: '#312E81' }}>Card Health</h3>
                    <p style={{ fontSize: 12, color: '#6366F1', fontWeight: 600, marginTop: 4 }}>Utilization & rewards</p>
                  </div>
                  <Donut size={72} stroke={9} segments={[
                    { value: 55, color: '#3B82F6' },
                    { value: 15, color: '#F59E0B' },
                    { value: 30, color: '#D97706' },
                  ]}>
                    <span style={{ fontSize: 12, fontWeight: 900, color: '#312E81' }}>20%</span>
                  </Donut>
                </div>

                <section style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                    { name: 'HDFC Regalia', used: 45000, limit: 120000, color: '#3B82F6', tip: '4x on dining', optimal: true },
                    { name: 'ICICI Amazon', used: 12100, limit: 80000, color: '#F59E0B', tip: '5% on Amazon', optimal: false },
                    { name: 'Gold Member', used: 24750, limit: 200000, color: '#D97706', tip: '2% flat cashback', optimal: true },
                  ].map((card, i) => {
                    const pct = Math.round((card.used / card.limit) * 100)
                    return (
                      <div key={i} style={{ padding: '12px 14px', background: 'rgba(255,255,255,0.5)', borderRadius: 14 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ width: 8, height: 8, borderRadius: 4, background: card.color }} />
                            <span style={{ fontSize: 14, fontWeight: 800 }}>{card.name}</span>
                          </div>
                          <span style={{ fontSize: 12, fontWeight: 800, color: pct > 30 ? '#F59E0B' : '#10B981' }}>{pct}%</span>
                        </div>
                        <Bar value={card.used} max={card.limit} color={card.color} h={6} delay={i * 0.15} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                          <span style={{ fontSize: 12, color: '#475569', fontWeight: 600 }}>₹{(card.used / 1000).toFixed(1)}k / ₹{(card.limit / 1000)}k</span>
                          <span style={{ fontSize: 12, fontWeight: 700, color: card.optimal ? '#10B981' : '#F59E0B' }}>{card.tip}</span>
                        </div>
                      </div>
                    )
                  })}
                </section>

                <div style={{ padding: 12, background: '#EEF2FF', borderRadius: 14, marginTop: 'auto', fontSize: 13, fontWeight: 700, color: '#312E81', lineHeight: 1.4 }}>
                  💡 Pro tip: Switch dining to Regalia for 4x points — that\'s ~₹1,200/yr free
                </div>
              </>
            }
          />

          {/* ── Card 3: Big Expenses Coming Up ── */}
          <FlipCard
            bg="linear-gradient(165deg, #ECFDF5 0%, #D1FAE5 100%)"
            front={
              <>
                {/* Header: Pill Label + Circle Dot */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: 1.5, background: 'rgba(255,255,255,0.5)', padding: '10px 18px', borderRadius: 100 }}>
                    Upcoming Expenses
                  </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 4, opacity: 0.6, marginTop: 10 }}>
                      <span>Flip</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
                    </div>
                  </div>

                {/* Hero Content */}
                <section style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Next 90 Days</div>
                  <h4 style={{ fontSize: 44, fontWeight: 900, color: '#0F172A', marginBottom: 16, letterSpacing: -1.5, lineHeight: 1.0, fontFamily: type.mono }}>
                    ₹2.8L Due
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {[
                      { label: 'School Fee', when: 'Mar 5', amount: '₹42k', pct: 100, color: '#10B981', status: 'Funded' },
                      { label: 'Insurance Premium', when: 'Mar 20', amount: '₹28k', pct: 60, color: '#F59E0B', status: '₹11k short' },
                      { label: 'Summer Trip', when: 'May', amount: '₹1.2L', pct: 100, color: '#0EA5E9', status: 'Budgeted' },
                      { label: 'Car Service', when: 'Apr', amount: '₹15k', pct: 0, color: '#EF4444', status: 'Whoops, not yet' },
                    ].map((e, i) => (
                      <div key={i}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 3, color: '#0F172A' }}>
                          <span>{e.label} <span style={{ color: '#475569', fontWeight: 600 }}>• {e.when}</span></span>
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                            <span style={{ fontSize: 12, fontWeight: 700, color: e.pct >= 100 ? '#10B981' : e.pct > 0 ? '#F59E0B' : '#EF4444' }}>{e.status}</span>
                            <span>{e.amount}</span>
                          </div>
                        </div>
                        <Bar value={Math.max(e.pct, 3)} max={100} color={e.color} h={5} delay={i * 0.1} />
                      </div>
                    ))}
                  </div>
                </section>

                {/* Callout + CTA pinned to bottom */}
                <div style={{ marginTop: 'auto' }}>
                  <div style={{ display: 'inline-flex', marginBottom: 12, maxWidth: '100%' }}>
                    <div style={{ background: '#FEF08A', border: '2px solid #0F172A', borderRadius: 14, padding: '9px 14px', fontSize: 13, fontWeight: 800, color: '#0F172A', boxShadow: 'none', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      ⚠️ 2 expenses need a funding plan
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate('/advisor', { state: { activeItem: { id: 'upcoming-expenses', title: '₹2.8L Due — Next 90 Days', subtitle: 'School ₹42k (funded), Insurance ₹28k (₹11k short), Trip ₹1.2L (budgeted), Car ₹15k (unplanned). 2 need funding now.', color: '#10B981', icon: Calendar, benefit: '⚠️ 2 Unfunded', context: "I have ₹2.8L in expenses coming up over 90 days: School fee ₹42k (funded), Insurance ₹28k (₹11k short), Summer trip ₹1.2L (budgeted), Car service ₹15k (not planned). Help me plan." } } }) }}
                    style={{ width: '100%', padding: '16px 20px', borderRadius: 28, background: '#0F172A', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: 'none', cursor: 'pointer', boxShadow: 'none' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: -0.5 }}>Plan Ahead</span>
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
                {/* Back: Expense Details */}
                <div style={{ marginBottom: 16 }}>
                  <h3 style={{ fontSize: 24, fontWeight: 900, margin: 0, letterSpacing: -0.8 }}>Expense Plan</h3>
                  <p style={{ fontSize: 12, color: '#475569', fontWeight: 600, marginTop: 4 }}>Funding status & source for each</p>
                </div>

                <section style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                    { label: 'School Fee', when: 'Mar 5', amount: '₹42,000', source: 'RD Auto-Pay', pct: 100, color: '#10B981', detail: 'Fully funded — auto-debit set' },
                    { label: 'Insurance Premium', when: 'Mar 20', amount: '₹28,000', source: 'Salary A/c', pct: 60, color: '#F59E0B', detail: '₹17k available • Move ₹11k from savings' },
                    { label: 'Summer Trip', when: 'May 15', amount: '₹1,20,000', source: 'Travel Fund', pct: 100, color: '#0EA5E9', detail: 'Flights booked • Hotel ₹45k pending' },
                    { label: 'Car Service', when: 'Apr 10', amount: '₹15,000', source: 'Unplanned', pct: 0, color: '#EF4444', detail: 'Set aside from next salary cycle' },
                  ].map((exp, i) => (
                    <div key={i} style={{ padding: '10px 12px', background: 'rgba(255,255,255,0.5)', borderRadius: 14 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 8, height: 8, borderRadius: 4, background: exp.color }} />
                          <span style={{ fontSize: 14, fontWeight: 800 }}>{exp.label}</span>
                          <span style={{ fontSize: 12, color: '#475569', fontWeight: 600 }}>{exp.when}</span>
                        </div>
                        <span style={{ fontSize: 14, fontWeight: 800, color: exp.color }}>{exp.amount}</span>
                      </div>
                      <Bar value={Math.max(exp.pct, 3)} max={100} color={exp.color} h={5} delay={i * 0.1} />
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                        <span style={{ fontSize: 12, color: '#475569', fontWeight: 600, whiteSpace: 'nowrap' }}>{exp.source}</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: exp.pct >= 100 ? '#10B981' : '#475569', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '55%', textAlign: 'right' }}>{exp.detail}</span>
                      </div>
                    </div>
                  ))}
                </section>

                <div style={{ padding: 14, background: '#FEF2F2', borderRadius: 14, marginTop: 'auto', fontSize: 13, fontWeight: 700, color: '#B91C1C', lineHeight: 1.4 }}>
                  ⏰ Heads up: Move ₹11k to salary a/c by Mar 15 for insurance premium
                </div>
              </>
            }
          />

        </ScrollRow>
      </motion.div>

      {/* ─── Recovery Plans & Micro-Commitments ─── */}
      <motion.div variants={stagger.item} style={{ marginTop: 32 }}>
        <RecoveryPlans navigate={navigate} />
      </motion.div>

      {/* ─── Spend Mosaic Board ─── */}
      <motion.div variants={stagger.item} style={{ marginTop: 32 }}>
        <SpendMosaicBoard navigate={navigate} />
      </motion.div>

      </motion.div>

    </Page>
  )
}
