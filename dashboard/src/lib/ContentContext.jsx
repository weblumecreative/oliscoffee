import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { api } from "./api"

const Ctx = createContext(null)
export const useContent = () => useContext(Ctx)

export const getIn = (obj, path) => path.reduce((o, k) => o?.[k], obj)

const setIn = (obj, path, value) => {
  if (!path.length) return value
  const [k, ...rest] = path
  const copy = Array.isArray(obj) ? [...obj] : { ...obj }
  copy[k] = setIn(obj?.[k], rest, value)
  return copy
}

export function ContentProvider({ children }) {
  const [saved, setSaved] = useState(null)
  const [draft, setDraft] = useState(null)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(null)

  const notify = (message, type = "success") => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3500)
  }

  const reload = useCallback(async () => {
    const c = await api.getContent()
    setSaved(c)
    setDraft(c)
  }, [])

  useEffect(() => { reload() }, [reload])

  const update = (path, value) => setDraft((d) => setIn(d, path, value))
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft)

  const save = async () => {
    setSaving(true)
    try {
      await api.saveContent(draft)
      setSaved(draft)
      notify("Published! Refresh the website to see the changes.")
    } catch (e) {
      notify("Could not publish: " + e.message, "error")
    } finally {
      setSaving(false)
    }
  }

  const discard = () => setDraft(saved)

  return (
    <Ctx.Provider value={{ content: draft, update, dirty, saving, save, discard, reload, toast, notify }}>
      {children}
    </Ctx.Provider>
  )
}