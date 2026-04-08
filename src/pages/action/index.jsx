import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Bell, Flame } from 'lucide-react'
import { Page, ScrollRow, SectionLabel, ActionCard, stagger } from '../../components/UI'
import { actions } from '../../data/actionCards'
import { notifications } from '../../data/notifications'
import SwipeCard from './SwipeCard'
import NotificationPanel from './NotificationPanel'
import { getString, setString } from '../../utils/storage'
import { useRoutePrefetch } from '../../hooks/useRoutePrefetch'

function estimateImpactValue(action) {
  const raw = action?.impact || ''
  const match = raw.match(/₹\s*([\d.]+)\s*([kKlL])?/)
  if (!match) return 0

  const base = Number.parseFloat(match[1])
  if (Number.isNaN(base)) return 0

  const unit = (match[2] || '').toLowerCase()
  let value = base
  if (unit === 'k') value *= 1000
  if (unit === 'l') value *= 100000
  if (/\/(mo|month)/i.test(raw)) value *= 12

  return Math.round(value)
}

function formatINR(value) {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.max(0, Math.round(value)))
}

function formatCompactK(value) {
  const safe = Math.max(0, Math.round(value))
  if (safe < 1000) return `${safe}`
  return `${Math.round(safe / 1000)}K`
}

function sumImpactValues(items) {
  return items.reduce((sum, item) => sum + estimateImpactValue(item), 0)
}

const seededDiscardIds = ['insurance-review', 'tax-nps']
const seededSwipedCount = 3
const seededSwipedActions = actions.slice(0, seededSwipedCount)
const seededAcceptedActions = seededSwipedActions.filter((a) => !seededDiscardIds.includes(a.id))

