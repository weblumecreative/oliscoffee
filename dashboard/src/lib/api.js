export const BASE = import.meta.env.VITE_API_URL || "https://oliscoffee.onrender.com"
const KEY = "oli_admin_token"
export const auth = {
  get: () => localStorage.getItem(KEY),
  set: (t) => localStorage.setItem(KEY, t),
  clear: () => localStorage.removeItem(KEY),
}

async function req(path, { method = "GET", body } = {}) {
  const res = await fetch(`${BASE}/api${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(auth.get() ? { Authorization: `Bearer ${auth.get()}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (res.status === 401) {
    if (path === "/login") throw new Error("Wrong password")
    auth.clear()
    window.location.reload() // token expired → back to the login screen
    throw new Error("Session expired")
  }
  if (!res.ok) {
    let msg = "Request failed"
    try { msg = (await res.json()).error || msg } catch { /* keep default */ }
    throw new Error(msg)
  }
  return res.json()
}

export const api = {
  login: (password) => req("/login", { method: "POST", body: { password } }),
  changePassword: (current, next) => req("/change-password", { method: "POST", body: { current, next } }),
  getContent: () => req("/content"),
  saveContent: (content) => req("/content", { method: "PUT", body: content }),
  resetContent: () => req("/reset", { method: "POST" }),
  getReservations: () => req("/reservations"),
  patchReservation: (id, body) => req(`/reservations/${id}`, { method: "PATCH", body }),
  uploadSignature: () => req("/upload-signature", { method: "POST" }),
}