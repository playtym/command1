import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Trophy, Zap, Star, ChevronRight, CheckCircle2, 
  Crown, ArrowRight, User, Flame, Target, Wifi
} from 'lucide-react'
import { Page, ScrollRow, stagger, SectionLabel, ListRow, ActionCard, FinancialStatTile } from '../components/UI'
import { Bar } from '../components/Charts'

/* ─── Data ─── */
const milestones = [
  { id: 1, name: 'First SIP', date: 'Oct 2025', earned: true, emoji: '🌱', color: '#10B981' },
  { id: 2, name: 'Budget Pro', date: 'Jan 2026', earned: true, emoji: '📈', color: '#0EA5E9' },
  { id: 3, name: 'Net Worth ₹50L', date: 'Feb 2026', earned: true, emoji: '💰', color: '#F59E0B' },
  { id: 4, name: 'Zero Debt Month', date: 'Pending', earned: false, emoji: '🕊️', color: '#EF4444' },
  { id: 5, name: 'Platinum Status', date: 'Pending', earned: false, emoji: '💎', color: '#64748B' },
]

/* ─── Achievement Badges ─── */
const badges = [
  { id: 'sip-warrior', name: 'SIP Warrior', emoji: '⚔️', desc: 'Complete 6 consecutive SIPs', progress: 6, total: 6, earned: true, rarity: 'Common', color: '#10B981', pts: 200 },
  { id: 'budget-boss', name: 'Budget Boss', emoji: '👑', desc: 'Stay under budget 3 months in a row', progress: 2, total: 3, earned: false, rarity: 'Rare', color: '#8B5CF6', pts: 500 },
  { id: 'decision-maker', name: 'Decision Maker', emoji: '🎯', desc: 'Make 10 financial decisions', progress: 4, total: 10, earned: false, rarity: 'Common', color: '#4F46E5', pts: 150 },
  { id: 'debt-destroyer', name: 'Debt Destroyer', emoji: '💥', desc: 'Pay off any debt completely', progress: 0, total: 1, earned: false, rarity: 'Epic', color: '#EF4444', pts: 1000 },
  { id: 'savings-streak', name: 'Savings Streak', emoji: '🔥', desc: 'Save 25%+ of income for 3 months', progress: 3, total: 3, earned: true, rarity: 'Rare', color: '#F59E0B', pts: 500 },
  { id: 'tax-ninja', name: 'Tax Ninja', emoji: '🥷', desc: 'Max out all tax deductions', progress: 0, total: 1, earned: false, rarity: 'Legendary', color: '#0EA5E9', pts: 2000 },
  { id: 'goal-getter', name: 'Goal Getter', emoji: '🏆', desc: 'Complete any financial goal', progress: 1, total: 1, earned: true, rarity: 'Rare', color: '#E11D48', pts: 750 },
  { id: 'early-bird', name: 'Early Bird', emoji: '🐦', desc: 'Pay all bills 5+ days early', progress: 3, total: 5, earned: false, rarity: 'Common', color: '#059669', pts: 100 },
]

const rarityColors = { Common: '#94A3B8', Rare: '#8B5CF6', Epic: '#F59E0B', Legendary: '#EF4444' }

/* ─── Flippable Card Wrapper ─── */
const cardStyle = {
  minWidth: 'calc(100% - 36px)',
  scrollSnapAlign: 'center',
  height: 'clamp(500px, 68vh, 600px)',
  perspective: 1200,
  borderRadius: 32,
}

