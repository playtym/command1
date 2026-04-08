import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  BookOpen, CheckCircle2, XCircle, ArrowRight, 
  Filter, TrendingUp, Calendar, Sparkles, ChevronLeft
} from 'lucide-react'
import { Page, stagger, SectionLabel } from '../components/UI'
import { Bar } from '../components/Charts'
import { getJSON } from '../utils/storage'

/* ─── Decision Journal Page ─── */
export default function Journal() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('all') // all, positive, negative

  const decisions = useMemo(() => {
    return getJSON('command_decisions', [])
  }, [])

  const pledges = useMemo(() => {
    return getJSON('command_pledges', {})
  }, [])

  const advisorPledges = useMemo(() => {
    return getJSON('command_advisor_pledges', {})
  }, [])

  // Compute stats
  const stats = useMemo(() => {
    const total = decisions.length
    const positive = decisions.filter(d => d.choice === 'a').length
    const activePledges = Object.keys(pledges).length + Object.keys(advisorPledges).length
    const completedPledges = Object.values(pledges).filter(Boolean).length + Object.values(advisorPledges).filter(Boolean).length
    return { total, positive, negative: total - positive, activePledges, completedPledges }
  }, [decisions, pledges, advisorPledges])

  const filtered = useMemo(() => {
    if (filter === 'positive') return decisions.filter(d => d.choice === 'a')
    if (filter === 'negative') return decisions.filter(d => d.choice === 'b')
    return decisions
  }, [decisions, filter])

  const formatDate = (iso) => {
    const d = new Date(iso)
    const now = new Date()
    const diff = now - d
    if (diff < 3600000) return `${Math.round(diff / 60000)}m ago`
    if (diff < 86400000) return `${Math.round(diff / 3600000)}h ago`
    if (diff < 604800000) return `${Math.round(diff / 86400000)}d ago`
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  }

  return (
    <Page paddingTop={100} bg="var(--bg-2)">
      <motion.div variants={stagger.container} initial="hidden" animate="show">

        {/* ─── Header ─── */}
        <motion.div variants={stagger.item} style={{ marginBottom: 28 }}>
          <button
            onClick={() => navigate(-1)}
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', color: '#64748B', fontSize: 13, fontWeight: 700, marginBottom: 12, padding: 0 }}
          >
            <ChevronLeft size={18} /> Back
          </button>
          <h1 style={{ fontSize: 38, fontWeight: 900, letterSpacing: -1.5, color: '#0F172A', lineHeight: 1.05 }}>
            Decision Journal<span style={{ color: '#8B5CF6' }}>.</span>
          </h1>
          <p style={{ fontSize: 14, color: '#64748B', fontWeight: 600, marginTop: 8 }}>
            Every choice you've made — tracked, measured, owned.
          </p>
        </motion.div>

        {/* ─── Stats Row ─── */}
        <motion.div variants={stagger.item} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 24 }}>
          {[
            { label: 'Decisions', value: stats.total, color: '#4F46E5', icon: BookOpen },
            { label: 'Positive', value: stats.positive, color: '#10B981', icon: CheckCircle2 },
            { label: 'Pledges Done', value: `${stats.completedPledges}/${stats.activePledges}`, color: '#F59E0B', icon: Sparkles },
          ].map((s, i) => (
            <div key={i} style={{
              background: '#FFFFFF', borderRadius: 20, padding: 16, textAlign: 'center',
              boxShadow: '0 4px 12px -4px rgba(0,0,0,0.06)',
              border: '1px solid rgba(0,0,0,0.04)'
            }}>
              <s.icon size={18} color={s.color} style={{ marginBottom: 6 }} />
              <div style={{ fontSize: 28, fontWeight: 900, color: '#0F172A', letterSpacing: -1 }}>{s.value}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: 0.5 }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* ─── Decision Quality Score ─── */}
        <motion.div variants={stagger.item} style={{ marginBottom: 24 }}>
          <div style={{
            background: 'linear-gradient(135deg, #EEF2FF, #E0E7FF)',
            borderRadius: 20, padding: 20,
            border: '1px solid #C7D2FE'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#4F46E5', textTransform: 'uppercase', letterSpacing: 0.8 }}>Decision Quality</div>
                <div style={{ fontSize: 36, fontWeight: 900, color: '#0F172A', letterSpacing: -1 }}>
                  {stats.total > 0 ? Math.round((stats.positive / stats.total) * 100) : 0}%
                </div>
              </div>
              <div style={{
                width: 64, height: 64, borderRadius: 32,
                background: '#4F46E5', color: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 24, fontWeight: 900
              }}>
                {stats.total > 0 ? (stats.positive >= stats.total / 2 ? '🎯' : '💪') : '🆕'}
              </div>
            </div>
            <Bar
              value={stats.total > 0 ? Math.round((stats.positive / stats.total) * 100) : 0}
              max={100} color="#4F46E5" h={8}
            />
            <div style={{ fontSize: 12, fontWeight: 600, color: '#64748B', marginTop: 8 }}>
              {stats.total === 0
                ? 'Start swiping on Action cards to build your decision history!'
                : `${stats.positive} proactive choices out of ${stats.total} total decisions`}
            </div>
          </div>
        </motion.div>

        {/* ─── Filters ─── */}
        <motion.div variants={stagger.item} style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {[
            { key: 'all', label: 'All', count: decisions.length },
            { key: 'positive', label: 'Proactive', count: stats.positive },
            { key: 'negative', label: 'Status Quo', count: stats.negative },
          ].map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              style={{
                flex: 1, padding: '10px 12px', borderRadius: 14, border: 'none', cursor: 'pointer',
                background: filter === f.key ? '#0F172A' : '#F1F5F9',
                color: filter === f.key ? 'white' : '#64748B',
                fontSize: 13, fontWeight: 700, transition: 'all 0.2s',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >
              {f.label} ({f.count})
            </button>
          ))}
        </motion.div>

        {/* ─── Timeline ─── */}
        <motion.div variants={stagger.item}>
          <SectionLabel>Your Choices</SectionLabel>
          {filtered.length === 0 ? (
            <div style={{
              textAlign: 'center', padding: 40,
              background: '#FFFFFF', borderRadius: 20,
              boxShadow: '0 4px 12px -4px rgba(0,0,0,0.06)'
            }}>
              <BookOpen size={40} color="#CBD5E1" style={{ marginBottom: 12 }} />
              <div style={{ fontSize: 16, fontWeight: 800, color: '#334155', marginBottom: 4 }}>No decisions yet</div>
              <div style={{ fontSize: 13, color: '#64748B', fontWeight: 600 }}>
                Swipe on Action cards to start building your journal
              </div>
              <button
                onClick={() => navigate('/')}
                style={{
                  marginTop: 16, padding: '12px 24px', borderRadius: 28,
                  background: '#4F46E5', color: 'white', border: 'none',
                  fontSize: 14, fontWeight: 700, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
              >
                Go to Actions
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {filtered.map((d, i) => (
                <motion.div
                  key={d.id + d.date}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  style={{
                    background: '#FFFFFF', borderRadius: 20, padding: 16,
                    boxShadow: '0 4px 12px -4px rgba(0,0,0,0.06)',
                    border: '1px solid rgba(0,0,0,0.04)',
                    display: 'flex', gap: 14, alignItems: 'flex-start'
                  }}
                >
                  {/* Icon */}
                  <div style={{
                    width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                    background: d.choice === 'a' ? '#ECFDF5' : '#FEF2F2',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {d.choice === 'a'
                      ? <CheckCircle2 size={20} color="#059669" />
                      : <XCircle size={20} color="#DC2626" />}
                  </div>
                  {/* Content */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 800, color: '#0F172A', lineHeight: 1.3, marginBottom: 4 }}>
                      {d.title}
                    </div>
                    <div style={{
                      fontSize: 12, fontWeight: 700,
                      color: d.choice === 'a' ? '#059669' : '#DC2626',
                      marginBottom: 6
                    }}>
                      {d.choiceLabel}
                    </div>
                    {d.impact && (
                      <div style={{
                        display: 'inline-flex', background: '#FEF3C7',
                        padding: '3px 10px', borderRadius: 8,
                        fontSize: 11, fontWeight: 700, color: '#92400E'
                      }}>
                        {d.impact}
                      </div>
                    )}
                  </div>
                  {/* Time */}
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    {formatDate(d.date)}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* ─── Commitment Tracker ─── */}
        {(Object.keys(pledges).length > 0 || Object.keys(advisorPledges).length > 0) && (
          <motion.div variants={stagger.item} style={{ marginTop: 28 }}>
            <SectionLabel color="#059669">Commitment Tracker</SectionLabel>
            <div style={{
              background: 'linear-gradient(135deg, #F0FDF4, #ECFDF5)',
              borderRadius: 20, padding: 20,
              border: '1px solid #BBF7D0'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ fontSize: 24, fontWeight: 900, color: '#0F172A' }}>
                  {stats.completedPledges}/{stats.activePledges}
                </div>
                <div style={{
                  background: '#D1FAE5', padding: '6px 12px', borderRadius: 10,
                  fontSize: 12, fontWeight: 800, color: '#065F46'
                }}>
                  {stats.activePledges > 0 ? Math.round((stats.completedPledges / stats.activePledges) * 100) : 0}% complete
                </div>
              </div>
              <Bar
                value={stats.completedPledges}
                max={Math.max(stats.activePledges, 1)}
                color="#10B981" h={8}
              />
              <div style={{ fontSize: 12, fontWeight: 600, color: '#64748B', marginTop: 8 }}>
                Keep checking off commitments on Spend & Advisor pages
              </div>
            </div>
          </motion.div>
        )}

      </motion.div>
    </Page>
  )
}
