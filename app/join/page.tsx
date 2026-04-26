"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"

const CATEGORIES = [
  { value: "individual", label: "Individual Therapist" },
  { value: "hospital",   label: "Hospital / Department" },
  { value: "clinic",     label: "Private Clinic" },
  { value: "ngo",        label: "NGO" },
  { value: "helpline",   label: "Helpline" },
  { value: "association",label: "Professional Association" },
]

const TYPES: Record<string, string[]> = {
  individual:  ["Psychiatrist", "Clinical Psychologist", "Counseling Psychologist", "Psychotherapist", "Psychosocial Counselor", "Expressive Arts Therapist", "Other"],
  hospital:    ["Government Hospital", "Hospital Department", "Teaching Hospital"],
  clinic:      ["Private Clinic", "Telepsychiatry", "Rehabilitation Center"],
  ngo:         ["Mental Health NGO", "Community Organization"],
  helpline:    ["Crisis Helpline", "Emergency Service"],
  association: ["Professional Association", "Regulatory Body", "Training Institute"],
}

export default function JoinPage() {
  const [form, setForm] = useState({
    category: "individual",
    name: "",
    type: "",
    description: "",
    contact: "",
    location: "",
    address: "",
    website: "",
    qualifications: "",
    workplace: "",
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const set = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = async () => {
    if (!form.name || !form.category || !form.type || !form.description || !form.contact || !form.location) {
      setError("Please fill in all required fields.")
      return
    }
    setError("")
    setLoading(true)
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error("Failed")
      setSuccess(true)
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 flex items-center justify-center px-6">
          <div className="text-center max-w-md">
            <div style={{ fontSize: 64 }}>🌿</div>
            <h2 className="font-serif text-3xl font-bold text-charcoal mt-4 mb-3">
              You're on the list!
            </h2>
            <p className="text-text-mid leading-relaxed mb-6">
              Your profile has been submitted and will appear in the directory shortly.
            </p>
            <a
              href="/"
              style={{ background: "#C06B45", color: "#FDFAF5", padding: "12px 28px", borderRadius: 50, fontWeight: 600, textDecoration: "none", fontSize: 14, display: "inline-block" }}
            >
              ← Back to Search
            </a>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 max-w-2xl mx-auto w-full px-6 py-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold text-charcoal">
            Join Our Directory
          </h1>
          <p className="text-text-mid mt-2">
            Fill in your details below to be listed on TherapyNepal.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Category */}
          <div>
            <label style={labelStyle}>Category *</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
              {CATEGORIES.map((c) => (
                <button
                  key={c.value}
                  onClick={() => { set("category", c.value); set("type", "") }}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 50,
                    border: `1.5px solid ${form.category === c.value ? "#C06B45" : "#E9E0D2"}`,
                    background: form.category === c.value ? "#C06B45" : "#FDFAF5",
                    color: form.category === c.value ? "#FDFAF5" : "#5C5048",
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Type */}
          <div>
            <label style={labelStyle}>Type *</label>
            <select
              value={form.type}
              onChange={(e) => set("type", e.target.value)}
              style={inputStyle}
            >
              <option value="">Select a type...</option>
              {(TYPES[form.category] ?? []).map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          {/* Name */}
          <div>
            <label style={labelStyle}>Full Name / Organization Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="e.g. Dr. Anisha Sharma"
              style={inputStyle}
            />
          </div>

          {/* Qualifications (individuals only) */}
          {form.category === "individual" && (
            <div>
              <label style={labelStyle}>Qualifications / Credentials</label>
              <input
                type="text"
                value={form.qualifications}
                onChange={(e) => set("qualifications", e.target.value)}
                placeholder="e.g. MD Psychiatry, PhD"
                style={inputStyle}
              />
            </div>
          )}

          {/* Workplace */}
          <div>
            <label style={labelStyle}>
              {form.category === "individual" ? "Workplace / Hospital" : "Parent Organization"}
            </label>
            <input
              type="text"
              value={form.workplace}
              onChange={(e) => set("workplace", e.target.value)}
              placeholder="e.g. TUTH, Rhythm Neuropsychiatry"
              style={inputStyle}
            />
          </div>

          {/* Description */}
          <div>
            <label style={labelStyle}>Description / Services *</label>
            <textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Brief description of services offered..."
              rows={4}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          {/* Contact */}
          <div>
            <label style={labelStyle}>Contact / Phone *</label>
            <input
              type="text"
              value={form.contact}
              onChange={(e) => set("contact", e.target.value)}
              placeholder="e.g. +977 1-4412303"
              style={inputStyle}
            />
          </div>

          {/* Location */}
          <div>
            <label style={labelStyle}>City / Location *</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => set("location", e.target.value)}
              placeholder="e.g. Kathmandu"
              style={inputStyle}
            />
          </div>

          {/* Address */}
          <div>
            <label style={labelStyle}>Full Address</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => set("address", e.target.value)}
              placeholder="e.g. Maharajgunj, Kathmandu"
              style={inputStyle}
            />
          </div>

          {/* Website */}
          <div>
            <label style={labelStyle}>Website (optional)</label>
            <input
              type="text"
              value={form.website}
              onChange={(e) => set("website", e.target.value)}
              placeholder="e.g. https://yourwebsite.com"
              style={inputStyle}
            />
          </div>

          {/* Error */}
          {error && (
            <p style={{ color: "#C06B45", fontSize: 13 }}>{error}</p>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              background: loading ? "#E9E0D2" : "#C06B45",
              color: loading ? "#9A8E86" : "#FDFAF5",
              padding: "14px 28px",
              borderRadius: 50,
              border: "none",
              fontSize: 15,
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.2s",
            }}
          >
            {loading ? "Submitting..." : "Submit My Profile →"}
          </button>

        </div>
      </main>
    </div>
  )
}

const labelStyle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 600,
  color: "#2A2420",
  display: "block",
  marginBottom: 4,
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 16px",
  borderRadius: 10,
  border: "1.5px solid #E9E0D2",
  background: "#FDFAF5",
  fontSize: 14,
  color: "#2A2420",
  outline: "none",
  fontFamily: "inherit",
}