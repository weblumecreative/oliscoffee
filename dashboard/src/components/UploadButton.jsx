import { useRef, useState } from "react"
import { ImagePlus } from "lucide-react"
import { api } from "../lib/api"
import { useContent } from "../lib/ContentContext"

export default function UploadButton({ onUploaded, label = "Upload photo", className = "" }) {
  const input = useRef(null)
  const [busy, setBusy] = useState(false)
  const { notify } = useContent()

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ""
    if (!file) return
    if (!file.type.startsWith("image/") || file.size > 10 * 1024 * 1024) {
      return notify("Choose an image under 10 MB", "error")
    }
    setBusy(true)
    try {
      const sig = await api.uploadSignature()
      const fd = new FormData()
      fd.append("file", file)
      fd.append("api_key", sig.apiKey)
      fd.append("timestamp", sig.timestamp)
      fd.append("signature", sig.signature)
      fd.append("folder", sig.folder)
      const res = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`, { method: "POST", body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error?.message || "Upload failed")
      onUploaded(data.secure_url)
    } catch (err) {
      notify(err.message, "error")
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <input ref={input} type="file" accept="image/*" className="hidden" onChange={onFile} />
      <button type="button" className={`btn btn-sm btn-outline rounded-full ${className}`} disabled={busy} onClick={() => input.current?.click()}>
        {busy ? <span className="loading loading-spinner loading-xs" /> : <ImagePlus className="size-4" />} {label}
      </button>
    </>
  )
}