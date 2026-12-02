import express from "express"
import cors from "cors"
import helmet from "helmet"
import rateLimit from "express-rate-limit"
import crypto from "crypto"
import { neon } from "@neondatabase/serverless"
import { v2 as cloudinary } from "cloudinary"
import { config as defaults } from "../defaults.js"
import { promisify } from "util"

const sql = neon(process.env.DATABASE_URL)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const PASSWORD = process.env.ADMIN_PASSWORD
const SIGN_KEY = process.env.SESSION_SECRET
if (!PASSWORD || !SIGN_KEY) console.error("ADMIN_PASSWORD and SESSION_SECRET must be set")

// ---- Login tokens: signed, valid 12 hours, no server memory needed ----
const hmac = (body) => crypto.createHmac("sha256", SIGN_KEY || "").update(body).digest("base64url")
const makeToken = () => {
  const body = Buffer.from(JSON.stringify({ exp: Date.now() + 12 * 60 * 60 * 1000 })).toString("base64url")
  return `${body}.${hmac(body)}`
}
const validToken = (token = "") => {
  const [body, sig] = token.split(".")
  if (!body || !sig || !SIGN_KEY) return false
  const a = Buffer.from(sig)
  const b = Buffer.from(hmac(body))
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false
  try { return JSON.parse(Buffer.from(body, "base64url").toString()).exp > Date.now() } catch { return false }
}
const sha = (s) => crypto.createHash("sha256").update(String(s)).digest()
const passwordOk = (input) => !!PASSWORD && crypto.timingSafeEqual(sha(input), sha(PASSWORD))

const scrypt = promisify(crypto.scrypt)

const hashPassword = async (pw) => {
  const salt = crypto.randomBytes(16).toString("hex")
  const key = await scrypt(pw, salt, 64)
  return `${salt}:${key.toString("hex")}`
}
const verifyHash = async (pw, stored) => {
  const [salt, hex] = stored.split(":")
  const key = await scrypt(pw, salt, 64)
  const a = Buffer.from(hex, "hex")
  return a.length === key.length && crypto.timingSafeEqual(a, key)
}
// Uses the password saved in the database; falls back to ADMIN_PASSWORD until one is saved
const checkPassword = async (input) => {
  const rows = await sql`select value from settings where key = 'admin_password_hash'`
  if (rows[0]) return verifyHash(String(input), rows[0].value)
  return passwordOk(input)
}

const requireAuth = (req, res, next) => {
  if (!validToken((req.headers.authorization || "").replace("Bearer ", ""))) {
    return res.status(401).json({ error: "Unauthorized" })
  }
  next()
}
const wrap = (fn) => (req, res) =>
  fn(req, res).catch((e) => { console.error(e); res.status(500).json({ error: "Server error" }) })

// ---- App ----
const app = express()
app.set("trust proxy", 1)
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }))

const allowed = [
  "https://oliscoffeeweb.vercel.app",
  "https://oliscoffeedashboard.vercel.app",
  "http://localhost:5173",
  "http://localhost:5174",
  ...(process.env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim().replace(/\/$/, "")).filter(Boolean),
]
app.use(cors({ origin: (origin, cb) => cb(null, !origin || allowed.includes(origin)) }))
app.use(express.json({ limit: "2mb" }))

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, message: { error: "Too many attempts. Try again later." } })
const reserveLimiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 20, message: { error: "Too many requests." } })

app.get("/api/health", (_req, res) => res.json({ ok: true }))

// Public
app.get("/api/content", wrap(async (_req, res) => {
  const rows = await sql`select data from content where id = 1`
  res.set("Cache-Control", "public, max-age=0, s-maxage=30, stale-while-revalidate=300")
  res.json(rows[0]?.data ?? defaults)
}))

const clip = (v, n) => String(v ?? "").trim().slice(0, n)
app.post("/api/reservations", reserveLimiter, wrap(async (req, res) => {
  const b = req.body || {}
  const r = { name: clip(b.name, 80), phone: clip(b.phone, 30), date: clip(b.date, 20), guests: clip(b.guests, 3), note: clip(b.note, 500) }
  if (!r.name || !r.phone || !r.date) return res.status(400).json({ error: "Missing fields" })
  await sql`insert into reservations (name, phone, date, guests, note) values (${r.name}, ${r.phone}, ${r.date}, ${r.guests}, ${r.note})`
  res.json({ ok: true })
}))

app.post("/api/login", loginLimiter, wrap(async (req, res) => {
  if (!(await checkPassword(req.body?.password ?? ""))) return res.status(401).json({ error: "Wrong password" })
  res.json({ token: makeToken() })
}))

app.post("/api/change-password", requireAuth, loginLimiter, wrap(async (req, res) => {
  const { current = "", next = "" } = req.body || {}
  if (!(await checkPassword(current))) return res.status(400).json({ error: "Current password is wrong" })
  if (String(next).length < 8 || String(next).length > 200) {
    return res.status(400).json({ error: "New password must be at least 8 characters" })
  }
  const hash = await hashPassword(String(next))
  await sql`insert into settings (key, value) values ('admin_password_hash', ${hash})
            on conflict (key) do update set value = excluded.value`
  res.json({ ok: true })
}))

// Owner only
app.put("/api/content", requireAuth, wrap(async (req, res) => {
  const c = req.body
  const ok = c && c.site && c.sections && c.images && Array.isArray(c.menu?.items) && Array.isArray(c.menu?.categories)
  if (!ok) return res.status(400).json({ error: "Invalid content" })
  await sql`insert into content (id, data, updated_at) values (1, ${JSON.stringify(c)}::jsonb, now())
            on conflict (id) do update set data = excluded.data, updated_at = now()`
  res.json({ ok: true })
}))

app.post("/api/reset", requireAuth, wrap(async (_req, res) => {
  await sql`delete from content where id = 1`
  res.json({ ok: true })
}))

app.get("/api/reservations", requireAuth, wrap(async (_req, res) => {
  const rows = await sql`select id, created_at as "createdAt", name, phone, date, guests, note, status
                         from reservations order by created_at desc limit 500`
  res.json(rows)
}))

app.patch("/api/reservations/:id", requireAuth, wrap(async (req, res) => {
  const status = ["new", "confirmed", "declined"].includes(req.body?.status) ? req.body.status : null
  if (!status) return res.status(400).json({ error: "Invalid status" })
  await sql`update reservations set status = ${status} where id = ${req.params.id}`
  res.json({ ok: true })
}))

// Signature so the dashboard can upload photos straight to Cloudinary
app.post("/api/upload-signature", requireAuth, (_req, res) => {
  const timestamp = Math.round(Date.now() / 1000)
  const folder = "olis-coffee"
  const signature = cloudinary.utils.api_sign_request({ timestamp, folder }, process.env.CLOUDINARY_API_SECRET)
  res.json({ timestamp, folder, signature, cloudName: process.env.CLOUDINARY_CLOUD_NAME, apiKey: process.env.CLOUDINARY_API_KEY })
})

app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }))

export default app