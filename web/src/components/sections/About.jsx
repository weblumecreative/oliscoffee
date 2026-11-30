import { config } from "@/config"
import Reveal from "@/components/Reveal"
import CountUp from "@/components/CountUp"
import SmartImage from "@/components/SmartImage"

export default function About() {
  const a = config.sections.about
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-28 md:grid-cols-2">
      <Reveal className="relative">
        <div className="overflow-hidden rounded-3xl shadow-xl">
          <SmartImage
            src={config.images.interior}
            alt="Oli's interior"
            className="h-[480px] w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
        <div className="absolute -bottom-8 -right-6 hidden w-44 overflow-hidden rounded-2xl border-4 border-base-100 shadow-xl md:block">
          <SmartImage src={config.images.barista} alt="Barista at work" className="h-52 w-full object-cover" />
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">Our story</p>
        <h2 className="text-4xl leading-tight md:text-5xl">{a.title}</h2>
        <p className="mt-6 text-lg text-base-content/70">{a.body}</p>

        <div className="mt-10 grid grid-cols-3 gap-4">
          {a.stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-card p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <p className="font-display text-3xl text-primary">
                <CountUp to={s.value} decimals={s.decimals} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-xs text-base-content/60">{s.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}