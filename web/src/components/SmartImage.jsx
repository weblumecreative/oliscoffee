import { useState } from "react"

export default function SmartImage({ src, alt = "", className = "", eager = false }) {
  const [failed, setFailed] = useState(false)
  if (failed || !src) {
    return (
      <div
        className={`bg-gradient-to-br from-[#dcc9a8] via-[#c9a36b] to-[#b5651d] ${className}`}
        role="img"
        aria-label={alt}
      />
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  )
}