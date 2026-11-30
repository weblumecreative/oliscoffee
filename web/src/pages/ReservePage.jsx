import PageHeader from "@/components/PageHeader"
import ReserveForm from "@/components/ReserveForm"
import Visit from "@/components/sections/Visit"

export default function ReservePage() {
  return (
    <main>
      <PageHeader eyebrow="Reservations" title="Save your table." text="Celebrations, quiet meetings or a guided tasting." />
      <section className="mx-auto max-w-3xl px-6 pb-4">
        <ReserveForm />
      </section>
      <Visit />
    </main>
  )
}