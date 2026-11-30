export default function Placeholder({ title }) {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-6xl items-center px-6 pt-28">
      <h1 className="text-5xl md:text-7xl">{title}<span className="text-primary">.</span></h1>
    </main>
  )
}