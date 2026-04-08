export const pageLoaders = {
  Action: () => import('../pages/action'),
  Dashboard: () => import('../pages/Dashboard'),
  Money: () => import('../pages/Money'),
  Spend: () => import('../pages/Spend'),
  Advisor: () => import('../pages/Advisor'),
  Rewards: () => import('../pages/Rewards'),
  Notifications: () => import('../pages/Notifications'),
  Journal: () => import('../pages/Journal'),
  VoiceNotes: () => import('../pages/VoiceNotes'),
  Onboarding: () => import('../pages/onboarding'),
  TaxFiling: () => import('../pages/TaxFiling'),
  GoalPlanning: () => import('../pages/GoalPlanning'),
  SIPSetup: () => import('../pages/SIPSetup'),
  Insurance: () => import('../pages/Insurance'),
  CreditScore: () => import('../pages/CreditScore'),
}

const routeToPage = {
  '/': 'Action',
  '/overview': 'Dashboard',
  '/money': 'Money',
  '/spend': 'Spend',
  '/advisor': 'Advisor',
  '/rewards': 'Rewards',
  '/notifications': 'Notifications',
  '/journal': 'Journal',
  '/voice-notes': 'VoiceNotes',
  '/onboarding': 'Onboarding',
  '/tax-filing': 'TaxFiling',
  '/goals': 'GoalPlanning',
  '/sip': 'SIPSetup',
  '/insurance': 'Insurance',
  '/credit-score': 'CreditScore',
}

export function prefetchRoute(path) {
  const page = routeToPage[path]
  const loader = page ? pageLoaders[page] : null
  if (!loader) return
  loader()
}

export function prefetchRoutes(paths = []) {
  paths.forEach(prefetchRoute)
}
