import { getJSON, setJSON } from './storage'

/* ─── Decision Journal Helper ─── */
export function logDecision(action, choice, choiceLabel) {
  try {
    const journal = getJSON('command_decisions', [])
    journal.unshift({
      id: action.id,
      title: action.title?.replace(/\n/g, ' '),
      choice,
      choiceLabel,
      date: new Date().toISOString(),
      impact: action.impact,
    })
    setJSON('command_decisions', journal.slice(0, 50))
  } catch {}
}
