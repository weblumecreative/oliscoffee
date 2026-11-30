import { useState } from "react"
import { config } from "@/config"
import Reveal from "@/components/Reveal"

export default function Newsletter() {
  const n = config.sections.newsletter
  const [done, setDone] = useState(false)

  return (
    <section className="px-6 pb-8">
      <Reveal className="mx-auto max-w-4xl rounded-[2rem] bg-primary px-8 py-16 text-center text-primary-content shadow-xl shadow-primary/30">
        <h2 className="text-3xl md:text-4xl">{n.title}</h2>
        <p className="mx-auto mt-3 max-w-md opacity-90">{n.text}</p>
        {done ? (
          <p className="mt-8 font-display text-xl">Thank you. You're on the list ☕</p>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); setDone(true) }}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="Your email"
              className="input input-lg w-full rounded-full border-0 bg-base-100 text-base-content"
            />
            <button className="btn btn-lg rounded-full border-0 bg-neutral text-neutral-content transition-transform hover:-translate-y-0.5 hover:bg-neutral/90">
              Subscribe
            </button>
          </form>
        )}
      </Reveal>
    </section>
  )
}