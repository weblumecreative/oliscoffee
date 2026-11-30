import { Link } from "react-router-dom"
import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { config } from "@/config"
import Reveal from "@/components/Reveal"
import SmartImage from "@/components/SmartImage"

export default function Signature() {
  const s = config.sections.signature
  
  const items = config.menu.items.filter((i) => i.featured)

  return (
    <section className="bg-base-200/60 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">The menu</p>
            <h2 className="text-4xl md:text-5xl">{s.title}</h2>
            <p className="mt-3 text-base-content/70">{s.subtitle}</p>
          </div>
          <Link to="/menu" className="group flex items-center gap-2 text-primary">
            Full menu
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.12}>
              <motion.article
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative overflow-hidden rounded-3xl bg-card shadow-md hover:shadow-2xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <SmartImage
                    src={config.images[item.image] ?? item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* light sweep on hover */}
                  <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />
                  <span className="badge badge-primary absolute right-4 top-4 border-0 px-4 py-3 font-semibold shadow">
                    {config.site.currency} {item.price}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-widest text-secondary">{item.category}</p>
                  <h3 className="mt-1 text-2xl">{item.name}</h3>
                  <p className="mt-2 text-sm text-base-content/70">{item.description}</p>
                </div>
                <span className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}