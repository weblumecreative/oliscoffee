import { config } from "@/config"
import Reveal from "@/components/Reveal"
import ReserveForm from "@/components/ReserveForm"

export default function ReserveSection() {
  const r = config.sections.reserve
  return (
    <section className="bg-gradient-to-br from-base-200 to-base-300/60 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-2">
        <Reveal>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">Reservations</p>
          <h2 className="text-4xl md:text-5xl">{r.title}</h2>
          <p className="mt-5 max-w-md text-base-content/70">{r.text}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <ReserveForm />
        </Reveal>
      </div>
    </section>
  )
}