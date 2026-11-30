export default function Field({ label, value, onChange, textarea, type = "text", placeholder, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-sm font-medium text-base-content/70">{label}</span>
      {textarea ? (
        <textarea className="textarea min-h-24 w-full" value={value ?? ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className="input w-full" type={type} value={value ?? ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  )
}