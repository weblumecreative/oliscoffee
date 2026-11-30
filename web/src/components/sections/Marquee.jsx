import { Coffee } from "lucide-react"
import { config } from "@/config"

export default function Marquee() {
  const words = [...config.sections.marquee, ...config.sections.marquee]
  return (
    <section className="marquee overflow-hidden border-y border-base-300 bg-base-200 py-5">
      <div className="animate-marquee flex w-max items-center gap-10">
        {/* list is rendered twice so the loop is seamless */}
        {[...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl italic text-base-content/80">
            {w}
            <Coffee className="size-5 text-primary" />
          </span>
        ))}
      </div>
    </section>
  )
}