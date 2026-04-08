import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Share2, Sparkles } from 'lucide-react'
import { StoryVisual } from './renderers'

/* ═══════ STORY VIEWER — full-screen immersive overlay with data visuals ═══════ */
export default function StoryViewer({ stories, activeIndex, onClose, onNext, onPrev }) {
  const story = stories[activeIndex]
  const [progress, setProgress] = useState(0)
  const timerRef = useRef(null)
  const navigate = useNavigate()
  const [reactions, setReactions] = useState({})

  // More time for data-rich stories
  useEffect(() => {
    const dur = story.visual ? 10000 : 6000
    setProgress(0)
    const start = Date.now()
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - start
      setProgress(Math.min(elapsed / dur, 1))
      if (elapsed >= dur) {
        clearInterval(timerRef.current)
        onNext()
      }
    }, 30)
    return () => clearInterval(timerRef.current)
  }, [activeIndex])

  // Tap zones: left 30% = prev, right 70% = next
  const handleTap = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    if (x < rect.width * 0.3) {
      onPrev?.()
    } else {
      clearInterval(timerRef.current)
      onNext()
    }
  }

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 0.6 }}
      onDragEnd={(e, info) => {
        if (info.offset.y > 100) onClose()
      }}
      style={{
        position: 'absolute', inset: 0, zIndex: 99999,
        background: '#000',
        display: 'flex', flexDirection: 'column', color: '#fff',
        userSelect: 'none',
        touchAction: 'none',
        overflow: 'hidden'
      }}
    >
      {/* Background Image Layer */}
      {story.image ? (
        <>
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "linear" }}
            style={{
              position: 'absolute', inset: 0,
              backgroundImage: `url(${story.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              zIndex: -2,
            }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: story.overlayColor || 'rgba(0,0,0,0.6)',
            zIndex: -1,
            backdropFilter: 'blur(2px)'
          }} />
        </>
      ) : (
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(160deg, ${story.bg1}, ${story.bg2})`,
          zIndex: -1
        }} />
      )}

      {/* Swipe hint */}
      <div style={{ position: 'absolute', top: 6, left: '50%', transform: 'translateX(-50%)', width: 36, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.3)', zIndex: 1 }} />
      {/* ─── Progress Bars ─── */}
      <div style={{ padding: '14px 10px 0', display: 'flex', gap: 4, zIndex: 1 }}>
        {stories.map((s, i) => (
          <div key={i} style={{ flex: 1, height: 3, background: 'rgba(255,255,255,0.25)', borderRadius: 10, overflow: 'hidden' }}>
            <motion.div
              style={{
                height: '100%', borderRadius: 10, background: '#fff',
                width: i < activeIndex ? '100%' : i === activeIndex ? `${progress * 100}%` : '0%',
              }}
            />
          </div>
        ))}
      </div>

      {/* ─── Header (close + label) ─── */}
      <div style={{ padding: '12px 16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
            {story.emoji}
          </div>
          <div>
            <span style={{ fontSize: 13, fontWeight: 700 }}>{story.title}</span>
            <span style={{ fontSize: 10, opacity: 0.7, display: 'block' }}>{story.label || 'Just now'}</span>
          </div>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onClose() }}
          style={{ background: 'rgba(0,0,0,0.2)', color: '#fff', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <X size={20} strokeWidth={2.5} />
        </button>
      </div>

      {/* ─── Tap Zone + Scrollable Content ─── */}
      <div onClick={handleTap} style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', zIndex: 1 }}>
        <div className="hide-scroll" style={{ flex: 1, overflowY: 'auto', padding: '12px 28px 8px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
            >
              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                style={{ fontSize: 24, fontWeight: 900, marginBottom: 8, letterSpacing: -0.5, lineHeight: 1.2 }}
              >
                "{story.storyTitle}"
              </motion.h2>

              {/* Short insight text */}
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}
                style={{ fontSize: 13, lineHeight: 1.55, fontWeight: 500, opacity: 0.9, maxWidth: 320, marginBottom: 16 }}
              >
                {story.storyText}
              </motion.p>

              {/* ── DATA VISUAL (charts/bars/tables) ── */}
              {story.visual && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                  style={{ width: '100%', marginBottom: 14 }}
                >
                  <StoryVisual visual={story.visual} />
                </motion.div>
              )}

              {/* Save callout */}
              {story.save && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: story.visual ? 0.9 : 0.5 }}
                  style={{
                    padding: '8px 18px', background: 'rgba(255,255,255,0.18)', borderRadius: 100,
                    fontSize: 13, fontWeight: 600, border: '1px solid rgba(255,255,255,0.2)',
                    display: 'flex', alignItems: 'center', gap: 6,
                  }}
                >
                  <span style={{ opacity: 0.7, fontSize: 11 }}>{story.saveLabel || 'Potential'}:</span>
                  <strong style={{ fontFamily: 'var(--mono)', letterSpacing: -0.3 }}>{story.save}</strong>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ─── Bottom: CTA + AI + Reactions ─── */}
      <div style={{ padding: '0 24px 36px' }}>
        {/* Social proof */}
        <div style={{ textAlign: 'center', marginBottom: 10 }}>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: 500 }}>
            127 Command users acted on this insight this week
          </span>
        </div>

        {/* Main CTA */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={(e) => { e.stopPropagation() }}
          style={{
            width: '100%', padding: 16, background: '#fff', color: story.bg2,
            border: 'none', borderRadius: 16, fontSize: 16, fontWeight: 800,
            cursor: 'pointer', boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
          }}
        >
          {story.cta}
        </motion.button>

        {/* AI deeplink + Share */}
        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={(e) => { e.stopPropagation(); onClose(); navigate('/advisor') }}
            style={{
              flex: 1, padding: '12px 16px', background: 'rgba(255,255,255,0.15)',
              color: '#fff', border: '1px solid rgba(255,255,255,0.25)',
              borderRadius: 12, fontSize: 13, fontWeight: 700, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}
          >
            <Sparkles size={16} fill="white" strokeWidth={0} /> Ask AI about this
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={(e) => { e.stopPropagation() }}
            style={{
              padding: '12px 14px', background: 'rgba(255,255,255,0.15)',
              color: '#fff', border: '1px solid rgba(255,255,255,0.25)',
              borderRadius: 12, fontSize: 13, fontWeight: 700, cursor: 'pointer',
            }}
          >
            <Share2 size={18} />
          </motion.button>
        </div>

        {/* Emoji reactions */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 12 }}>
          {[
            { emoji: '🤯', count: 47 },
            { emoji: '💡', count: 128 },
            { emoji: '😱', count: 23 },
            { emoji: '👏', count: 89 },
          ].map(r => {
            const selected = reactions[activeIndex] === r.emoji
            return (
              <motion.button key={r.emoji} whileTap={{ scale: 1.2 }}
                onClick={(e) => {
                  e.stopPropagation()
                  setReactions(prev => ({ ...prev, [activeIndex]: prev[activeIndex] === r.emoji ? null : r.emoji }))
                }}
                style={{
                  background: selected ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
                  border: selected ? '1.5px solid rgba(255,255,255,0.5)' : '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 20, padding: '6px 12px', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 4, color: '#fff',
                }}
              >
                <span style={{ fontSize: 16 }}>{r.emoji}</span>
                <span style={{ fontSize: 10, fontWeight: 600, opacity: 0.8 }}>{selected ? r.count + 1 : r.count}</span>
              </motion.button>
            )
          })}
        </div>
      </div>
    </motion.div>,
    document.getElementById('root')
  )
}
