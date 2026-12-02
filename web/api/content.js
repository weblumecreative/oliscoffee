import { neon } from "@neondatabase/serverless"

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" })
  try {
    const sql = neon(process.env.DATABASE_URL)
    const rows = await sql`select data from content where id = 1`
    // Vercel keeps a copy for 60s, so most visitors never touch the database
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=60, stale-while-revalidate=600")
    return res.status(200).json(rows[0]?.data ?? {})
  } catch (e) {
    console.error(e)
    return res.status(500).json({ error: "Server error" })
  }
}