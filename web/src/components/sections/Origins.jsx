import { config } from "@/config"
import Reveal from "@/components/Reveal"

export default function Origins() {
  const o = config.sections.origins
  return (
    <section className="mx-auto max-w-6xl px-6 py-28">
      <Reveal className="mx-auto mb-16 max-w-xl text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">The process</p>
        <h2 className="text-4xl md:text-5xl">{o.title}</h2>
      </Reveal>

      <div className="relative grid gap-10 md:grid-cols-4">
        <div className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-base-300 md:block" />
        {o.steps.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.12} className="group relative text-center">
            <div className="relative mx-auto flex size-16 items-center justify-center rounded-full border border-base-300 bg-base-100 font-display text-xl transition-all duration-300 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-content">
              {String(i + 1).padStart(2, "0")}
            </div>
            <h3 className="mt-6 text-2xl">{step.title}</h3>
            <p className="mt-2 text-sm text-base-content/70">{step.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}