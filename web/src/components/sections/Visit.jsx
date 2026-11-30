import { MapPin, Clock, ExternalLink } from "lucide-react"
import { config } from "@/config"
import Reveal from "@/components/Reveal"

export default function Visit() {
  const c = config.contact
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(c.plusCode + " Addis Ababa")}&output=embed`

  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-6 py-28 md:grid-cols-5">
      <Reveal className="md:col-span-2">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">Visit us</p>
        <h2 className="text-4xl md:text-5xl">Find your table</h2>

        <div className="mt-8 space-y-6">
          <div className="flex gap-4">
            <MapPin className="mt-1 size-5 shrink-0 text-primary" />
            <div>
              <p>{c.address}</p>
              <p className="text-sm text-base-content/60">{c.plusCode}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Clock className="mt-1 size-5 shrink-0 text-primary" />
            <div>
              {config.hours.map((h) => (
                <p key={h.days}>{h.days}<br /><span className="text-sm text-base-content/60">{h.time}</span></p>
              ))}
            </div>
          </div>
          <a href={c.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-outline rounded-full border-base-content/30 hover:bg-base-content hover:text-base-100">
            Get directions <ExternalLink className="size-4" />
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.15} className="md:col-span-3">
        <div className="overflow-hidden rounded-3xl border border-base-300 shadow-lg">
          <iframe
            title="Oli's Coffee Co. on Google Maps"
            src={mapSrc}
            className="h-[420px] w-full"
            loading="lazy"
          />
        </div>
      </Reveal>
    </section>
  )
}