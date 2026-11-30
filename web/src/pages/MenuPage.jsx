import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { config } from "@/config"
import PageHeader from "@/components/PageHeader"
import SmartImage from "@/components/SmartImage"

export default function MenuPage() {
  const cats = ["All", ...config.menu.categories]
  const [active, setActive] = useState("All")
  const items = config.menu.items.filter((i) => active === "All" || i.category === active)

  return (
    <main>
      <PageHeader eyebrow="The menu" title="Taste, slowly." text="Every item is prepared to order. Prices in Ethiopian birr." />

      <section className="mx-auto max-w-4xl px-6 pb-12">
        <div className="mb-12 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className="relative rounded-full px-5 py-2 text-sm transition-colors hover:text-primary"
            >
              {active === c && (
                <motion.span layoutId="menu-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
              )}
              <span className={`relative ${active === c ? "text-primary-content" : ""}`}>{c}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-5">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group flex items-center gap-5 rounded-3xl bg-card p-4 shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="size-24 shrink-0 overflow-hidden rounded-2xl md:size-28">
                  <SmartImage src={config.images[item.image] ?? item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-3">
                    <h3 className="text-xl md:text-2xl">{item.name}</h3>
                    <span className="mb-1 hidden flex-1 border-b border-dotted border-base-300 sm:block" />
                    <span className="font-display text-lg text-primary">{config.site.currency} {item.price}</span>
                  </div>
                  <p className="mt-1 text-sm text-base-content/70">{item.description}</p>
                  <span className="mt-2 inline-block text-xs uppercase tracking-widest text-secondary">{item.category}</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </main>
  )
}