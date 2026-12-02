import { config } from "@/config"

// Same address as the website: served by the functions in web/api
export const API = ""
const CACHE_KEY = "oli_content_cache"

const merge = (target, source) => {
  for (const key in source) {
    const v = source[key]
    if (v && typeof v === "object" && !Array.isArray(v)) {
      target[key] = target[key] ?? {}
      merge(target[key], v)
    } else {
      target[key] = v
    }
  }
}

export async function loadContent() {
  // Show the last known content straight away
  try {
    const cached = localStorage.getItem(CACHE_KEY)
    if (cached) merge(config, JSON.parse(cached))
  } catch { /* storage unavailable */ }

  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 6000)
  try {
    const res = await fetch(`${API}/api/content`, { signal: ctrl.signal })
    if (res.ok) {
      const data = await res.json()
      merge(config, data)
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)) } catch { /* ignore */ }
    }
  } catch {
    // Offline or slow: cached or default content stays
  } finally {
    clearTimeout(timer)
  }
}