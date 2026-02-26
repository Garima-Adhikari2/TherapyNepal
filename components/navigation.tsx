import Link from "next/link"

export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-warm-white border-b border-sand">
      <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-serif text-xl font-bold text-charcoal no-underline">
          🌿 TherapyNepal
        </Link>
        <Link
          href="/join"
          className="text-sm font-medium bg-terracotta text-warm-white px-4 py-2 rounded-full hover:opacity-90 transition-opacity"
        >
          Add Your Profile →
        </Link>
      </div>
    </nav>
  )
}