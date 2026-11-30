import { useState } from "react"
import { config } from "@/config"
import PageHeader from "@/components/PageHeader"
import Reveal from "@/components/Reveal"
import SmartImage from "@/components/SmartImage"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"

export default function GalleryPage() {
  const { gallery, hero, interior, latte, pastry, view, barista } = config.images
  const all = [hero, interior, latte, pastry, view, barista, ...gallery]
  const [open, setOpen] = useState(null)

  return (
    <main>
      <PageHeader eyebrow="Gallery" title="A look inside." text="Light, wood, warmth, and the coffee itself." />

      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="columns-1 gap-4 sm:columns-2 md:columns-3">
          {all.map((src, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08} className="mb-4 break-inside-avoid">
              <button
                onClick={() => setOpen(src)}
                className="group block w-full overflow-hidden rounded-2xl shadow-sm hover:shadow-xl"
              >
                <SmartImage src={src} alt={`Oli's photo ${i + 1}`} className="w-full transition-transform duration-700 group-hover:scale-105" />
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <Dialog open={!!open} onOpenChange={() => setOpen(null)}>
        <DialogContent className="max-w-4xl overflow-hidden border-0 bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">Photo</DialogTitle>
          {open && <img src={open} alt="" className="max-h-[85vh] w-full rounded-2xl object-contain" />}
        </DialogContent>
      </Dialog>
    </main>
  )
}