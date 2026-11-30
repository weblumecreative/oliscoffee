import { config } from "@/config"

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
  try {
    const res = await fetch("/api/content")
    if (res.ok) merge(config, await res.json())
  } catch {
    // Server offline: the site just uses the defaults in config.js
  }
}