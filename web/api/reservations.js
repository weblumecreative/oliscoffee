import { neon } from "@neondatabase/serverless"

const clip = (v, n) => String(v ?? "").trim().slice(0, n)

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" })

  let b = req.body
  if (typeof b === "string") { try { b = JSON.parse(b) } catch { b = {} } }
  b = b || {}

  // Hidden "company" field: real people leave it empty, bots fill it
  if (b.company) return res.status(200).json({ ok: true })

  const r = {
    name: clip(b.name, 80),
    phone: clip(b.phone, 30),
    date: clip(b.date, 20),
    guests: clip(b.guests, 3),
    note: clip(b.note, 500),
  }
  if (!r.name || !r.phone || !/^\d{4}-\d{2}-\d{2}$/.test(r.date)) {
    return res.status(400).json({ error: "Missing fields" })
  }

  try {
    const sql = neon(process.env.DATABASE_URL)

    // Simple spam limits (functions have no memory, so we count in the database)
    const [{ total }] = await sql`select count(*)::int as total from reservations where created_at > now() - interval '1 hour'`
    const [{ mine }] = await sql`select count(*)::int as mine from reservations where phone = ${r.phone} and created_at > now() - interval '1 hour'`
    if (total >= 60 || mine >= 3) return res.status(429).json({ error: "Too many requests" })

    await sql`insert into reservations (name, phone, date, guests, note) values (${r.name}, ${r.phone}, ${r.date}, ${r.guests}, ${r.note})`
    return res.status(200).json({ ok: true })
  } catch (e) {
    console.error(e)
    return res.status(500).json({ error: "Server error" })
  }
}