"use client"

import { useState, useMemo } from "react"
import type { Resource } from "@/lib/sheets"
import { ResourceCard } from "./resource-card"

const TABS: { key: string; label: string; category: Resource["category"] | "all" }[] = [
  { key: "all",         label: "All",           category: "all"         },
  { key: "individual",  label: "Therapists",    category: "individual"  },
  { key: "hospital",    label: "Hospitals",     category: "hospital"    },
  { key: "clinic",      label: "Clinics",       category: "clinic"      },
  { key: "ngo",         label: "NGOs",          category: "ngo"         },
  { key: "helpline",    label: "Helplines",     category: "helpline"    },
  { key: "association", label: "Associations",  category: "association" },
]

interface Props {
  resources: Resource[]
}

export function SearchClient({ resources }: Props) {
  const [query, setQuery]   = useState("")
  const [tab, setTab]       = useState("all")

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim()

    return resources.filter((r) => {
      const matchesTab = tab === "all" || r.category === tab
      const matchesQuery =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)

      return matchesTab && matchesQuery
    })
  }, [resources, query, tab])

  // Count per tab
  const counts = useMemo(() => {
    const map: Record<string, number> = { all: resources.length }
    resources.forEach((r) => {
      map[r.category] = (map[r.category] ?? 0) + 1
    })
    return map
  }, [resources])

  return (
    <div>
      {/* Search bar */}
      <input
        type="text"
        placeholder="Search by name, location, or type..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full bg-warm-white border border-sand rounded-full px-5 py-3 text-sm outline-none focus:border-terracotta transition-colors placeholder:text-text-light mb-5 shadow-sm"
      />

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`text-sm px-4 py-1.5 rounded-full border transition-all font-medium ${
              tab === t.key
                ? "bg-terracotta text-warm-white border-terracotta"
                : "bg-warm-white border-sand text-text-mid hover:border-terracotta hover:text-terracotta"
            }`}
          >
            {t.label}
            <span className={`ml-1.5 text-xs ${tab === t.key ? "opacity-70" : "text-text-light"}`}>
              {counts[t.key] ?? 0}
            </span>
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-sm text-text-light mb-4">
        Showing <span className="font-semibold text-charcoal">{filtered.length}</span> result{filtered.length !== 1 ? "s" : ""}
      </p>

      {/* Cards */}
      {filtered.length > 0 ? (
        <div className="flex flex-col gap-4">
          {filtered.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-3xl mb-3">🌿</p>
          <h3 className="font-serif text-lg text-charcoal mb-1">No results found</h3>
          <p className="text-sm text-text-light">Try a different search term</p>
        </div>
      )}
    </div>
  )
}