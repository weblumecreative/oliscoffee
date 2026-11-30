import { Plus, Trash2 } from "lucide-react"
import { useContent, getIn } from "../lib/ContentContext"
import Field from "../components/Field"
import ListEditor from "../components/ListEditor"

function Group({ title, children, open }) {
  return (
    <details open={open} className="collapse collapse-arrow rounded-2xl bg-base-100 shadow-sm">
      <summary className="collapse-title font-display text-xl">{title}</summary>
      <div className="collapse-content space-y-4">{children}</div>
    </details>
  )
}

export default function SectionsEditor() {
  const { content, update } = useContent()
  const s = ["sections"]
  const f = (path, label, extra = {}) => (
    <Field label={label} value={getIn(content, path)} onChange={(v) => update(path, v)} {...extra} />
  )
  const { about, origins, testimonials } = content.sections

  return (
    <div>
      <h1 className="text-4xl">Page text</h1>
      <p className="mb-8 mt-1 text-base-content/60">Edit the words on the home page sections.</p>

      <div className="space-y-4">
        <Group title="1 · Hero" open>
          {f([...s, "hero", "eyebrow"], "Small line above the title")}
          {f([...s, "hero", "title"], "Title")}
          {f([...s, "hero", "subtitle"], "Subtitle", { textarea: true })}
          <div className="grid gap-4 sm:grid-cols-2">
            {f([...s, "hero", "cta", "label"], "Main button")}
            {f([...s, "hero", "ctaSecondary", "label"], "Second button")}
          </div>
        </Group>

        <Group title="2 · Scrolling words">
          <ListEditor items={content.sections.marquee} onChange={(v) => update([...s, "marquee"], v)} placeholder="Single Origin" />
        </Group>

        <Group title="3 · About">
          {f([...s, "about", "title"], "Title")}
          {f([...s, "about", "body"], "Text", { textarea: true })}
          {about.stats.map((st, i) => (
            <div key={i} className="grid grid-cols-3 gap-3">
              {f([...s, "about", "stats", i, "value"], "Number", { type: "number" })}
              {f([...s, "about", "stats", i, "suffix"], "Suffix")}
              {f([...s, "about", "stats", i, "label"], "Label")}
            </div>
          ))}
        </Group>

        <Group title="4 · Signature menu">
          {f([...s, "signature", "title"], "Title")}
          {f([...s, "signature", "subtitle"], "Subtitle")}
          <p className="text-sm text-base-content/60">The cards come from the Menu page. Star items there to feature them.</p>
        </Group>

        <Group title="5 · Process">
          {f([...s, "origins", "title"], "Title")}
          {origins.steps.map((st, i) => (
            <div key={i} className="grid gap-3 sm:grid-cols-3">
              {f([...s, "origins", "steps", i, "title"], `Step ${i + 1} title`)}
              {f([...s, "origins", "steps", i, "text"], "Text", { className: "sm:col-span-2" })}
            </div>
          ))}
        </Group>

        <Group title="6 · The room">
          {f([...s, "experience", "title"], "Title")}
          {f([...s, "experience", "text"], "Text", { textarea: true })}
        </Group>

        <Group title="7 · Reviews">
          {testimonials.map((t, i) => (
            <div key={i} className="flex gap-3 rounded-xl bg-base-200 p-3">
              <div className="flex-1 space-y-3">
                {f([...s, "testimonials", i, "text"], "Review", { textarea: true })}
                {f([...s, "testimonials", i, "name"], "Name")}
              </div>
              <button className="btn btn-ghost btn-square text-error" onClick={() => update([...s, "testimonials"], testimonials.filter((_, n) => n !== i))}>
                <Trash2 className="size-4" />
              </button>
            </div>
          ))}
          <button className="btn btn-sm btn-outline rounded-full" onClick={() => update([...s, "testimonials"], [...testimonials, { name: "", text: "" }])}>
            <Plus className="size-4" /> Add review
          </button>
        </Group>

        <Group title="8 · Reservations">
          {f([...s, "reserve", "title"], "Title")}
          {f([...s, "reserve", "text"], "Text", { textarea: true })}
        </Group>

        <Group title="10 · Newsletter">
          {f([...s, "newsletter", "title"], "Title")}
          {f([...s, "newsletter", "text"], "Text")}
        </Group>
      </div>
    </div>
  )
}