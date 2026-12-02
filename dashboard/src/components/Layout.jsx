import { useEffect, useState } from "react"
import { NavLink, Outlet, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "motion/react"
import { UtensilsCrossed, Type, Image as ImageIcon, CalendarCheck, Settings, LogOut, ExternalLink } from "lucide-react"
import { useContent } from "../lib/ContentContext"
import { api, auth } from "../lib/api"

const WEBSITE_URL = import.meta.env.VITE_WEBSITE_URL || "https://oliscoffeeweb.vercel.app"
const links = [
  { to: "/menu", label: "Menu", icon: UtensilsCrossed },
  { to: "/sections", label: "Page text", icon: Type },
  { to: "/images", label: "Images", icon: ImageIcon },
  { to: "/reservations", label: "Reservations", icon: CalendarCheck, badge: true },
  { to: "/settings", label: "Settings", icon: Settings },
]

export default function Layout() {
  const { content, dirty, saving, save, discard, toast } = useContent()
  const [newCount, setNewCount] = useState(0)
  const { pathname } = useLocation()

  useEffect(() => {
    api.getReservations().then((r) => setNewCount(r.filter((x) => x.status === "new").length)).catch(() => {})
  }, [pathname])

  if (!content) return <div className="grid min-h-screen place-items-center"><span className="loading loading-dots loading-lg text-primary" /></div>

  const logout = () => { auth.clear(); window.location.reload() }

  const item = ({ to, label, icon: Icon, badge }) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) =>
        `group flex items-center gap-3 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm transition-all hover:translate-x-1 ${
          isActive ? "bg-primary text-primary-content shadow-md" : "hover:bg-base-200"
        }`
      }
    >
      <Icon className="size-4" />
      {label}
      {badge && newCount > 0 && <span className="badge badge-accent badge-sm ml-auto">{newCount}</span>}
    </NavLink>
  )

  return (
    <div className="min-h-screen lg:flex">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-base-300 bg-base-100 p-5 lg:flex">
        <div className="mb-8">
          <p className="font-display text-2xl">Oli's</p>
          <p className="text-xs uppercase tracking-widest text-base-content/50">Owner dashboard</p>
        </div>
        <nav className="flex flex-col gap-1">{links.map(item)}</nav>
        <div className="mt-auto space-y-1">
          <a href={WEBSITE_URL} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm hover:bg-base-200">
            <ExternalLink className="size-4" /> View website
          </a>
          <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm hover:bg-base-200">
            <LogOut className="size-4" /> Log out
          </button>
        </div>
      </aside>

      <div className="flex-1">
        <nav className="flex gap-1 overflow-x-auto border-b border-base-300 bg-base-100 p-3 lg:hidden">
          {links.map(item)}
          <button onClick={logout} className="rounded-xl px-4 py-2.5 text-sm">Log out</button>
        </nav>

        <motion.main key={pathname} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mx-auto max-w-5xl p-6 pb-32 md:p-10 md:pb-32">
          <Outlet />
        </motion.main>
      </div>

      <AnimatePresence>
        {dirty && (
          <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} className="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-4 rounded-full bg-neutral px-6 py-3 text-neutral-content shadow-2xl">
            <span className="text-sm">You have unpublished changes</span>
            <button className="btn btn-ghost btn-sm rounded-full" onClick={discard}>Discard</button>
            <button className="btn btn-primary btn-sm rounded-full" onClick={save} disabled={saving}>
              {saving ? <span className="loading loading-spinner loading-xs" /> : "Publish"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {toast && (
        <div className="toast toast-end z-50">
          <div className={`alert ${toast.type === "error" ? "alert-error" : "alert-success"}`}>{toast.message}</div>
        </div>
      )}
    </div>
  )
}