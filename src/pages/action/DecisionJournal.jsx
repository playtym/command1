import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { BookOpen, CheckCircle2, Clock, ArrowRight } from 'lucide-react'
import { stagger } from '../../components/UI'
import { getJSON } from '../../utils/storage'

/* ─── Decision Journal Component ─── */
export default function DecisionJournal({ compact = false }) {
  const navigate = useNavigate()
  const [decisions, setDecisions] = useState([])
  
  useEffect(() => {
    try {
      const stored = getJSON('command_decisions', [])
      setDecisions(stored.slice(0, 5))
    } catch {}
  }, [])

  if (decisions.length === 0) return null

  const formatDate = (iso) => {
    const d = new Date(iso)
    return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })
  }

  return (
    <motion.div variants={stagger.item} style={{ marginBottom: 0 }}>
      {!compact && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <BookOpen size={14} color="#7C2D12" />
          <span style={{ fontSize: 11, fontWeight: 800, color: '#7C2D12', textTransform: 'uppercase', letterSpacing: 1.5 }}>
            Your Decision Journal
          </span>
        </div>
      )}
      <div style={{ background: 'rgba(255,255,255,0.9)', borderRadius: 16, padding: 4, border: '1px solid rgba(15,23,42,0.12)', overflow: 'hidden' }}>
        {decisions.map((d, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '14px 16px',
            borderBottom: i < decisions.length - 1 ? '1px solid rgba(15,23,42,0.1)' : 'none',
          }}>
            <motion.div
              initial={compact ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0.85 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2, delay: compact ? 0 : i * 0.03 }}
              style={{
                width: 34, height: 34, borderRadius: 10,
                background: d.choice === 'B' ? '#0F172A' : '#E2E8F0',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}
            >
              {d.choice === 'B' 
                ? <CheckCircle2 size={16} color="#FFFFFF" />
                : <Clock size={16} color="#475569" />
              }
            </motion.div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {d.choice === 'B' ? `Chose ${d.choiceLabel}` : `Kept ${d.choiceLabel}`}
              </div>
              <div style={{ fontSize: 11, color: '#64748B', fontWeight: 500, marginTop: 2 }}>
                {d.title}
              </div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: d.choice === 'B' ? '#166534' : '#475569' }}>{d.impact}</div>
              <div style={{ fontSize: 10, color: '#94A3B8', fontWeight: 500 }}>{formatDate(d.date)}</div>
            </div>
          </div>
        ))}
      </div>
      {decisions.length >= 3 && (
        <button
          onClick={() => navigate('/journal')}
          style={{
            width: '100%', padding: '12px', marginTop: 8, borderRadius: 14,
            background: '#0F172A', border: '1px solid rgba(15,23,42,0.12)', cursor: 'pointer',
            fontSize: 13, fontWeight: 800, color: '#FFFFFF',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
          }}
        >
          View Full Journal <ArrowRight size={14} />
        </button>
      )}
    </motion.div>
  )
}
