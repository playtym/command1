import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { simulateDiscovery } from '../../data/onboarding'
import { FlowShell } from '../../components/UI'
import Welcome from './Welcome'
import PhoneAndName from './PhoneAndName'
import DiscoverAndConsent from './DiscoverAndConsent'
import AIAnalysis from './AIAnalysis'
import { setJSON, setString } from '../../utils/storage'
import { useRoutePrefetch } from '../../hooks/useRoutePrefetch'

const ease = [0.25, 0.1, 0.25, 1]

export default function Onboarding() {
  const navigate = useNavigate()
  const prefetch = useRoutePrefetch()
  const [step, setStep] = useState(0)
  const [data, setData] = useState({ name: '', phone: '' })
  const [discovered] = useState(simulateDiscovery)

  const finish = () => {
    setString('command_onboarded', 'true')
    setJSON('command_user', { ...data, accounts: discovered.length })
    navigate('/')
  }

  const progressSlot = step >= 1 && step <= 3 ? (
    <div style={{ position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 430,
      zIndex: 100, paddingTop: 12, background: 'var(--bg)' }}>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', padding: '0 20px' }}>
        {[1, 2, 3].map(i => (
          <motion.div
            key={i}
            animate={{ scale: i <= step ? 1 : 0.9, opacity: i <= step ? 1 : 0.5 }}
            transition={{ duration: 0.25, ease }}
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: i <= step ? '#0F172A' : '#D4D4D8',
            }}
          />
        ))}
      </div>
    </div>
  ) : null

  const goStep = (nextStep) => {
    if (nextStep === 1) prefetch(['/advisor'])
    if (nextStep === 2) prefetch(['/overview'])
    if (nextStep === 3) prefetch(['/'])
    setStep(nextStep)
  }

  return (
    <FlowShell showHeader={false} showSteps={false} topSlot={progressSlot} contentPadding="0" background="var(--bg)">
      <AnimatePresence mode="wait">
        {step === 0 && <Welcome key="welcome" onNext={() => goStep(1)} />}
        {step === 1 && <PhoneAndName key="phone" data={data} setData={setData} onNext={() => goStep(2)} />}
        {step === 2 && <DiscoverAndConsent key="discover" data={data} discovered={discovered} onDone={() => goStep(3)} />}
        {step === 3 && <AIAnalysis key="analysis" data={data} discovered={discovered} onFinish={finish} />}
      </AnimatePresence>
    </FlowShell>
  )
}
