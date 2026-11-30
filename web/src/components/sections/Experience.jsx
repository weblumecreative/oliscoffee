import { config } from "@/config"
import Reveal from "@/components/Reveal"
import SmartImage from "@/components/SmartImage"

const spans = [
  "md:col-span-2 md:row-span-2", "", "", "md:row-span-2", "", "md:col-span-2", "",
]

export default function Experience() {
  const e = config.sections.experience
  const imgs = [...config.images.gallery, config.images.view]

  return (
    <section className="bg-base-200/60 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-14 max-w-xl">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">The experience</p>
          <h2 className="text-4xl md:text-5xl">{e.title}</h2>
          <p className="mt-4 text-base-content/70">{e.text}</p>
        </Reveal>

        <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[200px] md:grid-cols-4 md:grid-flow-dense">
          {imgs.map((src, i) => (
            <Reveal key={i} delay={i * 0.06} className={`group relative overflow-hidden rounded-2xl ${spans[i] || ""}`}>
              <SmartImage
                src={src}
                alt={`Oli's Coffee Co. photo ${i + 1}`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#3b2a20]/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}