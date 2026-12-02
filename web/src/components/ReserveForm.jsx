import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { CheckCircle2, MessageCircle } from "lucide-react"
import { config } from "@/config"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { API } from "@/lib/loadContent"

export default function ReserveForm() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const [wa, setWa] = useState("")

  const onSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setBusy(true)
    const data = Object.fromEntries(new FormData(e.currentTarget))
    try {
      const res = await fetch(`${API}/api/reservations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()

      const num = String(config.contact.whatsapp || "").replace(/\D/g, "")
      if (num) {
        const text = [
          `Hello ${config.site.name}, I'd like to reserve a table.`,
          `Name: ${data.name}`,
          `Date: ${data.date}`,
          `Guests: ${data.guests}`,
          data.note ? `Note: ${data.note}` : "",
        ].filter(Boolean).join("\n")
        setWa(`https://wa.me/${num}?text=${encodeURIComponent(text)}`)
      }
      setSent(true)
    } catch {
      setError("Couldn't send your request. Please try again or call us.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-3 rounded-3xl bg-card p-12 text-center shadow-lg"
        >
          <CheckCircle2 className="size-12 text-secondary" />
          <h3 className="text-2xl">Request received</h3>
          <p className="text-sm text-base-content/70">We'll confirm your table shortly.</p>
          {wa && (
            <a href={wa} target="_blank" rel="noreferrer" className="btn mt-2 rounded-full border-0 bg-[#25D366] text-white hover:bg-[#1ebe5b]">
              <MessageCircle className="size-4" /> Send details on WhatsApp
            </a>
          )}
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={onSubmit}
          className="grid gap-4 rounded-3xl bg-card p-8 shadow-lg md:grid-cols-2"
        >
          <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <Input name="name" placeholder="Your name" required className="h-12 bg-base-100" />
          <Input name="phone" type="tel" placeholder="Phone number" required className="h-12 bg-base-100" />
          <Input name="date" type="date" required className="h-12 bg-base-100" />
          <Input name="guests" type="number" min="1" max="20" placeholder="Guests" required className="h-12 bg-base-100" />
          <Textarea name="note" placeholder="Occasion or special requests" className="min-h-28 bg-base-100 md:col-span-2" />
          {error && <p className="text-sm text-error md:col-span-2">{error}</p>}
          <Button type="submit" size="lg" disabled={busy} className="rounded-full md:col-span-2 transition-transform hover:-translate-y-0.5">
            {busy ? "Sending…" : "Request a table"}
          </Button>
        </motion.form>
      )}
    </AnimatePresence>
  )
}