import Link from "next/link";
import { getNeighborhoods } from "@/lib/data";
import Header from "@/components/Header";

export default function Home() {
  const neighborhoods = getNeighborhoods();

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <Header />

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Discover Kyoto by Walking
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Explore curated walking itineraries through Kyoto&apos;s most enchanting neighborhoods.
            Discover ancient temples, matcha tea houses, and hidden cultural gems.
          </p>
        </div>

        {/* Neighborhoods Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 lg:gap-12">
          {neighborhoods.map((neighborhood) => (
            <Link
              key={neighborhood.id}
              href={`/neighborhoods/${neighborhood.id}`}
              className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-baseline gap-3 mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                    {neighborhood.name}
                  </h3>
                  <span className="text-xl text-gray-500">{neighborhood.nameJp}</span>
                </div>

                <p className="text-gray-600 mb-6 flex-grow">
                  {neighborhood.description}
                </p>

                <div className="space-y-3">
                  {/* Vibe Tags */}
                  <div className="flex flex-wrap gap-2">
                    {neighborhood.vibe.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Info */}
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>⏱ {neighborhood.walkingTime}</span>
                    <span>•</span>
                    <span>🕐 {neighborhood.bestTime}</span>
                  </div>
                </div>

                {/* Arrow indicator */}
                <div className="absolute bottom-8 right-8 text-gray-400 group-hover:text-orange-600 transition-colors">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Info Box */}
        <div className="mt-16 rounded-xl bg-orange-50 p-8 border border-orange-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            How to use Burabura
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-orange-500">•</span>
              <span>Choose a neighborhood that matches your vibe</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500">•</span>
              <span>Browse curated walking itineraries with food spots and attractions</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500">•</span>
              <span>Save and customize itineraries to match your schedule</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500">•</span>
              <span>View everything on an interactive map</span>
            </li>
          </ul>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            Built for wanderers who love walking, exploring, and eating their way through Kyoto
          </p>
        </div>
      </footer>
    </div>
  );
}
