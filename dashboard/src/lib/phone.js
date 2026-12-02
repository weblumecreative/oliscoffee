export function waNumber(phone, country = "251") {
  let d = String(phone || "").replace(/\D/g, "")
  if (d.startsWith("00")) d = d.slice(2)
  else if (d.startsWith("0")) d = country + d.slice(1)
  else if (d.length === 9) d = country + d
  return d
}