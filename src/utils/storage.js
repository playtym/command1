/* ─── Safe localStorage helpers ─── */

export function getString(key, defaultValue = '') {
  try {
    const value = localStorage.getItem(key)
    return value ?? defaultValue
  } catch {
    return defaultValue
  }
}

export function setString(key, value) {
  try {
    localStorage.setItem(key, String(value))
  } catch {}
}

export function getJSON(key, defaultValue) {
  try {
    const raw = localStorage.getItem(key)
    if (raw == null) return defaultValue
    return JSON.parse(raw)
  } catch {
    return defaultValue
  }
}

export function setJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}
