import Link from "next/link"
import { MapPin, ArrowRight } from "lucide-react"

const US_STATES = [
  { name: "Alabama", slug: "alabama", count: 6 },
  { name: "Alaska", slug: "alaska", count: 3 },
  { name: "Arizona", slug: "arizona", count: 9 },
  { name: "Arkansas", slug: "arkansas", count: 5 },
  { name: "California", slug: "california", count: 24 },
  { name: "Colorado", slug: "colorado", count: 8 },
  { name: "Connecticut", slug: "connecticut", count: 6 },
  { name: "Delaware", slug: "delaware", count: 4 },
  { name: "Florida", slug: "florida", count: 15 },
  { name: "Georgia", slug: "georgia", count: 9 },
  { name: "Hawaii", slug: "hawaii", count: 3 },
  { name: "Idaho", slug: "idaho", count: 4 },
  { name: "Illinois", slug: "illinois", count: 12 },
  { name: "Indiana", slug: "indiana", count: 7 },
  { name: "Iowa", slug: "iowa", count: 5 },
  { name: "Kansas", slug: "kansas", count: 5 },
  { name: "Kentucky", slug: "kentucky", count: 6 },
  { name: "Louisiana", slug: "louisiana", count: 7 },
  { name: "Maine", slug: "maine", count: 3 },
  { name: "Maryland", slug: "maryland", count: 8 },
  { name: "Massachusetts", slug: "massachusetts", count: 9 },
  { name: "Michigan", slug: "michigan", count: 8 },
  { name: "Minnesota", slug: "minnesota", count: 7 },
  { name: "Mississippi", slug: "mississippi", count: 4 },
  { name: "Missouri", slug: "missouri", count: 7 },
  { name: "Montana", slug: "montana", count: 3 },
  { name: "Nebraska", slug: "nebraska", count: 4 },
  { name: "Nevada", slug: "nevada", count: 6 },
  { name: "New Hampshire", slug: "new-hampshire", count: 4 },
  { name: "New Jersey", slug: "new-jersey", count: 7 },
  { name: "New Mexico", slug: "new-mexico", count: 5 },
  { name: "New York", slug: "new-york", count: 14 },
  { name: "North Carolina", slug: "north-carolina", count: 8 },
  { name: "North Dakota", slug: "north-dakota", count: 3 },
  { name: "Ohio", slug: "ohio", count: 10 },
  { name: "Oklahoma", slug: "oklahoma", count: 6 },
  { name: "Oregon", slug: "oregon", count: 7 },
  { name: "Pennsylvania", slug: "pennsylvania", count: 11 },
  { name: "Rhode Island", slug: "rhode-island", count: 3 },
  { name: "South Carolina", slug: "south-carolina", count: 6 },
  { name: "South Dakota", slug: "south-dakota", count: 3 },
  { name: "Tennessee", slug: "tennessee", count: 8 },
  { name: "Texas", slug: "texas", count: 18 },
  { name: "Utah", slug: "utah", count: 5 },
  { name: "Vermont", slug: "vermont", count: 3 },
  { name: "Virginia", slug: "virginia", count: 7 },
  { name: "Washington", slug: "washington", count: 9 },
  { name: "West Virginia", slug: "west-virginia", count: 4 },
  { name: "Wisconsin", slug: "wisconsin", count: 6 },
  { name: "Wyoming", slug: "wyoming", count: 3 },
]

export function StateBrowser() {
  return (
    <section id="states" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#0A1628]">
              Browse by State
            </h2>
            <p className="mt-2 text-[#64748B]">
              Find family law information specific to your state
            </p>
          </div>
          <Link
            href="/states"
            className="hidden sm:flex items-center gap-1 text-[#0066FF] hover:text-[#3385FF] font-medium text-sm"
          >
            View All States
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {US_STATES.map((state) => (
            <Link
              key={state.slug}
              href={`/state/${state.slug}`}
              className="group flex items-center gap-2 p-3 bg-[#F8FAFC] hover:bg-[#0066FF] rounded-lg transition-colors"
            >
              <MapPin className="h-4 w-4 text-[#64748B] group-hover:text-white flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#0A1628] group-hover:text-white truncate">
                  {state.name}
                </p>
                <p className="text-xs text-[#64748B] group-hover:text-white/70">
                  {state.count} videos
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 sm:hidden">
          <Link
            href="/states"
            className="flex items-center justify-center gap-1 text-[#0066FF] hover:text-[#3385FF] font-medium text-sm"
          >
            View All States
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
