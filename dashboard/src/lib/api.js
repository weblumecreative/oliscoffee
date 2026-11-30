
const KEY = "oli_admin_token"

const API_URL = (
  import.meta.env.VITE_API_URL || ""
).replace(/\/$/, "")

export const auth = {
  get: () => localStorage.getItem(KEY),
  set: (t) => localStorage.setItem(KEY, t),
  clear: () => localStorage.removeItem(KEY),
}

async function req(path, { method = "GET", body } = {}) {
  const res = await fetch(`${API_URL}/api${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(auth.get()
        ? { Authorization: `Bearer ${auth.get()}` }
        : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  if (res.status === 401) {
    if (path === "/login") throw new Error("Wrong password")
    auth.clear()
    window.location.reload()
    throw new Error("Session expired")
  }

  if (!res.ok) throw new Error("Request failed")

  return res.json()
}

export const api = {
  login: (password) =>
    req("/login", { method: "POST", body: { password } }),

  getContent: () => req("/content"),

  saveContent: (content) =>
    req("/content", { method: "PUT", body: content }),

  resetContent: () =>
    req("/reset", { method: "POST" }),

  getReservations: () => req("/reservations"),

  patchReservation: (id, body) =>
    req(`/reservations/${id}`, { method: "PATCH", body }),
}