export default function Action() {
  const navigate = useNavigate()
  const prefetch = useRoutePrefetch()
  const type = {
    display: 'var(--font-display)',
    body: 'var(--font-body)',
    mono: 'var(--font-mono)',
  }
  const editorial = {
    paper: '#F7F7F3',
    ink: '#0F172A',
    accent: '#3157FF',
    successCanvas: '#39D353',
  }
  const [showNotifs, setShowNotifs] = useState(false)
  const [discardedActions, setDiscardedActions] = useState(() => actions.filter((a) => seededDiscardIds.includes(a.id)))
  const [discardedLoss, setDiscardedLoss] = useState(() => actions
    .filter((a) => seededDiscardIds.includes(a.id))
    .reduce((sum, action) => sum + estimateImpactValue(action), 0))
  const [acceptedActions, setAcceptedActions] = useState(() => seededAcceptedActions)
  const [showCheckin, setShowCheckin] = useState(() => {
    try {
      const last = getString('command_checkin_date', '')
      const today = new Date().toDateString()
      if (last !== today) {
        setString('command_checkin_date', today)
        return true
      }
      return false
    } catch { return false }
  })

  useEffect(() => {
    if (showCheckin) {
      const t = setTimeout(() => setShowCheckin(false), 4000)
      return () => clearTimeout(t)
    }
  }, [showCheckin])

  useEffect(() => {
    prefetch(['/advisor', '/notifications', '/journal'])
  }, [prefetch])

  const handleAskAI = (action) => {
    navigate('/advisor', { state: { 
      activeItem: action,
      context: 'actions',
      allItems: actions 
    }})
  }

  const [currentCard, setCurrentCard] = useState(() => Math.min(seededSwipedCount, actions.length))
  const [exitDirection, setExitDirection] = useState(0)

  const handleSwipe = useCallback((dir, action) => {
    setExitDirection(dir)
    setTimeout(() => {
      if (dir > 0) {
        setAcceptedActions((prev) => [...prev, action])
        handleAskAI(action)
      } else {
        const impactValue = estimateImpactValue(action)
        setDiscardedActions((prev) => [...prev, action])
        setDiscardedLoss((prev) => prev + impactValue)
      }
      setCurrentCard(prev => prev + 1)
      setExitDirection(0)
    }, 250)
  }, [])

  const remainingActions = actions.slice(currentCard)
  const totalActions = actions.length
  const swipedActions = Math.min(currentCard, totalActions)
  const acceptedValue = sumImpactValues(acceptedActions)
  const pendingValue = sumImpactValues(remainingActions)
  const journalStacks = [
    {
      key: 'discarded',
      title: 'Discarded',
      subtitle: 'Skipped cards',
      tone: {
        border: 'rgba(239,68,68,0.3)',
        bg: 'linear-gradient(160deg, #FEF2F2 0%, #FFF1F2 100%)',
        chip: '#B91C1C',
      },
      items: discardedActions,
      amount: discardedLoss,
      amountLabel: 'Lost',
      visual: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%', padding: '8px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700, color: '#B91C1C' }}>
            <span>Impact Value Lost</span>
          </div>
          <div style={{ background: '#FEE2E2', borderRadius: 8, height: 12, width: '100%', overflow: 'hidden' }}>
             <div style={{ background: '#B91C1C', height: '100%', width: `${Math.min(discardedLoss / 1000, 100)}%` }}></div>
          </div>
        </div>
      )
    },
    {
      key: 'accepted',
      title: 'Accepted',
      subtitle: 'Actioned cards',
      tone: {
        border: 'rgba(34,197,94,0.3)',
        bg: 'linear-gradient(160deg, #ECFDF5 0%, #F0FDF4 100%)',
        chip: '#166534',
      },
      items: acceptedActions,
      amount: acceptedValue,
      amountLabel: 'Saved',
      visual: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%', padding: '8px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700, color: '#166534' }}>
            <span>Impact Value Saved</span>
          </div>
          <div style={{ background: '#D1FAE5', borderRadius: 8, height: 12, width: '100%', overflow: 'hidden' }}>
             <div style={{ background: '#166534', height: '100%', width: `${Math.min(acceptedValue / 1000, 100)}%` }}></div>
          </div>
        </div>
      )
    },
  ]

  return (
    <>
      {/* Main Dashboard */}
      <Page paddingTop={100} bg="var(--bg-2)">
        <motion.div variants={stagger.container} initial="hidden" animate="show" style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
          {/* Compact top controls */}
          <motion.div variants={stagger.item} style={{ position: 'absolute', top: -75, right: 0, zIndex: 100 }}>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('/notifications')}
              style={{
                position: 'relative',
                width: 44, height: 44, borderRadius: 14,
                background: editorial.paper, border: '1px solid rgba(0,0,0,0.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 8px 16px -10px rgba(0,0,0,0.35)',
              }}
            >
              <Bell size={20} color="#0F172A" strokeWidth={2} />
              <div style={{
                position: 'absolute', top: -3, right: -3,
                width: 18, height: 18, borderRadius: 6,
                background: '#0F172A', border: '2px solid #F1F0EA',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 10, fontWeight: 800, color: '#fff',
              }}>
                {notifications.filter(n => n.group === 'urgent').length}
              </div>
            </motion.button>
          </motion.div>

          {/* Daily check-in reward */}
          <AnimatePresence>
            {showCheckin && (
              <motion.div variants={stagger.item}
                initial={{ opacity: 0, y: -10, height: 0 }} animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -10, height: 0 }} transition={{ duration: 0.4 }}
                style={{ order: 5 }}
              >
                <div style={{
                  background: editorial.paper,
                  border: '1px solid rgba(0,0,0,0.08)',
                  borderRadius: 22,
                  padding: '14px',
                  marginBottom: 24,
                  color: editorial.ink,
                  overflow: 'hidden',
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 10,
                    padding: '0 2px',
                  }}>
                    <span style={{ fontSize: 10, fontWeight: 800, opacity: 0.55, letterSpacing: 1, textTransform: 'uppercase' }}>
                      Daily Check-in
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 800, background: '#0F172A', color: '#fff', borderRadius: 999, padding: '5px 10px' }}>
                      +10 pts
                    </span>
                  </div>
                  <div style={{
                    background: editorial.successCanvas,
                    borderRadius: 16,
                    padding: '12px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    position: 'relative',
                    overflow: 'hidden',
                  }}>
                    <div style={{ position: 'absolute', top: -14, right: -6, width: 54, height: 54, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.5)' }} />
                    <div style={{ padding: 7, background: 'rgba(255,255,255,0.92)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Flame size={16} color="#059669" fill="#059669" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 15, fontWeight: 800, color: '#053019' }}>You showed up today.</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: '#065F46', display: 'block', marginTop: 2 }}>Day 18 streak, keep the momentum.</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ─── AI ACTION DECK (Hinge-style Swipeable Stack) ─── */}
          <motion.div variants={stagger.item} style={{ order: 1, marginBottom: 26, minHeight: 'calc(100svh - 300px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
            {remainingActions.length > 0 && (
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                alignItems: 'center',
                gap: 6,
                margin: '0 18px 10px',
                opacity: 0.8,
              }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  borderRadius: 999,
                  border: '1px solid rgba(15,23,42,0.12)',
                  background: 'rgba(255,255,255,0.72)',
                  padding: '5px 10px',
                  fontSize: 9,
                  fontWeight: 800,
                  color: '#334155',
                  textTransform: 'uppercase',
                  letterSpacing: 0.8,
                  backdropFilter: 'blur(6px)',
                  whiteSpace: 'nowrap',
                }}>
                  Focus <span style={{ color: '#0F172A', fontFamily: 'var(--font-mono)' }}>{Math.max(totalActions - swipedActions, 0)} left</span>
                </div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  borderRadius: 999,
                  border: '1px solid rgba(15,23,42,0.12)',
                  background: 'rgba(236,253,245,0.92)',
                  padding: '5px 10px',
                  fontSize: 9,
                  fontWeight: 800,
                  color: '#166534',
                  textTransform: 'uppercase',
                  letterSpacing: 0.8,
                  fontFamily: 'var(--font-mono)',
                  backdropFilter: 'blur(6px)',
                  whiteSpace: 'nowrap',
                }}>
                  Can Save {formatCompactK(pendingValue)}
                </div>
              </div>
            )}
            {/* Card Stack */}
            <div style={{ width: 'calc(100% - 36px)', margin: '0 auto' }}>
              <div style={{ position: 'relative', height: 'clamp(400px, 58vh, 540px)', perspective: 1000 }}>
              <AnimatePresence>
                {remainingActions.slice(0, 3).reverse().map((action, reverseIdx) => {
                  const stackIdx = remainingActions.slice(0, 3).length - 1 - reverseIdx
                  const isTop = stackIdx === 0
                  return (
                    <SwipeCard 
                      key={action.id}
                      action={action}
                      stackIndex={stackIdx}
                      isTop={isTop}
                      onSwipe={(dir) => handleSwipe(dir, action)}
                    />
                  )
                })}
              </AnimatePresence>

              {remainingActions.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    height: '100%', display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center', textAlign: 'center',
                    background: editorial.paper,
                    borderRadius: 28,
                    padding: 40,
                    border: '1px solid rgba(0,0,0,0.08)',
                  }}
                >
                  <h3 style={{ fontSize: 34, fontWeight: 700, color: editorial.ink, marginBottom: 12, letterSpacing: -1.3, lineHeight: 1.05, fontFamily: type.display }}>All caught<br/>up<span style={{ color: editorial.accent }}>.</span></h3>
                  <p style={{ fontSize: 17, color: '#64748B', lineHeight: 1.6, fontWeight: 500, maxWidth: 260 }}>You've reviewed all actions.<br/>Check back later for new insights.</p>
                  <button onClick={() => setCurrentCard(0)} style={{
                    marginTop: 32, background: editorial.accent, color: 'white', border: 'none',
                    padding: '16px 36px', borderRadius: 100, fontSize: 16, fontWeight: 800, cursor: 'pointer',
                    boxShadow: '0 8px 24px rgba(49,87,255,0.3)'
                  }}>
                    Review Again
                  </button>
                </motion.div>
              )}
              </div>
            </div>

            {/* Swipe hint */}
            {remainingActions.length > 0 && (
              <div style={{
                display: 'flex', justifyContent: 'center', marginTop: 12, alignItems: 'center',
                background: editorial.paper, border: '1px solid rgba(0,0,0,0.08)', borderRadius: 16,
                padding: '10px 12px',
              }}>
                <div style={{ display: 'flex', gap: 5 }}>
                  {actions.map((_, i) => (
                    <div key={i} style={{
                      width: i === currentCard ? 24 : 8, height: 8, borderRadius: 4,
                      background: i === currentCard ? '#0F172A' : i < currentCard ? '#BFC8D4' : '#DDE4EC',
                      transition: 'all 0.3s ease',
                    }} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          <motion.div variants={stagger.item} style={{ order: 6, marginTop: 14, marginBottom: 16 }}>
            <SectionLabel color="#3157FF">Your Decision Journal</SectionLabel>
            <ScrollRow gap={12} style={{ paddingBottom: 12 }}>
              {journalStacks.map((stack) => (
                <ActionCard
                  key={stack.key}
                  iconColor={stack.tone.chip}
                  title={`${stack.title} (${stack.items.length})`}
                  subtitle={stack.items.length > 0 ? `${stack.items.slice(-2).map((item) => item.title.replace(/\n/g, ' ')).join(' • ')}` : 'No actions logged yet.'}
                  visual={stack.visual}
                  impact={`${stack.amountLabel}: ₹${formatINR(stack.amount)}`}
                  rightColor={stack.tone.chip}
                  onClick={() => navigate('/journal')}
                />
              ))}

              <ActionCard
                iconColor="#0F172A"
                title="Review Full Journal"
                subtitle="Open the complete decision timeline with rationale and outcomes."
                impact="View Timeline"
                rightColor="#0F172A"
                onClick={() => navigate('/journal')}
              />
            </ScrollRow>
          </motion.div>
        </motion.div>
      </Page>

      {/* Notification Panel Overlay */}
      <NotificationPanel open={showNotifs} onClose={() => setShowNotifs(false)} />
    </>
  )
}
