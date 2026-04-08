import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Mic, MicOff, Wand2, Save, ChevronLeft, FileAudio, CheckCircle2, Trash2 } from 'lucide-react'
import { Page, stagger, SectionLabel } from '../components/UI'
import { getJSON, setJSON } from '../utils/storage'

const NOTES_KEY = 'command_voice_notes'

function createAiSummary(rawText) {
  const cleaned = rawText.replace(/\s+/g, ' ').trim()
  if (!cleaned) {
    return {
      title: '',
      summary: '',
      actionItems: [],
      tags: [],
    }
  }

  const sentences = cleaned
    .split(/(?<=[.!?])\s+/)
    .map((item) => item.trim())
    .filter(Boolean)

  const summary = sentences.slice(0, 2).join(' ')
  const verbs = ['pay', 'review', 'check', 'call', 'invest', 'renew', 'book', 'schedule', 'follow up', 'send']

  const actionItems = sentences
    .filter((line) => verbs.some((verb) => new RegExp(`\\b${verb}\\b`, 'i').test(line)))
    .slice(0, 3)

  const words = cleaned.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean)
  const stopWords = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'from', 'have', 'will', 'your', 'about', 'into', 'after'])
  const freq = words.reduce((acc, word) => {
    if (word.length <= 3 || stopWords.has(word)) return acc
    acc[word] = (acc[word] || 0) + 1
    return acc
  }, {})

  const tags = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([word]) => word)

  const titleWords = cleaned.split(' ').slice(0, 8).join(' ')
  return {
    title: titleWords + (cleaned.split(' ').length > 8 ? '...' : ''),
    summary: summary || cleaned,
    actionItems,
    tags,
  }
}

