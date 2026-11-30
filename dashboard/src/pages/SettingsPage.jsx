import { useContent, getIn } from "../lib/ContentContext"
import { api } from "../lib/api"
import Field from "../components/Field"

export default function SettingsPage() {
  const { content, update, reload, notify } = useContent()
  const f = (path, label, extra = {}) => (
    <Field label={label} value={getIn(content, path)} onChange={(v) => update(path, v)} {...extra} />
  )

  const reset = async () => {
    if (!confirm("Reset ALL website content to the original defaults? This cannot be undone.")) return
    await api.resetContent()
    await reload()
    notify("Content reset to defaults")
  }

  return (
    <div>
      <h1 className="text-4xl">Settings</h1>
      <p className="mb-8 mt-1 text-base-content/60">Business details used across the website.</p>

      <div className="space-y-6">
        <section className="space-y-4 rounded-2xl bg-base-100 p-6 shadow-sm">
          <h2 className="text-xl">The café</h2>
          {f(["site", "name"], "Name")}
          {f(["site", "tagline"], "Tagline")}
          {f(["site", "description"], "Short description", { textarea: true })}
          <div className="grid gap-4 sm:grid-cols-2">
            {f(["site", "priceRange"], "Price range")}
            {f(["site", "currency"], "Currency")}
          </div>
        </section>

        <section className="space-y-4 rounded-2xl bg-base-100 p-6 shadow-sm">
          <h2 className="text-xl">Contact and map</h2>
          {f(["contact", "address"], "Address")}
          <div className="grid gap-4 sm:grid-cols-2">
            {f(["contact", "plusCode"], "Plus code (used for the map)")}
            {f(["contact", "phone"], "Phone")}
            {f(["contact", "email"], "Email")}
            {f(["contact", "instagram"], "Instagram link")}
          </div>
          {f(["contact", "mapsUrl"], "Google Maps link")}
        </section>

        <section className="space-y-4 rounded-2xl bg-base-100 p-6 shadow-sm">
          <h2 className="text-xl">Opening hours</h2>
          {content.hours.map((h, i) => (
            <div key={i} className="grid gap-4 sm:grid-cols-2">
              {f(["hours", i, "days"], "Days")}
              {f(["hours", i, "time"], "Hours")}
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-error/30 p-6">
          <h2 className="text-xl text-error">Danger zone</h2>
          <p className="mb-4 mt-1 text-sm text-base-content/60">Puts every text, menu item and image back to the original defaults.</p>
          <button className="btn btn-outline btn-error rounded-full" onClick={reset}>Reset all content</button>
        </section>
      </div>
    </div>
  )
}