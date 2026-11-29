const keys = ['shop', 'slots', 'bookings', 'callLog']

function checkKey(key) {
  if (!keys.includes(key)) throw new RangeError(`Unknown storage key: ${key}`)
}

function valid(key, value) {
  if (key === 'shop') {
    return value !== null && typeof value === 'object' && !Array.isArray(value)
  }
  return Array.isArray(value)
}

export function get(key) {
  checkKey(key)
  const empty = key === 'shop' ? {} : []
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return empty
    const value = JSON.parse(raw)
    return valid(key, value) ? value : empty
  } catch (error) {
    if (error instanceof SyntaxError || error.name === 'SecurityError') return empty
    throw error
  }
}

export function set(key, value) {
  checkKey(key)
  if (!valid(key, value)) throw new TypeError(`Invalid value for ${key}`)
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    if (['SecurityError', 'QuotaExceededError'].includes(error.name)) return false
    throw error
  }
  window.dispatchEvent(new Event('bobook-storage'))
  return true
}
