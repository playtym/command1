import { useCallback } from 'react'
import { prefetchRoutes } from '../routes/loaders'

export function useRoutePrefetch() {
  return useCallback((paths = []) => {
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      window.requestIdleCallback(() => prefetchRoutes(paths), { timeout: 1200 })
      return
    }
    setTimeout(() => prefetchRoutes(paths), 120)
  }, [])
}
