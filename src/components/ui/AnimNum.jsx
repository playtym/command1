import { useState, useEffect } from 'react'
import { animate } from 'framer-motion'

/* ═══════ ANIMNUM — animated counting number ═══════ */
export function AnimNum({ value, prefix = '', suffix = '', duration = 1.2, decimals = 0, style }) {
  const [disp, setDisp] = useState(0)
  useEffect(() => {
    const ctrl = animate(0, value, {
      duration, ease: [0.25, 0.1, 0.25, 1],
      onUpdate: v => setDisp(v)
    })
    return () => ctrl.stop()
  }, [value, duration])
  const formatted = decimals > 0 ? disp.toFixed(decimals) : Math.round(disp).toLocaleString('en-IN')
  return <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, letterSpacing: -0.5, ...style }}>{prefix}{formatted}{suffix}</span>
}
