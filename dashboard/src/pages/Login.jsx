import { useState } from "react"
import { motion } from "motion/react"
import { Lock } from "lucide-react"
import { api, auth } from "../lib/api"

export default function Login({ onLogin }) {
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError("")
    try {
      const { token } = await api.login(password)
      auth.set(token)
      onLogin()
    } catch (err) {
      setError(err.message === "Wrong password" ? "Wrong password" : "Can't reach the server")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-br from-base-100 to-base-300 p-6">
      <motion.form onSubmit={submit} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="w-full max-w-sm rounded-3xl bg-base-100 p-10 shadow-2xl">
        <div className="mx-auto mb-6 grid size-14 place-items-center rounded-full bg-primary text-primary-content">
          <Lock className="size-6" />
        </div>
        <h1 className="text-center text-3xl">Oli's Dashboard</h1>
        <p className="mb-8 mt-1 text-center text-sm text-base-content/60">Owners only</p>
        <input type="password" autoFocus placeholder="Password" className="input w-full" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="mt-3 text-sm text-error">{error}</p>}
        <button className="btn btn-primary mt-5 w-full rounded-full transition-transform hover:-translate-y-0.5" disabled={busy || !password}>
          {busy ? <span className="loading loading-spinner" /> : "Sign in"}
        </button>
      </motion.form>
    </div>
  )
}