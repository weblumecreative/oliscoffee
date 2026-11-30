import { Link } from "react-router-dom"
import { config } from "@/config"

export default function Footer() {
  return (
    <footer className="mt-24 bg-neutral text-neutral-content">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <h3 className="text-2xl">{config.site.name}</h3>
          <p className="mt-3 max-w-xs text-sm opacity-70">{config.site.description}</p>
        </div>
        <div className="text-sm">
          <h4 className="mb-3 font-semibold uppercase tracking-widest opacity-60">Visit</h4>
          <p>{config.contact.address}</p>
          {config.hours.map((h) => (
            <p key={h.days} className="opacity-70">{h.days}: {h.time}</p>
          ))}
          <a className="mt-3 inline-block text-primary hover:underline" href={config.contact.mapsUrl} target="_blank" rel="noreferrer">
            Open in Google Maps →
          </a>
        </div>
        <div className="text-sm">
          <h4 className="mb-3 font-semibold uppercase tracking-widest opacity-60">Explore</h4>
          <ul className="space-y-2">
            {config.nav.map((n) => (
              <li key={n.to}><Link className="hover:text-primary" to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs opacity-50">
        © {new Date().getFullYear()} {config.site.name}
      </p>
    </footer>
  )
}