const faceBase = {
  position: 'absolute',
  width: '100%',
  height: '100%',
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
  borderRadius: 32,
  padding: '14px',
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
        transition={{ duration: 0.7, type: 'spring', stiffness: 200, damping: 24 }}
        style={{ width: '100%', height: '100%', position: 'relative', transformStyle: 'preserve-3d', cursor: 'pointer' }}
      >
        {/* Front */}
        <div style={{ ...faceBase, background: '#FFFFFF', color: '#0F172A' }}>
          <div style={{
            background: bg,
            borderRadius: 24,
            border: '1px solid rgba(0,0,0,0.12)',
            padding: '16px 14px 12px',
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
            borderRadius: 24,
            border: '1px solid rgba(0,0,0,0.12)',
            padding: '16px 14px 12px',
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

function CompactCircleIcon({ emoji, label, subtext, color, earned, progress = 0, total = 1, onClick }) {
  const percent = total > 0 ? Math.min(100, Math.max(0, (progress / total) * 100)) : 100;
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <motion.div
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        cursor: 'pointer', opacity: earned ? 1 : 0.6,
        width: 80, flexShrink: 0
      }}
    >
      <div style={{ position: 'relative', width: 68, height: 68 }}>
        <svg width="68" height="68" viewBox="0 0 68 68" style={{ transform: 'rotate(-90deg)', filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.1))' }}>
          {/* Track Background */}
          <circle 
            cx="34" cy="34" r="28" 
            fill={earned ? `${color}22` : '#F1F5F9'} 
            stroke={earned ? `${color}44` : '#E2E8F0'} 
            strokeWidth="5" 
          />
          {/* Activity Ring */}
          <circle 
            cx="34" cy="34" r="28" 
            fill="none" 
            stroke={earned ? color : (percent > 0 ? color : 'transparent')} 
            strokeWidth="5" 
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease-out' }}
          />
        </svg>
        
        {/* Emoji Content */}
        <div style={{ 
          position: 'absolute', inset: 0, 
          display: 'flex', alignItems: 'center', justifyContent: 'center', 
          fontSize: 28, 
          filter: earned ? `drop-shadow(0 0 8px ${color}66)` : 'none' 
        }}>
          {emoji}
        </div>

        {/* Checkmark Badge */}
        {earned && (
          <div style={{ position: 'absolute', bottom: -2, right: -2, background: color, color: '#FFF', borderRadius: '50%', padding: 2, border: '2px solid #FFF', zIndex: 2 }}>
            <CheckCircle2 size={12} strokeWidth={4} />
          </div>
        )}
      </div>
      <div style={{ textAlign: 'center', minHeight: 32 }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: '#0F172A', lineHeight: 1.1 }}>{label}</div>
        <div style={{ fontSize: 10, color: earned ? color : '#64748B', fontWeight: 700, marginTop: 4 }}>{subtext}</div>
      </div>
    </motion.div>
  )
}

