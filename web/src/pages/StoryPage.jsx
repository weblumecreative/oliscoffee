import PageHeader from "@/components/PageHeader"
import About from "@/components/sections/About"
import Origins from "@/components/sections/Origins"
import Testimonials from "@/components/sections/Testimonials"
import Newsletter from "@/components/sections/Newsletter"

export default function StoryPage() {
  return (
    <main>
      <PageHeader eyebrow="Our story" title="Made with patience." text="From carefully sourced beans to a room above the city." />
      <About />
      <Origins />
      <Testimonials />
      <Newsletter />
    </main>
  )
}