import { config } from "@/config"

export const API = import.meta.env.VITE_API_URL || "https://oliscoffee.onrender.com"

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
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 8000)
  try {
    const res = await fetch(`${API}/api/content`, { signal: ctrl.signal })
    if (res.ok) merge(config, await res.json())
  } catch {
    // API slow or offline: the site shows the defaults in config.js
  } finally {
    clearTimeout(timer)
  }
}