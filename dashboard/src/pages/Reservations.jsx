import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { Check, X, Phone, Users, CalendarDays } from "lucide-react"
import { api } from "../lib/api"

const badge = { new: "badge-accent", confirmed: "badge-success", declined: "badge-ghost" }

export default function Reservations() {
  const [list, setList] = useState(null)

  useEffect(() => { api.getReservations().then(setList).catch(() => setList([])) }, [])

  const setStatus = async (id, status) => {
    await api.patchReservation(id, { status })
    setList((l) => l.map((r) => (r.id === id ? { ...r, status } : r)))
  }

  if (!list) return <span className="loading loading-dots text-primary" />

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
            <div className="mt-4 flex gap-2">
              <button className="btn btn-sm btn-success rounded-full" onClick={() => setStatus(r.id, "confirmed")}><Check className="size-4" /> Confirm</button>
              <button className="btn btn-sm btn-ghost rounded-full" onClick={() => setStatus(r.id, "declined")}><X className="size-4" /> Decline</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}