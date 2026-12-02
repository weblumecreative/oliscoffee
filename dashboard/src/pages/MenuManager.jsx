import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Plus, Pencil, Trash2, Star, X } from "lucide-react"
import { useContent } from "../lib/ContentContext"
import Field from "../components/Field"
import UploadButton from "../components/UploadButton"

const IMAGE_KEYS = ["hero", "interior", "latte", "pastry", "view", "barista"]
const blank = (category) => ({ id: "", category, name: "", description: "", price: 0, image: "latte", featured: false })

export default function MenuManager() {
  const { content, update, notify } = useContent()
  const { items, categories } = content.menu
  const [filter, setFilter] = useState("All")
  const [form, setForm] = useState(null)
  const [newCat, setNewCat] = useState("")

  const visible = items.filter((i) => filter === "All" || i.category === filter)
  const src = (v) => content.images[v] ?? v
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))
  const isKey = form && IMAGE_KEYS.includes(form.image)

  const saveItem = (e) => {
    e.preventDefault()
    const item = { ...form, price: Number(form.price) || 0 }
    const exists = items.some((i) => i.id === item.id)
    update(["menu", "items"], exists ? items.map((i) => (i.id === item.id ? item : i)) : [...items, { ...item, id: "m" + Date.now() }])
    setForm(null)
  }

  const remove = (item) => {
    if (confirm(`Delete "${item.name}"?`)) update(["menu", "items"], items.filter((i) => i.id !== item.id))
  }

  const toggleFeatured = (item) =>
    update(["menu", "items"], items.map((i) => (i.id === item.id ? { ...i, featured: !i.featured } : i)))

  const addCategory = (e) => {
    e.preventDefault()
    const c = newCat.trim()
    if (!c || categories.includes(c)) return
    update(["menu", "categories"], [...categories, c])
    setNewCat("")
  }

  const removeCategory = (c) => {
    if (items.some((i) => i.category === c)) return notify(`Move or delete the items in "${c}" first`, "error")
    update(["menu", "categories"], categories.filter((x) => x !== c))
    if (filter === c) setFilter("All")
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl">Menu</h1>
          <p className="mt-1 text-base-content/60">{items.length} items · starred items appear on the home page</p>
        </div>
        <button className="btn btn-primary rounded-full" onClick={() => setForm(blank(categories[0]))}>
          <Plus className="size-4" /> Add item
        </button>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-2">
        {["All", ...categories].map((c) => (
          <div key={c} className="group relative">
            <button onClick={() => setFilter(c)} className={`btn btn-sm rounded-full ${filter === c ? "btn-primary" : "btn-ghost bg-base-200"}`}>
              {c}
            </button>
            {c !== "All" && (
              <button onClick={() => removeCategory(c)} aria-label={`Remove ${c}`} className="absolute -right-1 -top-1 hidden size-4 place-items-center rounded-full bg-error text-error-content group-hover:grid">
                <X className="size-3" />
              </button>
            )}
          </div>
        ))}
        <form onSubmit={addCategory} className="flex gap-1">
          <input className="input input-sm w-36 rounded-full" placeholder="New category" value={newCat} onChange={(e) => setNewCat(e.target.value)} />
          <button className="btn btn-sm btn-circle btn-outline" aria-label="Add category"><Plus className="size-4" /></button>
        </form>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((item) => (
            <motion.div key={item.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} whileHover={{ y: -6 }} className="group overflow-hidden rounded-3xl bg-base-100 shadow-sm transition-shadow hover:shadow-xl">
              <div className="relative h-40 overflow-hidden bg-base-300">
                <img src={src(item.image)} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" onError={(e) => (e.currentTarget.style.display = "none")} />
                <button onClick={() => toggleFeatured(item)} aria-label="Toggle featured" className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-base-100/90 shadow transition-transform hover:scale-110">
                  <Star className={`size-4 ${item.featured ? "fill-primary text-primary" : "text-base-content/40"}`} />
                </button>
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-widest text-secondary">{item.category}</p>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <h3 className="text-lg">{item.name}</h3>
                  <span className="font-display text-primary">{content.site.currency} {item.price}</span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-base-content/60">{item.description}</p>
                <div className="mt-4 flex gap-2">
                  <button className="btn btn-sm btn-outline flex-1 rounded-full" onClick={() => setForm({ ...item })}><Pencil className="size-3.5" /> Edit</button>
                  <button className="btn btn-sm btn-ghost btn-square text-error" onClick={() => remove(item)} aria-label="Delete"><Trash2 className="size-4" /></button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <dialog className={`modal ${form ? "modal-open" : ""}`}>
        {form && (
          <>
            <div className="modal-box max-w-lg">
              <h3 className="mb-5 text-2xl">{form.id ? "Edit item" : "New item"}</h3>
              <form onSubmit={saveItem} className="space-y-4">
                <Field label="Name" value={form.name} onChange={(v) => set("name", v)} />
                <Field label="Description" textarea value={form.description} onChange={(v) => set("description", v)} />
                <div className="grid grid-cols-2 gap-4">
                  <Field label={`Price (${content.site.currency})`} type="number" value={form.price} onChange={(v) => set("price", v)} />
                  <label className="block">
                    <span className="mb-1 block text-sm font-medium text-base-content/70">Category</span>
                    <select className="select w-full" value={form.category} onChange={(e) => set("category", e.target.value)}>
                      {categories.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </label>
                </div>

                {/* Image: pick a ready-made photo, upload your own, or paste a link */}
                <div className="space-y-3">
                  <label className="block">
                    <span className="mb-1 block text-sm font-medium text-base-content/70">Image</span>
                    <select className="select w-full" value={isKey ? form.image : "custom"} onChange={(e) => set("image", e.target.value === "custom" ? "" : e.target.value)}>
                      {IMAGE_KEYS.map((k) => <option key={k} value={k}>{k}</option>)}
                      <option value="custom">Custom image…</option>
                    </select>
                  </label>

                  {form.image && (
                    <img src={src(form.image)} alt="" className="h-32 w-full rounded-xl bg-base-300 object-cover" onError={(e) => (e.currentTarget.style.opacity = 0.2)} />
                  )}

                  <UploadButton label="Upload a photo" onUploaded={(url) => set("image", url)} />

                  {!isKey && (
                    <Field label="Or paste an image link" placeholder="https://…" value={form.image} onChange={(v) => set("image", v)} />
                  )}
                </div>

                <label className="flex cursor-pointer items-center gap-3">
                  <input type="checkbox" className="toggle toggle-primary" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} />
                  <span className="text-sm">Show on the home page</span>
                </label>
                <div className="modal-action">
                  <button type="button" className="btn btn-ghost rounded-full" onClick={() => setForm(null)}>Cancel</button>
                  <button className="btn btn-primary rounded-full" disabled={!form.name.trim()}>Save item</button>
                </div>
              </form>
            </div>
            <div className="modal-backdrop" onClick={() => setForm(null)} />
          </>
        )}
      </dialog>
    </div>
  )
}