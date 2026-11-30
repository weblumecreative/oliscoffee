import { useContent } from "../lib/ContentContext"
import ListEditor from "../components/ListEditor"

const SLOTS = [
  ["hero", "Home page hero"],
  ["interior", "About section"],
  ["barista", "About section (small)"],
  ["latte", "Coffee menu items"],
  ["pastry", "Pastry menu items"],
  ["view", "The room"],
]

export default function ImagesManager() {
  const { content, update } = useContent()
  return (
    <div>
      <h1 className="text-4xl">Images</h1>
      <p className="mb-8 mt-1 text-base-content/60">Paste a link to a photo. Replace these with Oli's own photos when you have them.</p>

      <div className="grid gap-4 md:grid-cols-2">
        {SLOTS.map(([key, label]) => (
          <div key={key} className="rounded-2xl bg-base-100 p-4 shadow-sm">
            <p className="mb-2 text-sm font-medium">{label}</p>
            <img src={content.images[key]} alt="" className="mb-3 h-36 w-full rounded-xl bg-base-300 object-cover" onError={(e) => (e.currentTarget.style.opacity = 0.2)} />
            <input className="input input-sm w-full" value={content.images[key] ?? ""} onChange={(e) => update(["images", key], e.target.value)} />
          </div>
        ))}
      </div>

      <h2 className="mb-4 mt-12 text-2xl">Gallery photos</h2>
      <ListEditor preview items={content.images.gallery} onChange={(v) => update(["images", "gallery"], v)} placeholder="https://…" />
    </div>
  )
}