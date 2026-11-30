import { Link } from "react-router-dom"
import { motion } from "motion/react"
import { Star } from "lucide-react"
import { config } from "@/config"
import SmartImage from "@/components/SmartImage"
import Marquee from "@/components/sections/Marquee"
import About from "@/components/sections/About"
import Signature from "@/components/sections/Signature"
import Origins from "@/components/sections/Origins"
import Experience from "@/components/sections/Experience"
import Testimonials from "@/components/sections/Testimonials"
import ReserveSection from "@/components/sections/ReserveSection"
import Visit from "@/components/sections/Visit"
import Newsletter from "@/components/sections/Newsletter"

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})

function Hero() {
  const h = config.sections.hero
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-base-100 to-base-200 pt-32 pb-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <div>
          <motion.p {...fade(0)} className="mb-5 text-xs uppercase tracking-[0.3em] text-primary">
            {h.eyebrow}
          </motion.p>
          <motion.h1 {...fade(0.1)} className="text-5xl leading-[1.05] md:text-7xl">
            {h.title}
          </motion.h1>
          <motion.p {...fade(0.2)} className="mt-6 max-w-md text-lg text-base-content/70">
            {h.subtitle}
          </motion.p>
          <motion.div {...fade(0.3)} className="mt-9 flex flex-wrap gap-4">
            <Link
              to={h.cta.to}
              className="btn btn-primary btn-shimmer rounded-full px-8 shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
            >
              {h.cta.label}
            </Link>
            <Link
              to={h.ctaSecondary.to}
              className="btn btn-outline rounded-full border-base-content/30 px-8 hover:bg-base-content hover:text-base-100"
            >
              {h.ctaSecondary.label}
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="group relative"
        >
          <div className="overflow-hidden rounded-t-[12rem] rounded-b-3xl shadow-2xl shadow-base-content/20">
            <SmartImage
              eager
              src={config.images.hero}
              alt="Inside Oli's Coffee Co."
              className="h-[520px] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
            />
          </div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl bg-card px-5 py-4 shadow-xl"
          >
            <Star className="fill-primary text-primary" />
            <div>
              <p className="font-display text-xl leading-none">{config.site.rating.score}</p>
              <p className="text-xs text-base-content/60">{config.site.rating.count} Google reviews</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <About />
      <Signature />
      <Origins />
      <Experience />
      <Testimonials />
      <ReserveSection />
      <Visit />
      <Newsletter />
    </main>
  )
}