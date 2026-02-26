import { Navigation } from "@/components/navigation"
import { SearchClient } from "@/components/search-client"
import { getResources } from "@/lib/sheets"

export default async function Home() {
  const resources = await getResources()

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-10">
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold text-charcoal leading-tight">
            Find Your Path to<br />
            <span className="text-terracotta">Well-being</span>
          </h1>
          <p className="text-text-mid mt-3">
            Browse mental health professionals and resources across Nepal.
          </p>
        </div>
        <SearchClient resources={resources} />
      </main>
    </div>
  )
}