import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { Check, X, Phone, Users, CalendarDays, MessageCircle } from "lucide-react"
import { api } from "../lib/api"
import { useContent } from "../lib/ContentContext"
import { waNumber } from "../lib/phone"

const badge = { new: "badge-accent", confirmed: "badge-success", declined: "badge-ghost" }

const templates = (r, cafe) => ({
  confirmed: `Hello ${r.name}, your table at ${cafe} for ${r.guests || "your party"} guest(s) on ${r.date} is confirmed. We look forward to seeing you!`,
  declined: `Hello ${r.name}, thank you for your request. Unfortunately we can't offer a table on ${r.date}. Could another day work for you?`,
  custom: `Hello ${r.name}, `,
})

export default function Reservations() {
  const { content, notify } = useContent()
  const cafe = content.site.name
  const [list, setList] = useState(null)
  const [msg, setMsg] = useState(null) // { r, text }

  useEffect(() => { api.getReservations().then(setList).catch(() => setList([])) }, [])

  const setStatus = async (r, status) => {
    try {
      await api.patchReservation(r.id, { status })
      setList((l) => l.map((x) => (x.id === r.id ? { ...x, status } : x)))
      setMsg({ r, text: templates(r, cafe)[status] })
    } catch (e) {
      notify(e.message, "error")
    }
  }

  if (!list) return <span className="loading loading-dots text-primary" />

  const link = msg ? `https://wa.me/${waNumber(msg.r.phone)}?text=${encodeURIComponent(msg.text)}` : "#"

  return (
    <div>
      <h1 className="text-4xl">Reservations</h1>
      <p className="mb-8 mt-1 text-base-content/60">Requests from the website form. Reservations save instantly and don't need Publish.</p>

      {list.length === 0 && <p className="rounded-2xl bg-base-100 p-10 text-center text-base-content/60">No requests yet.</p>}

      <div className="space-y-4">
        {list.map((r, i) => (
          <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="rounded-2xl bg-base-100 p-5 shadow-sm transition-shadow hover:shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl">{r.name}</h3>
                <p className="text-xs text-base-content/50">{new Date(r.createdAt).toLocaleString()}</p>
              </div>
              <span className={`badge ${badge[r.status] ?? ""}`}>{r.status}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-5 text-sm text-base-content/70">
              <span className="flex items-center gap-2"><CalendarDays className="size-4" />{r.date}</span>
              <span className="flex items-center gap-2"><Users className="size-4" />{r.guests} guests</span>
              <a href={`tel:${r.phone}`} className="flex items-center gap-2 hover:text-primary"><Phone className="size-4" />{r.phone}</a>
            </div>
            {r.note && <p className="mt-3 rounded-xl bg-base-200 p-3 text-sm">{r.note}</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              <button className="btn btn-sm btn-success rounded-full" onClick={() => setStatus(r, "confirmed")}><Check className="size-4" /> Confirm</button>
              <button className="btn btn-sm btn-ghost rounded-full" onClick={() => setStatus(r, "declined")}><X className="size-4" /> Decline</button>
              <button className="btn btn-sm btn-outline rounded-full" onClick={() => setMsg({ r, text: templates(r, cafe).custom })}>
                <MessageCircle className="size-4" /> Message
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <dialog className={`modal ${msg ? "modal-open" : ""}`}>
        {msg && (
          <>
            <div className="modal-box max-w-lg">
              <h3 className="text-2xl">Message {msg.r.name}</h3>
              <p className="mb-4 mt-1 text-sm text-base-content/60">Edit the text, then open WhatsApp to send it. Opens to +{waNumber(msg.r.phone)}.</p>
              <div className="mb-3 flex gap-2">
                {["confirmed", "declined", "custom"].map((k) => (
                  <button key={k} className="btn btn-xs btn-outline rounded-full" onClick={() => setMsg({ ...msg, text: templates(msg.r, cafe)[k] })}>
                    {k === "confirmed" ? "Confirm text" : k === "declined" ? "Decline text" : "Blank"}
                  </button>
                ))}
              </div>
              <textarea className="textarea min-h-32 w-full" value={msg.text} onChange={(e) => setMsg({ ...msg, text: e.target.value })} />
              <div className="modal-action">
                <button className="btn btn-ghost rounded-full" onClick={() => setMsg(null)}>Close</button>
                <a href={link} target="_blank" rel="noreferrer" className="btn rounded-full border-0 bg-[#25D366] text-white hover:bg-[#1ebe5b]" onClick={() => setMsg(null)}>
                  <MessageCircle className="size-4" /> Open WhatsApp
                </a>
              </div>
            </div>
            <div className="modal-backdrop" onClick={() => setMsg(null)} />
          </>
        )}
      </dialog>
    </div>
  )
}