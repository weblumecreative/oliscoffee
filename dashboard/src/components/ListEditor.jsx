import { Plus, Trash2 } from "lucide-react"

export default function ListEditor({ items, onChange, placeholder, preview }) {
  return (
    <div className="space-y-2">
      {items.map((v, i) => (
        <div key={i} className="flex items-center gap-2">
          {preview && (
            <img src={v} alt="" className="size-10 shrink-0 rounded-lg bg-base-300 object-cover" onError={(e) => (e.currentTarget.style.opacity = 0.2)} />
          )}
          <input className="input w-full" value={v} placeholder={placeholder} onChange={(e) => onChange(items.map((x, n) => (n === i ? e.target.value : x)))} />
          <button type="button" className="btn btn-ghost btn-square text-error" onClick={() => onChange(items.filter((_, n) => n !== i))}>
            <Trash2 className="size-4" />
          </button>
        </div>
      ))}
      <button type="button" className="btn btn-sm btn-outline rounded-full" onClick={() => onChange([...items, ""])}>
        <Plus className="size-4" /> Add
      </button>
    </div>
  )
}