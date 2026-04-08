import { useState } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { X, Check, CheckCircle2 } from 'lucide-react'
import { logDecision } from '../../utils/decisions'
import MoodGlyph, { moodFromSeed } from '../../components/ui/MoodGlyph'

/* ─── Hinge-style Swipe Card ─── */
export default function SwipeCard({ action, stackIndex, isTop, onSwipe }) {
  const [isFlipped, setIsFlipped] = useState(false)
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-200, 0, 200], [-15, 0, 15])
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0.5, 1, 1, 1, 0.5])
  
  // Swipe direction indicators
  const skipOpacity = useTransform(x, [-150, -50, 0], [1, 0.5, 0])
  const actOpacity = useTransform(x, [0, 50, 150], [0, 0.5, 1])

  const handleDragEnd = (_, info) => {
    const threshold = 100
    if (info.offset.x > threshold) {
      onSwipe(1) // right = act
    } else if (info.offset.x < -threshold) {
      onSwipe(-1) // left = skip
    }
  }

  // Stack effect: cards behind are slightly smaller and shifted down
  const scale = 1 - stackIndex * 0.05
  const yOffset = stackIndex * 10
    const stackTilt = [0, -3, 2][stackIndex] || 0
  const zIndex = 10 - stackIndex

    const editorialPalettes = [
        { paper: '#FFFDF7', canvas: '#F5EA63', ink: '#09090B', shell: '#FFFFFF', accent: '#F59E0B' },
        { paper: '#FFFDF7', canvas: '#B8F28E', ink: '#09090B', shell: '#FFFFFF', accent: '#22C55E' },
        { paper: '#FFFDF7', canvas: '#BEE3FF', ink: '#09090B', shell: '#FFFFFF', accent: '#0EA5E9' },
        { paper: '#FFFDF7', canvas: '#D8C7FF', ink: '#09090B', shell: '#FFFFFF', accent: '#8B5CF6' },
        { paper: '#FFFDF7', canvas: '#FFC4A8', ink: '#09090B', shell: '#FFFFFF', accent: '#F97316' },
        { paper: '#FFFDF7', canvas: '#F9B5D0', ink: '#09090B', shell: '#FFFFFF', accent: '#EC4899' },
        { paper: '#FFFDF7', canvas: '#FDE68A', ink: '#09090B', shell: '#FFFFFF', accent: '#D97706' },
        { paper: '#FFFDF7', canvas: '#C7F9E5', ink: '#09090B', shell: '#FFFFFF', accent: '#0F766E' },
      ]
    const paletteSeed = String(action?.id || action?.title || stackIndex)
    const paletteIndex = paletteSeed.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % editorialPalettes.length
    const palette = editorialPalettes[paletteIndex]
    const accentSet = ['#0F172A', '#111827', '#1F2937', '#312E81', '#7C2D12', '#831843', '#78350F', '#134E4A']
    const tintSet = ['#FEFCE8', '#FFFDEB', '#FEF9C3', '#F3F0FF', '#FFF7ED', '#FDF2F8', '#FFFBEB', '#F0FDFA']
    const comparisonAccent = accentSet[paletteIndex % accentSet.length]
    const comparisonTint = tintSet[paletteIndex % tintSet.length]

    const rawTitle = String(action.title || '').replace(/\n/g, ' ').trim()
    const titleLength = rawTitle.replace(/\s+/g, ' ').trim().length
    const titleFontSize = titleLength > 46 ? 'clamp(28px, 7.4vw, 38px)' : 'clamp(34px, 8.7vw, 46px)'
    const displayTitle = rawTitle || action.cta || 'Do it.'
    const mood = moodFromSeed(`${action.title}-${action.id}`)
  
  const handleTap = (e) => {
    if (isTop) {
      setIsFlipped(!isFlipped)
    }
  }

  return (
    <motion.div
      style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '100%',
        zIndex,
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        rotateZ: isTop ? 0 : stackTilt,
        scale,
        cursor: isTop ? 'grab' : 'default',
        perspective: 1000
      }}
      initial={{ scale: 0.95, opacity: 0, y: 40 }}
      animate={{ scale, opacity: 1, y: yOffset }}
      exit={{ 
        x: x.get() > 0 ? 400 : -400,
        rotate: x.get() > 0 ? 20 : -20,
        opacity: 0,
        transition: { duration: 0.3, ease: 'easeOut' }
      }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      whileDrag={{ cursor: 'grabbing' }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      {/* Swipe direction overlays - outside the flipping container */}
      {isTop && (
        <>
          <motion.div style={{
            position: 'absolute', top: 32, left: 32, zIndex: 20,
            opacity: skipOpacity,
            background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.14)',
            borderRadius: 100, padding: '7px 12px',
            display: 'flex', alignItems: 'center', gap: 8,
            pointerEvents: 'none',
            boxShadow: 'none',
          }}>
            <X size={14} color="#334155" strokeWidth={2.5} />
            <span style={{ fontSize: 11, fontWeight: 800, color: '#334155', letterSpacing: 0.6 }}>Skip</span>
          </motion.div>
          <motion.div style={{
            position: 'absolute', top: 32, right: 32, zIndex: 20,
            opacity: actOpacity,
            background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.14)',
            borderRadius: 100, padding: '7px 12px',
            display: 'flex', alignItems: 'center', gap: 8,
            pointerEvents: 'none',
            boxShadow: 'none',
          }}>
            <Check size={14} color="#0F172A" strokeWidth={2.5} />
            <span style={{ fontSize: 11, fontWeight: 800, color: '#0F172A', letterSpacing: 0.6 }}>Explore</span>
          </motion.div>
        </>
      )}

      <motion.div
        onClick={handleTap}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Front Face (Standard View) */}
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            background: palette.shell,
            borderRadius: 32,      
            padding: '14px',
            border: '1px solid rgba(0,0,0,0.12)',
            boxShadow: 'none',
            display: 'flex',
            flexDirection: 'column',
            color: palette.ink,
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, padding: '2px 4px' }}>
            <div style={{ width: 18, height: 18, borderRadius: 999, background: '#FDE68A', display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 800 }}>•</div>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#475569' }}>{String(action.label || 'command').toLowerCase()}</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(15,23,42,0.4)' }} />
            <div style={{ flex: 1, height: 1, background: 'rgba(15,23,42,0.4)' }} />
          </div>

          <div style={{
            background: palette.canvas,
            borderRadius: 24,
            flex: 1,
            border: '1px solid rgba(0,0,0,0.12)',
            padding: '16px 14px 12px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'hidden',
          }}>
            <div>
              <div style={{
                fontSize: titleFontSize,
                lineHeight: 0.95,
                fontWeight: 900,
                letterSpacing: -1.5,
                color: '#09090B',
                textTransform: 'none',
                marginBottom: 8,
              }}>
                {displayTitle}
              </div>
              <div style={{
                fontSize: 15,
                color: '#3F3F46',
                lineHeight: 1.5,
                fontWeight: 650,
                marginBottom: 6,
              }}>
                {action.desc}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10, marginTop: 6 }}>
              <div style={{ width: 170, height: 126, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MoodGlyph mood={mood} size={124} />
              </div>

              <div style={{ textAlign: 'right', flex: 1, minWidth: 0, display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  onClick={(e) => { e.stopPropagation(); onSwipe(1) }}
                  style={{
                    border: 'none',
                    borderRadius: 10,
                    padding: '9px 14px',
                    background: '#09090B',
                    color: '#FFFFFF',
                    fontSize: 12,
                    fontWeight: 800,
                    cursor: 'pointer',
                    letterSpacing: 0.35,
                  }}
                >
                  {action.cta}
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Back Face (Comparison View) */}
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: palette.shell,
            borderRadius: 32,      
            padding: '14px',
            border: '1px solid rgba(0,0,0,0.12)',
            boxShadow: 'none',
            display: 'flex', flexDirection: 'column', 
            color: '#0F172A'
          }}
        >
            {/* ─── Comparison Card Layout ─── */}
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 0 }}>
                {/* Header */}
            <div style={{ textAlign: 'left', marginTop: 0, padding: '8px 10px 10px', borderRadius: 12, background: palette.canvas, marginBottom: 10 }}>
              <div style={{ fontSize: 10, color: '#3F3F46', fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 }}>
                Compare Options
              </div>
              <div style={{ fontSize: 13, color: '#111827', fontWeight: 700 }}>
                        {action.header?.title}
                    </div>
                </div>

                {/* Comparison Table */}
                <div style={{ 
                    display: 'grid', gridTemplateColumns: '1fr 1fr', 
                  border: '1px solid rgba(0,0,0,0.08)', borderRadius: 14, overflow: 'hidden',
                  marginBottom: 12,
                  background: '#FFFEF2',
                }}>
                    {/* Left Column (Current) */}
                  <div style={{ background: '#FFFFFF', padding: '14px 10px' }}>
                        <div style={{ marginBottom: 16, minHeight: 60 }}>
                            <div style={{ fontSize: 10, color: '#64748B', fontWeight: 700, letterSpacing: 0.5, marginBottom: 4 }}>{action.comparison?.left.type}</div>
                            <div style={{ fontSize: 13, fontWeight: 500, color: '#0F172A', lineHeight: 1.3 }}>{action.comparison?.left.name}</div>
                            <div style={{ fontSize: 13, color: '#64748B', lineHeight: 1.3 }}>{action.comparison?.left.subtitle}</div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            {action.comparison?.left.values.map((item, i) => (
                                <div key={i} style={{ height: 38 }}>
                                    <div style={{ fontSize: 11, color: '#64748B', marginBottom: 2 }}>{item.label}</div>
                                    <div style={{ 
                                        fontSize: 14, fontWeight: 500, color: '#0F172A',
                                        textDecoration: item.strike ? 'line-through' : 'none',
                                        opacity: item.strike ? 0.6 : 1
                                    }}>{item.value}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column (Recommended) */}
                    <div style={{ background: comparisonTint, padding: '14px 10px', borderLeft: '1px solid rgba(0,0,0,0.08)' }}>
                        <div style={{ marginBottom: 16, minHeight: 60 }}>
                          <div style={{ fontSize: 10, color: comparisonAccent, fontWeight: 700, letterSpacing: 0.5, marginBottom: 4 }}>OPTION B</div>
                             <div style={{ fontSize: 13, fontWeight: 500, color: '#0F172A', lineHeight: 1.3 }}>{action.comparison?.right.name}</div>
                             <div style={{ fontSize: 13, color: '#64748B', lineHeight: 1.3 }}>{action.comparison?.right.subtitle}</div>
                        </div>
                         <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            {action.comparison?.right.values.map((item, i) => (
                                <div key={i} style={{ height: 38 }}>
                                    <div style={{ fontSize: 11, color: '#64748B', marginBottom: 2, opacity: 0 }}>{item.label}</div>
                                    <div style={{ fontSize: 14, fontWeight: 700, color: comparisonAccent }}>{item.value}</div>
                                    {item.sub && <div style={{ fontSize: 10, color: comparisonAccent }}>{item.sub}</div>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recommendation Box */}
                <div style={{ 
                  border: '1px solid rgba(0,0,0,0.08)', background: '#FFFDEB', 
                  borderRadius: 14, padding: 14, marginBottom: 12,
                    overflow: 'auto', maxHeight: 140
                }}>
                  <div style={{ fontSize: 10, fontWeight: 800, color: '#475569', marginBottom: 10, letterSpacing: 1, textTransform: 'uppercase' }}>
                        WHAT THE DATA SHOWS
                    </div>
                  <ul style={{ margin: 0, paddingLeft: 16, color: '#334155', fontSize: 11, lineHeight: '1.5', fontWeight: 500, listStyle: 'none' }}>
                        {action.recommendation?.points.map((point, i) => (
                      <li key={i} style={{ marginBottom: 8, color: '#334155', display: 'flex', alignItems: 'flex-start' }}>
                        <span style={{ color: comparisonAccent, marginRight: 8, fontSize: 16, lineHeight: 1 }}>•</span>
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Decision Buttons: A vs B */}
                <div style={{
                  marginTop: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  background: '#FFFDEB',
                  borderRadius: 14,
                  padding: 10,
                  border: '1px solid rgba(0,0,0,0.08)',
                  }}>
                  <div style={{ fontSize: 10, fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: 1, textAlign: 'center', marginBottom: 2 }}>
                        Your call — own your decision
                    </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                        <button 
                            onClick={(e) => {
                                e.stopPropagation()
                                logDecision(action, 'B', action.comparison?.right.name || 'Recommended')
                                onSwipe(1)
                            }}
                            style={{ 
                                flex: 1, padding: '14px 12px', borderRadius: 12,
                        background: '#09090B', color: '#FFFFFF',
                              border: '1px solid rgba(15,23,42,0.1)', fontSize: 13, fontWeight: 700, cursor: 'pointer',
                                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                          boxShadow: 'none'
                            }}
                        >
                            <span style={{ fontSize: 10, opacity: 0.74, textTransform: 'uppercase', letterSpacing: 0.5 }}>I choose</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <CheckCircle2 size={14} /> {action.comparison?.right.name?.split(' ').slice(0,2).join(' ') || action.cta}
                            </span>
                        </button>
                        <button 
                            onClick={(e) => {
                                e.stopPropagation()
                                logDecision(action, 'A', action.comparison?.left.name || 'Keep Current')
                                onSwipe(-1)
                            }}
                            style={{ 
                                flex: 1, padding: '14px 12px', borderRadius: 12,
                              background: '#F8FAFC', color: '#334155',
                              border: '1px solid rgba(15,23,42,0.1)', fontSize: 13, fontWeight: 700, cursor: 'pointer',
                                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                            }}
                        >
                            <span style={{ fontSize: 10, opacity: 0.62, textTransform: 'uppercase', letterSpacing: 0.5 }}>I'll keep</span>
                            <span>{action.comparison?.left.name?.split(' ').slice(0,2).join(' ') || 'Current'}</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
