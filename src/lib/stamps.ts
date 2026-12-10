// /src/lib/stamps.ts
// localStorage wrapper for passport stamp state.
// Stamps are stored as { [shopId]: ISO timestamp }.

const STORAGE_KEY = 'cedarburg-hopper-stamps'
// Key used before the rename (inherited from the fork). Read once so early
// testers keep their stamps, then moved to STORAGE_KEY.
const LEGACY_STORAGE_KEY = 'haywood-hoppers-stamps'

export type StampRecord = Record<string, string> // shopId → ISO date

export function getStamps(): StampRecord {
  if (typeof window === 'undefined') return {}
  try {
    let raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const legacy = localStorage.getItem(LEGACY_STORAGE_KEY)
      if (legacy) {
        localStorage.setItem(STORAGE_KEY, legacy)
        localStorage.removeItem(LEGACY_STORAGE_KEY)
        raw = legacy
      }
    }
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function addStamp(shopId: string): StampRecord {
  const stamps = getStamps()
  if (!stamps[shopId]) {
    stamps[shopId] = new Date().toISOString()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stamps))
  }
  return stamps
}

export function removeStamp(shopId: string): StampRecord {
  const stamps = getStamps()
  delete stamps[shopId]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stamps))
  return stamps
}

export function clearAllStamps(): void {
  localStorage.removeItem(STORAGE_KEY)
}

export function isStamped(shopId: string): boolean {
  return !!getStamps()[shopId]
}

export function stampCount(): number {
  return Object.keys(getStamps()).length
}