export default function VoiceNotes() {
  const navigate = useNavigate()
  const recognitionRef = useRef(null)

  const [isListening, setIsListening] = useState(false)
  const [supportsSpeech, setSupportsSpeech] = useState(false)
  const [rawDraft, setRawDraft] = useState('')
  const [interimDraft, setInterimDraft] = useState('')
  const [aiNote, setAiNote] = useState(null)
  const [savedNotes, setSavedNotes] = useState(() => getJSON(NOTES_KEY, []))

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      setSupportsSpeech(false)
      return
    }

    setSupportsSpeech(true)
    const recognition = new SpeechRecognition()
    recognition.lang = 'en-IN'
    recognition.continuous = true
    recognition.interimResults = true

    recognition.onresult = (event) => {
      let interim = ''
      let finalText = ''
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const transcript = event.results[i][0]?.transcript || ''
        if (event.results[i].isFinal) {
          finalText += transcript + ' '
        } else {
          interim += transcript + ' '
        }
      }

      if (finalText) {
        setRawDraft((prev) => (prev + ' ' + finalText).replace(/\s+/g, ' ').trim())
      }
      setInterimDraft(interim.trim())
    }

    recognition.onend = () => {
      setIsListening(false)
      setInterimDraft('')
    }

    recognition.onerror = () => {
      setIsListening(false)
    }

    recognitionRef.current = recognition

    return () => {
      recognition.stop()
      recognitionRef.current = null
    }
  }, [])

  const fullDraft = useMemo(() => [rawDraft, interimDraft].filter(Boolean).join(' ').trim(), [rawDraft, interimDraft])

  const startListening = () => {
    if (!recognitionRef.current || isListening) return
    recognitionRef.current.start()
    setIsListening(true)
  }

  const stopListening = () => {
    if (!recognitionRef.current || !isListening) return
    recognitionRef.current.stop()
    setIsListening(false)
  }

  const handleGenerate = () => {
    const generated = createAiSummary(fullDraft)
    setAiNote(generated)
  }

  const handleSave = () => {
    if (!aiNote?.summary) return
    const next = [
      {
        id: `note-${Date.now()}`,
        createdAt: new Date().toISOString(),
        rawText: fullDraft,
        ...aiNote,
      },
      ...savedNotes,
    ]
    setSavedNotes(next)
    setJSON(NOTES_KEY, next)
    setRawDraft('')
    setInterimDraft('')
    setAiNote(null)
  }

  const deleteNote = (id) => {
    const next = savedNotes.filter((item) => item.id !== id)
    setSavedNotes(next)
    setJSON(NOTES_KEY, next)
  }

  return (
    <Page paddingTop={100} bg="var(--bg-2)">
      <motion.div variants={stagger.container} initial="hidden" animate="show">
        <motion.div variants={stagger.item} style={{ marginBottom: 24 }}>
          <button
            onClick={() => navigate(-1)}
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', color: '#64748B', fontSize: 13, fontWeight: 700, marginBottom: 10, padding: 0 }}
          >
            <ChevronLeft size={18} /> Back
          </button>
          <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: -1.4, color: '#0F172A', lineHeight: 1.05, fontFamily: 'var(--font-display)' }}>
            Voice Notes<span style={{ color: '#0D9488' }}>.</span>
          </h1>
          <p style={{ fontSize: 14, color: '#64748B', fontWeight: 600, marginTop: 8 }}>
            Speak freely, let Command AI clean it up, and save a crisp action note in seconds.
          </p>
        </motion.div>

        <motion.div variants={stagger.item} style={{ marginBottom: 20 }}>
          <div style={{
            background: 'linear-gradient(145deg, #ECFEFF 0%, #F8FAFC 100%)',
            border: '1px solid rgba(13,148,136,0.2)',
            borderRadius: 22,
            padding: 18,
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 14 }}>
              {[
                { step: '01', label: 'Record' },
                { step: '02', label: 'AI Format' },
                { step: '03', label: 'Save' },
              ].map((item) => (
                <div key={item.step} style={{ background: '#fff', borderRadius: 12, padding: '10px 8px', border: '1px solid rgba(15,23,42,0.08)' }}>
                  <div style={{ fontSize: 10, color: '#0D9488', fontWeight: 800, letterSpacing: 0.8 }}>{item.step}</div>
                  <div style={{ fontSize: 12, color: '#0F172A', fontWeight: 700, marginTop: 2 }}>{item.label}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={startListening}
                disabled={!supportsSpeech || isListening}
                style={{
                  border: 'none',
                  borderRadius: 12,
                  padding: '11px 14px',
                  fontWeight: 700,
                  color: 'white',
                  background: !supportsSpeech || isListening ? '#94A3B8' : '#0D9488',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                }}
              >
                <Mic size={16} /> {isListening ? 'Listening...' : 'Start Voice'}
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={stopListening}
                disabled={!isListening}
                style={{
                  border: '1px solid #CBD5E1',
                  borderRadius: 12,
                  padding: '11px 14px',
                  fontWeight: 700,
                  color: isListening ? '#0F172A' : '#94A3B8',
                  background: '#fff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                }}
              >
                <MicOff size={16} /> Stop
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleGenerate}
                disabled={!fullDraft}
                style={{
                  border: 'none',
                  borderRadius: 12,
                  padding: '11px 14px',
                  fontWeight: 700,
                  color: 'white',
                  background: fullDraft ? '#334155' : '#94A3B8',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                }}
              >
                <Wand2 size={16} /> Generate AI Note
              </motion.button>
            </div>

            {!supportsSpeech && (
              <p style={{ fontSize: 12, color: '#B45309', marginTop: 12, fontWeight: 700 }}>
                Voice recognition is not available in this browser. You can still type directly below.
              </p>
            )}
          </div>
        </motion.div>

        <motion.div variants={stagger.item} style={{ marginBottom: 20 }}>
          <SectionLabel color="#0D9488">Draft Transcript</SectionLabel>
          <textarea
            value={fullDraft}
            onChange={(e) => {
              setRawDraft(e.target.value)
              setInterimDraft('')
            }}
            placeholder="Try: Remind me to review my SIP, call insurer for top-up, and cap food delivery at 6k this month."
            style={{
              width: '100%',
              minHeight: 130,
              resize: 'vertical',
              borderRadius: 16,
              border: '1px solid rgba(15,23,42,0.14)',
              background: '#FFFFFF',
              padding: '14px 14px',
              color: '#0F172A',
              fontSize: 14,
              lineHeight: 1.45,
              fontWeight: 500,
            }}
          />
        </motion.div>

        {aiNote && (
          <motion.div variants={stagger.item} style={{ marginBottom: 20 }}>
            <SectionLabel color="#334155">AI Output</SectionLabel>
            <div style={{ background: '#fff', borderRadius: 18, border: '1px solid rgba(15,23,42,0.1)', padding: 16 }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#0F172A', marginBottom: 8 }}>{aiNote.title || 'Untitled note'}</div>
              <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.45, marginBottom: 12 }}>{aiNote.summary}</div>

              {aiNote.actionItems.length > 0 && (
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 11, color: '#64748B', textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 800, marginBottom: 6 }}>
                    Action Items
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {aiNote.actionItems.map((item, idx) => (
                      <div key={`${item}-${idx}`} style={{ fontSize: 13, color: '#0F172A', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                        <CheckCircle2 size={14} color="#0D9488" style={{ marginTop: 3, flexShrink: 0 }} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {aiNote.tags.length > 0 && (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
                  {aiNote.tags.map((tag) => (
                    <span key={tag} style={{ fontSize: 11, fontWeight: 700, color: '#0D9488', background: '#ECFEFF', border: '1px solid rgba(13,148,136,0.25)', borderRadius: 999, padding: '4px 10px' }}>
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleSave}
                style={{
                  border: 'none',
                  borderRadius: 12,
                  padding: '11px 14px',
                  fontWeight: 700,
                  color: 'white',
                  background: '#0F172A',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Save size={16} /> Save Note
              </motion.button>
            </div>
          </motion.div>
        )}

        <motion.div variants={stagger.item}>
          <SectionLabel color="#0F172A" right={`${savedNotes.length} saved`}>Recent Notes</SectionLabel>
          {savedNotes.length === 0 ? (
            <div style={{ background: '#fff', borderRadius: 16, border: '1px solid rgba(15,23,42,0.1)', padding: 18, color: '#64748B', fontWeight: 600, fontSize: 13 }}>
              No notes yet. Record your first voice note to build your quick decision log.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {savedNotes.slice(0, 8).map((note) => (
                <div key={note.id} style={{ background: '#fff', borderRadius: 16, border: '1px solid rgba(15,23,42,0.1)', padding: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 800, color: '#0F172A', lineHeight: 1.25, marginBottom: 4 }}>
                        {note.title || 'Voice note'}
                      </div>
                      <div style={{ fontSize: 12, color: '#64748B', marginBottom: 6 }}>
                        {new Date(note.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                      </div>
                    </div>
                    <button
                      onClick={() => deleteNote(note.id)}
                      style={{ border: 'none', background: '#FFF1F2', color: '#B91C1C', borderRadius: 10, width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div style={{ fontSize: 12, color: '#475569', lineHeight: 1.45 }}>{note.summary}</div>

                  {note.tags?.length > 0 && (
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
                      {note.tags.map((tag) => (
                        <span key={`${note.id}-${tag}`} style={{ fontSize: 10, fontWeight: 700, color: '#0D9488', background: '#ECFEFF', borderRadius: 999, padding: '3px 8px' }}>
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {note.rawText && (
                    <div style={{ marginTop: 10, borderTop: '1px dashed #E2E8F0', paddingTop: 10, display: 'flex', gap: 7, alignItems: 'flex-start' }}>
                      <FileAudio size={14} color="#64748B" style={{ marginTop: 2, flexShrink: 0 }} />
                      <div style={{ fontSize: 11, color: '#64748B', lineHeight: 1.35 }}>{note.rawText}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>
    </Page>
  )
}
