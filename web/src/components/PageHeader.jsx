import { motion } from "motion/react"

export default function PageHeader({ eyebrow, title, text }) {
  return (
<section className="mb-14 bg-gradient-to-b from-base-200/70 to-base-100 pt-40 pb-16">      <div className="mx-auto max-w-6xl px-6">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">
          {eyebrow}
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }} className="text-5xl md:text-7xl">
          {title}
        </motion.h1>
        {text && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-5 max-w-xl text-lg text-base-content/70">
            {text}
          </motion.p>
        )}
      </div>
    </section>
  )
}