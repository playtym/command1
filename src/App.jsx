import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import BottomNav from './components/BottomNav'
import { pageLoaders } from './routes/loaders'

const Action = lazy(pageLoaders.Action)
const Dashboard = lazy(pageLoaders.Dashboard)
const Money = lazy(pageLoaders.Money)
const Spend = lazy(pageLoaders.Spend)
const Advisor = lazy(pageLoaders.Advisor)
const Rewards = lazy(pageLoaders.Rewards)
const Notifications = lazy(pageLoaders.Notifications)
const Journal = lazy(pageLoaders.Journal)
const VoiceNotes = lazy(pageLoaders.VoiceNotes)
const Onboarding = lazy(pageLoaders.Onboarding)
const TaxFiling = lazy(pageLoaders.TaxFiling)
const GoalPlanning = lazy(pageLoaders.GoalPlanning)
const SIPSetup = lazy(pageLoaders.SIPSetup)
const Insurance = lazy(pageLoaders.Insurance)
const CreditScore = lazy(pageLoaders.CreditScore)

/* Hide BottomNav on full-screen flows */
const noNav = ['/onboarding', '/tax-filing', '/goals', '/sip', '/insurance', '/credit-score']

export default function App() {
  const loc = useLocation()
  const hideNav = noNav.includes(loc.pathname)

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }} className="hide-scroll">
        <Suspense fallback={<div style={{ minHeight: '100%', background: 'var(--bg)' }} />}>
          <AnimatePresence mode="wait">
            <Routes location={loc} key={loc.pathname}>
              <Route path="/" element={<Action />} />
              <Route path="/overview" element={<Dashboard />} />
              <Route path="/money" element={<Money />} />
              <Route path="/spend" element={<Spend />} />
              <Route path="/advisor" element={<Advisor />} />
              <Route path="/rewards" element={<Rewards />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/journal" element={<Journal />} />
              <Route path="/voice-notes" element={<VoiceNotes />} />
              {/* ── End-to-end flows ── */}
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/tax-filing" element={<TaxFiling />} />
              <Route path="/goals" element={<GoalPlanning />} />
              <Route path="/sip" element={<SIPSetup />} />
              <Route path="/insurance" element={<Insurance />} />
              <Route path="/credit-score" element={<CreditScore />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </div>
      {!hideNav && <BottomNav />}
    </div>
  )
}
