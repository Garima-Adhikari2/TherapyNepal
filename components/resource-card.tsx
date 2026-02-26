import type { Resource } from "@/lib/sheets"

const CATEGORY_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  individual:  { bg: "#F0D5C8", text: "#C06B45", label: "Therapist"   },
  hospital:    { bg: "#C2D8D8", text: "#4A8080", label: "Hospital"    },
  clinic:      { bg: "#D8D0DF", text: "#8A7A92", label: "Clinic"      },
  ngo:         { bg: "#C5D9C6", text: "#4E7053", label: "NGO"         },
  helpline:    { bg: "#F5C5C0", text: "#C98580", label: "Helpline"    },
  association: { bg: "#E9E0D2", text: "#5C5048", label: "Association" },
}

export function ResourceCard({ resource }: { resource: Resource }) {
  const color = CATEGORY_COLORS[resource.category] ?? CATEGORY_COLORS.individual
  const initials = resource.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()

  return (
    <div style={{ background: "#FDFAF5", borderRadius: 16, padding: 20, display: "flex", gap: 16, boxShadow: "0 2px 12px rgba(80,50,30,0.08)", border: "1px solid #E9E0D2", transition: "box-shadow 0.2s" }}>

      {/* Avatar */}
      <div style={{ flexShrink: 0, width: 56, height: 56, borderRadius: "50%", background: color.bg, color: color.text, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 16 }}>
        {initials}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
          <div>
            <h3 style={{ fontFamily: "var(--font-playfair-display)", fontWeight: 700, fontSize: 18, color: "#2A2420", lineHeight: 1.3 }}>
              {resource.name}
            </h3>
            <p style={{ fontSize: 13, color: "#9A8E86", marginTop: 2 }}>
              {[resource.type, resource.qualifications, resource.workplace].filter(Boolean).join(" · ")}
            </p>
          </div>

          {/* Badge */}
          <span style={{ flexShrink: 0, fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 50, background: color.bg, color: color.text }}>
            {color.label}
          </span>
        </div>

        {/* Description */}
        {resource.description && (
          <p style={{ fontSize: 13, color: "#5C5048", marginTop: 8, lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {resource.description}
          </p>
        )}

        {/* Footer row */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 10, fontSize: 12, color: "#9A8E86" }}>
          {resource.location && <span>📍 {resource.location}</span>}
          {resource.contact && <span>📞 {resource.contact}</span>}
          {resource.website && (
            <a href={resource.website} target="_blank" rel="noopener noreferrer" style={{ color: "#C06B45" }}>
              Visit website →
            </a>
          )}
        </div>
      </div>

    </div>
  )
}