export default function Rewards() {
  const navigate = useNavigate()

  return (
    <Page paddingTop={100} bg="var(--bg-2)">
      <motion.div variants={stagger.container} initial="hidden" animate="show">

      {/* ─── Hero Swipeable Deck ─── */}
      <motion.div variants={stagger.item} style={{ marginBottom: 26, minHeight: 'calc(100svh - 300px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <ScrollRow gap={16} style={{ paddingBottom: 12 }}>

          {/* ═══ Card 1: Level & Points ═══ */}
          <FlipCard
            bg="linear-gradient(165deg, #FFFBEB 0%, #FEF3C7 100%)"
            front={
              <>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: 1.5, background: 'rgba(255,255,255,0.5)', padding: '10px 18px', borderRadius: 100 }}>
                    Gold Status
                  </div>
                  <div style={{ position: 'relative', width: 44, height: 44, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'none' }}>
                    <Crown size={18} color="#D97706" strokeWidth={2.5} />
                  </div>
                </div>

                {/* Hero Content */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  {/* Credit Card */}
                  <div style={{
                    background: 'linear-gradient(135deg, #FFB347 0%, #D97706 50%, #92400E 100%)',
                    borderRadius: 16, padding: '16px 20px', position: 'relative', overflow: 'hidden',
                    marginBottom: 16, boxShadow: '0 12px 32px -8px rgba(217, 119, 6, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.4)',
                    aspectRatio: '1.586 / 1', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                  }}>
                    {/* Metallic/Holographic overlays */}
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(105deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.4) 40%, rgba(255,255,255,0) 50%)', pointerEvents: 'none' }} />
                    <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 2px, transparent 2px, transparent 10px)', transform: 'rotate(20deg)', pointerEvents: 'none' }} />
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 2 }}>
                      <div style={{ fontSize: 13, fontWeight: 900, color: '#451A03', letterSpacing: 2, textShadow: '0 1px 1px rgba(255,255,255,0.3)' }}>COMMAND</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, opacity: 0.8, color: '#451A03' }}>
                        <span style={{ fontSize: 10, fontWeight: 800, fontStyle: 'italic', letterSpacing: 0.5 }}>GOLD</span>
                      </div>
                    </div>

                    <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
                      <div style={{ width: 38, height: 28, background: 'linear-gradient(135deg, #FCD34D 0%, #D97706 100%)', borderRadius: 4, position: 'relative', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.2)', boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.5)' }}>
                        <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, background: 'rgba(0,0,0,0.15)' }} />
                        <div style={{ position: 'absolute', left: '30%', top: 0, bottom: 0, width: 1, background: 'rgba(0,0,0,0.15)' }} />
                        <div style={{ position: 'absolute', right: '30%', top: 0, bottom: 0, width: 1, background: 'rgba(0,0,0,0.15)' }} />
                        <div style={{ position: 'absolute', left: '50%', top: '20%', bottom: '20%', width: 14, transform: 'translateX(-50%)', borderRadius: 10, border: '1px solid rgba(0,0,0,0.1)' }} />
                      </div>
                      <Wifi size={24} color="#451A03" style={{ transform: 'rotate(90deg)', opacity: 0.7 }} />
                    </div>

                    <div style={{ position: 'relative', zIndex: 2, marginTop: 'auto' }}>
                      <div style={{ fontSize: 18, fontFamily: type.mono, fontWeight: 700, color: '#451A03', letterSpacing: 3, marginBottom: 8, textShadow: '0 1px 1px rgba(255,255,255,0.3)' }}>
                        •••• •••• •••• 7821
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: '#451A03', opacity: 0.9, letterSpacing: 1.5, textShadow: '0 1px 1px rgba(255,255,255,0.3)' }}>ANKUR GARG</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div style={{ fontSize: 8, fontWeight: 700, color: '#451A03', opacity: 0.6, lineHeight: 1.1, textAlign: 'right' }}>VALID<br/>THRU</div>
                          <div style={{ fontSize: 13, fontFamily: type.mono, fontWeight: 700, color: '#451A03', textShadow: '0 1px 1px rgba(255,255,255,0.3)' }}>09/29</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>Total Points</div>
                      <h4 style={{ fontSize: 44, fontWeight: 900, color: '#0F172A', letterSpacing: -1.5, lineHeight: 1, fontFamily: type.mono }}>1,850</h4>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#D97706' }}>150 to Platinum</span>
                  </div>

                  {/* Progress to Platinum */}
                  <div style={{ marginTop: 10, marginBottom: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#64748B' }}>Gold → Platinum</span>
                      <span style={{ fontSize: 11, fontWeight: 800, color: '#D97706' }}>92%</span>
                    </div>
                    <Bar value={92} max={100} color="#D97706" h={8} />
                  </div>

                </div>

                {/* Callout + CTA */}
                <div style={{ marginTop: 'auto' }}>
                  <div style={{ display: 'inline-flex', marginBottom: 12, maxWidth: '100%' }}>
                    <div style={{ background: '#FEF08A', border: '2px solid #0F172A', borderRadius: 14, padding: '9px 14px', fontSize: 13, fontWeight: 800, color: '#0F172A', boxShadow: 'none', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      🏆 3 milestones earned
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate('/advisor', { state: { activeItem: { id: 'gold-status', title: 'Gold — 1,850 Points', subtitle: '150 to Platinum (92%). 3 milestones earned. Platinum unlocks 2% cashback, lounge access, ₹5k voucher & fee waiver.', color: '#D97706', icon: Crown, benefit: '150 to Platinum', context: "I'm a Gold member with 1,850 points, 150 away from Platinum. What's the fastest way to reach Platinum and what benefits do I unlock?" } } }) }}
                    style={{ width: '100%', padding: '16px 20px', borderRadius: 28, background: '#0F172A', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: 'none', cursor: 'pointer', boxShadow: 'none' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: -0.5 }}>View Card</span>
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
                {/* Back: Platinum Benefits Preview */}
                <div style={{ marginBottom: 16 }}>
                  <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: -0.8 }}>Platinum Unlocks</span>
                  <p style={{ fontSize: 12, color: '#64748B', fontWeight: 600, marginTop: 4 }}>The good stuff you unlock at 2,000 pts</p>
                </div>

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    { label: '2% Flat Cashback', detail: 'On literally everything', color: '#4F46E5', value: '~₹6k/yr back' },
                    { label: 'Lounge Access', detail: 'Domestic + International — flex', color: '#0EA5E9', value: '8 visits/yr' },
                    { label: 'AI Concierge', detail: 'Priority money advice, 24/7', color: '#8B5CF6', value: 'VIP access' },
                    { label: '₹5,000 Voucher', detail: 'Amazon or Flipkart — your pick', color: '#10B981', value: 'On upgrade' },
                    { label: 'Fee Waiver', detail: 'Annual card fee? Gone.', color: '#F59E0B', value: '₹2,500 saved' },
                  ].map((b, i) => (
                    <div key={i} style={{ padding: '10px 12px', background: 'rgba(255,255,255,0.5)', borderRadius: 14 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flex: 1 }}>
                          <div style={{ width: 8, height: 8, borderRadius: 4, background: b.color, flexShrink: 0 }} />
                          <span style={{ fontSize: 13, fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.label}</span>
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 700, color: b.color, whiteSpace: 'nowrap', flexShrink: 0, marginLeft: 8 }}>{b.value}</span>
                      </div>
                      <div style={{ fontSize: 11, color: '#64748B', fontWeight: 600, marginTop: 3 }}>{b.detail}</div>
                    </div>
                  ))}
                </div>

                <div style={{ padding: 14, background: '#ECFDF5', borderRadius: 14, marginTop: 'auto', fontSize: 13, fontWeight: 700, color: '#065F46', lineHeight: 1.4 }}>
                  ✨ Total Platinum value: ~₹13.5k/yr. Yeah, it\'s worth the grind.
                </div>
              </>
            }
          />

          {/* ═══ Card 2: Active Challenges ═══ */}
          <FlipCard
            bg="linear-gradient(165deg, #EEF2FF 0%, #E0E7FF 100%)"
            front={
              <>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: 1.5, background: 'rgba(255,255,255,0.5)', padding: '10px 18px', borderRadius: 100 }}>
                    Challenges
                  </div>
                    <div style={{ fontSize: 10, fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 4, opacity: 0.6, marginTop: 10 }}>
                      <span>Flip</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
                    </div>
                  </div>

                {/* Hero Content */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Active Quests</div>
                  <h4 style={{ fontSize: 44, fontWeight: 900, color: '#0F172A', marginBottom: 16, letterSpacing: -1.5, lineHeight: 1.0, fontFamily: type.display }}>
                    3 Active
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      { label: 'No Spend Week', progress: 71, color: '#F59E0B', pts: '+500', status: '5/7 days' },
                      { label: 'Credit Builder', progress: 40, color: '#8B5CF6', pts: 'Score+', status: 'Pay early' },
                      { label: 'SIP Streak', progress: 50, color: '#4F46E5', pts: '+200', status: '6/12 mo' },
                    ].map((c, i) => (
                      <div key={i}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 3, color: '#0F172A' }}>
                          <span>{c.label}</span>
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                            <span style={{ fontSize: 10, fontWeight: 700, color: c.color }}>{c.pts}</span>
                            <span style={{ color: '#64748B', fontWeight: 600 }}>{c.status}</span>
                          </div>
                        </div>
                        <Bar value={c.progress} max={100} color={c.color} h={6} delay={i * 0.1} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Callout + CTA */}
                <div style={{ marginTop: 'auto' }}>
                  <div style={{ display: 'inline-flex', marginBottom: 12, maxWidth: '100%' }}>
                    <div style={{ background: '#FEF08A', border: '2px solid #0F172A', borderRadius: 14, padding: '9px 14px', fontSize: 13, fontWeight: 800, color: '#0F172A', boxShadow: 'none', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      ⚡ 700 pts available
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate('/advisor', { state: { activeItem: { id: 'challenges', title: '3 Challenges — 700 Points', subtitle: 'No Spend Week 5/7, Credit Builder (pay early), SIP Streak 6/12 mo. Complete all for instant Platinum upgrade.', color: '#4F46E5', icon: Zap, benefit: '⚡ 700 pts', context: "I have 3 active challenges: No Spend Week (5/7 done), Credit Builder (pay early), and SIP Streak (6/12 months). Help me complete them all for 700 bonus points." } } }) }}
                    style={{ width: '100%', padding: '16px 20px', borderRadius: 28, background: '#0F172A', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: 'none', cursor: 'pointer', boxShadow: 'none' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: -0.5 }}>Complete All</span>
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
                {/* Back: Challenge Details */}
                <div style={{ marginBottom: 16 }}>
                  <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: -0.8 }}>Challenge Details</span>
                  <p style={{ fontSize: 12, color: '#64748B', fontWeight: 600, marginTop: 4 }}>How to win + what you get</p>
                </div>

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    { label: 'No Spend Week', reward: '500 pts', progress: 71, color: '#F59E0B', tip: 'Meal prep Sunday — dodge Swiggy for 2 more days. Your wallet will love you.', rule: 'Zero discretionary spends for 7 days' },
                    { label: 'Credit Builder', reward: 'Score +20', progress: 40, color: '#8B5CF6', tip: 'Pay HDFC card ₹12k by Mar 10. Your credit score goes brrr.', rule: 'Pay any card bill 10+ days before due date' },
                    { label: 'SIP Streak', reward: '200 pts', progress: 50, color: '#4F46E5', tip: 'Keep Mar SIP on auto. 6 more months and this one\'s in the bag.', rule: '12 consecutive months of SIP without pause' },
                  ].map((c, i) => (
                    <div key={i} style={{ padding: '10px 12px', background: 'rgba(255,255,255,0.5)', borderRadius: 14 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 8, height: 8, borderRadius: 4, background: c.color }} />
                          <span style={{ fontSize: 14, fontWeight: 800 }}>{c.label}</span>
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 800, color: c.color }}>{c.reward}</span>
                      </div>
                      <Bar value={c.progress} max={100} color={c.color} h={5} delay={i * 0.1} />
                      <div style={{ fontSize: 11, color: '#64748B', fontWeight: 600, marginTop: 4 }}>{c.rule}</div>
                      <div style={{ fontSize: 11, color: '#0F172A', fontWeight: 700, marginTop: 3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>💡 {c.tip}</div>
                    </div>
                  ))}
                </div>

                <div style={{ padding: 14, background: '#EEF2FF', borderRadius: 14, marginTop: 'auto', fontSize: 13, fontWeight: 700, color: '#312E81', lineHeight: 1.4 }}>
                  🎯 All 3 done = 700 pts = instant Platinum. Let\'s go.
                </div>
              </>
            }
          />

          {/* ═══ Card 3: Rewards Summary ═══ */}
          <FlipCard
            bg="linear-gradient(165deg, #ECFDF5 0%, #D1FAE5 100%)"
            front={
              <>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: 1.5, background: 'rgba(255,255,255,0.5)', padding: '10px 18px', borderRadius: 100 }}>
                    Rewards Earned
                  </div>
                    <div style={{ fontSize: 10, fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 4, opacity: 0.6, marginTop: 10 }}>
                      <span>Flip</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
                    </div>
                  </div>

                {/* Hero Content */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Cashback & Perks This Year</div>
                  <h4 style={{ fontSize: 44, fontWeight: 900, color: '#0F172A', marginBottom: 16, letterSpacing: -1.5, lineHeight: 1.0, fontFamily: type.mono }}>
                    ₹8,240
                  </h4>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#10B981', marginBottom: 16 }}>
                    Saved across cards & offers
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      { label: 'Card Cashback', amount: '₹4,120', pct: 50, color: '#4F46E5' },
                      { label: 'Offer Savings', amount: '₹2,300', pct: 28, color: '#10B981' },
                      { label: 'Points Redeemed', amount: '₹1,200', pct: 15, color: '#F59E0B' },
                      { label: 'Fee Waivers', amount: '₹620', pct: 7, color: '#0EA5E9' },
                    ].map((r, i) => (
                      <div key={i}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 3, color: '#0F172A' }}>
                          <span>{r.label}</span>
                          <span style={{ color: r.color }}>{r.amount}</span>
                        </div>
                        <Bar value={r.pct} max={100} color={r.color} h={5} delay={i * 0.1} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Callout + CTA */}
                <div style={{ marginTop: 'auto' }}>
                  <div style={{ display: 'inline-flex', marginBottom: 12, maxWidth: '100%' }}>
                    <div style={{ background: '#FEF08A', border: '2px solid #0F172A', borderRadius: 14, padding: '9px 14px', fontSize: 13, fontWeight: 800, color: '#0F172A', boxShadow: 'none', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      💰 ₹4.2k more possible this year
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate('/advisor', { state: { activeItem: { id: 'rewards-earned', title: 'Rewards — ₹8,240 Earned', subtitle: 'Cashback ₹4,120, offers ₹2,300, points ₹1,200, fee waivers ₹620. ₹4.2k more possible this year.', color: '#10B981', icon: Trophy, benefit: '+₹4.2k Possible', context: "I've earned ₹8,240 in cashback & perks this year. How can I maximize my rewards across my 3 credit cards and available offers?" } } }) }}
                    style={{ width: '100%', padding: '16px 20px', borderRadius: 28, background: '#0F172A', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: 'none', cursor: 'pointer', boxShadow: 'none' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: -0.5 }}>Maximize</span>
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
                {/* Back: Optimization Tips */}
                <div style={{ marginBottom: 16 }}>
                  <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: -0.8 }}>Maximize Rewards</span>
                  <p style={{ fontSize: 12, color: '#64748B', fontWeight: 600, marginTop: 4 }}>Use the right card for the right thing</p>
                </div>

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    { card: 'HDFC Regalia', tip: 'Dining & travel only — 4x points go brr', current: '₹2.1k earned', potential: '+₹1.8k', color: '#4F46E5' },
                    { card: 'Amazon ICICI', tip: 'Every Amazon order here — 5% back', current: '₹1.4k earned', potential: '+₹900', color: '#F59E0B' },
                    { card: 'SBI SimplyCLICK', tip: 'Online shopping = 2.5% cashback', current: '₹620 earned', potential: '+₹1.5k', color: '#10B981' },
                  ].map((c, i) => (
                    <div key={i} style={{ padding: '10px 12px', background: 'rgba(255,255,255,0.5)', borderRadius: 14 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 8, height: 8, borderRadius: 4, background: c.color }} />
                          <span style={{ fontSize: 14, fontWeight: 800 }}>{c.card}</span>
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 800, color: '#10B981' }}>{c.potential}</span>
                      </div>
                      <div style={{ fontSize: 11, color: '#64748B', fontWeight: 600, marginTop: 2 }}>{c.tip}</div>
                      <div style={{ fontSize: 11, color: '#64748B', fontWeight: 600, marginTop: 2 }}>{c.current}</div>
                    </div>
                  ))}
                </div>

                <div style={{ padding: 14, background: '#ECFDF5', borderRadius: 14, marginTop: 'auto', fontSize: 13, fontWeight: 700, color: '#065F46', lineHeight: 1.4 }}>
                  💡 Switch grocery to Regalia = ₹200/mo in bonus points. Free money.
                </div>
              </>
            }
          />

        </ScrollRow>
      </motion.div>

      {/* ─── Milestones (Compact List) ─── */}
      <motion.div variants={stagger.item} style={{ marginTop: 28 }}>
        <SectionLabel>Milestones & Badges</SectionLabel>
        
        <div style={{ background: '#F8FAFC', borderRadius: 20, padding: '20px 0', marginTop: 16 }}>
          <ScrollRow gap={16}>
            <div style={{ width: 8 }} /> {/* Padding Start */}
            
            {/* Badges mapped as compact circles */}
            {badges.map((b) => (
              <CompactCircleIcon
                key={b.id}
                emoji={b.emoji}
                color={b.color || rarityColors[b.rarity] || '#8B5CF6'}
                label={b.name}
                subtext={b.earned ? 'Earned' : `${b.progress}/${b.total}`}
                earned={b.earned}
                progress={b.progress}
                total={b.total}
                onClick={() => {}} // Could open a modal later
              />
            ))}

            {/* Divider between Badges & Milestones */}
            <div style={{ width: 1, backgroundColor: '#E2E8F0', height: 60, margin: '14px 8px' }} />

            {/* Milestones mapped as compact circles */}
            {milestones.map((m) => (
              <CompactCircleIcon
                key={m.id}
                emoji={m.emoji || "🏆"}
                color={m.color || "#10B981"}
                label={m.name}
                subtext={m.date}
                earned={m.earned}
                progress={m.earned ? 1 : 0}
                total={1}
                onClick={() => {}}
              />
            ))}
            
            <div style={{ width: 8 }} /> {/* Padding End */}
          </ScrollRow>
        </div>

        {/* Total Points from Badges */}
        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <FinancialStatTile
            label="Badges Earned"
            value={`${badges.filter(b => b.earned).reduce((s, b) => s + b.pts, 0)} pts`}
            theme="gold"
          />
          <FinancialStatTile
            label="Available"
            value={`${badges.filter(b => !b.earned).reduce((s, b) => s + b.pts, 0)} pts`}
            theme="info"
          />
        </div>
      </motion.div>

      {/* ─── Quick Actions ─── */}
      <motion.div variants={stagger.item} style={{ marginTop: 28 }}>
        <SectionLabel>Earn More Points</SectionLabel>

        <ScrollRow gap={12} style={{ paddingBottom: 12 }}>
          {[
            { label: 'Refer a friend', pts: '+300 pts', color: '#4F46E5', subtitle: 'Takes 2 mins.', impact: 'Easy 300 points', query: "How does the referral program work? I want to refer a friend and earn 300 points.", visual: <div style={{ display: 'flex', gap: 6, margin: '8px 0', paddingLeft: 8 }}>{[...Array(5)].map((_,i) => <div key={i} style={{ width: 32, height: 32, borderRadius: '50%', background: i===0?'#4F46E5':'#E0E7FF', border: '3px solid #FFF', marginLeft: -12, zIndex: 5-i, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', fontSize: 12, fontWeight: 800 }}>{i===0?'+':''}</div>)}</div> },
            { label: 'Update your KYC', pts: '+100 pts', color: '#10B981', subtitle: 'Avoid account limits.', impact: 'Unlocks ₹50k+ txns', query: "I need to update my KYC. Walk me through the process and confirm the 100 points reward.", visual: <div style={{ padding: '8px 0', width: '100%' }}><Bar value={40} max={100} color="#10B981" track="rgba(16, 185, 129, 0.15)" h={12} /></div> },
            { label: 'Link bank account', pts: '+150 pts', color: '#F59E0B', subtitle: 'Enable magic tracking.', impact: 'Zero manual entry', query: "I want to link my bank account for auto-tracking. What do I earn and how safe is it?", visual: <div style={{ display: 'flex', gap: 8, margin: '12px 0', alignItems: 'center', width: '100%' }}><div style={{ width: 14, height: 14, borderRadius: '50%', background: '#F59E0B' }}/><div style={{ flex: 1, height: 4, background: 'rgba(245, 158, 11, 0.3)' }}/><div style={{ width: 14, height: 14, borderRadius: '50%', background: '#F59E0B' }}/></div> },
          ].map((action, i) => (
            <ActionCard
              key={i}
              iconColor={action.color}
              title={action.label}
              subtitle={action.subtitle}
              visual={action.visual}
              impact={action.impact}
              rightColor={action.color}
              onClick={() => navigate('/advisor', { state: { initialQuery: action.query } })}
            />
          ))}
        </ScrollRow>
      </motion.div>

      </motion.div>
    </Page>
  )
}
