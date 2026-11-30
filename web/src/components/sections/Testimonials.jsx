import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Quote } from "lucide-react"
import { config } from "@/config"
import Reveal from "@/components/Reveal"

export default function Testimonials() {
  const list = config.sections.testimonials
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % list.length), 5000)
    return () => clearInterval(t)
  }, [list.length])

  return (
    <section className="mx-auto max-w-3xl px-6 py-28 text-center">
      <Reveal>
        <Quote className="mx-auto mb-8 size-10 text-primary" />
        <div className="min-h-[170px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-display text-3xl leading-snug md:text-4xl">“{list[i].text}”</p>
              <p className="mt-6 text-sm uppercase tracking-widest text-base-content/60">{list[i].name}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex justify-center gap-2">
          {list.map((_, n) => (
            <button
              key={n}
              onClick={() => setI(n)}
              aria-label={`Show review ${n + 1}`}
              className={`h-2 rounded-full transition-all ${n === i ? "w-8 bg-primary" : "w-2 bg-base-300 hover:bg-primary/50"}`}
            />
          ))}
        </div>
      </Reveal>
    </section>
  )
}