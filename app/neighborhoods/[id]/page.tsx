import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getNeighborhood,
  getItinerariesByNeighborhood,
  getFoodSpotsByNeighborhood,
} from "@/lib/data";
import Header from "@/components/Header";

export default async function NeighborhoodPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const neighborhood = getNeighborhood(id);

  if (!neighborhood) {
    notFound();
  }

  const itineraries = getItinerariesByNeighborhood(id);
  const foodSpots = getFoodSpotsByNeighborhood(id);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-4"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to neighborhoods
          </Link>
          <div className="flex items-baseline gap-4">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900">
              {neighborhood.name}
            </h1>
            <span className="text-2xl text-gray-500">{neighborhood.nameJp}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Neighborhood Info */}
        <div className="mb-12 rounded-2xl bg-white p-8 shadow-lg">
          <p className="text-lg text-gray-700 mb-6">
            {neighborhood.description}
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⏱</span>
              <div>
                <div className="font-semibold text-gray-900">Walking Time</div>
                <div className="text-gray-600">{neighborhood.walkingTime}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">🕐</span>
              <div>
                <div className="font-semibold text-gray-900">Best Time</div>
                <div className="text-gray-600">{neighborhood.bestTime}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✨</span>
              <div>
                <div className="font-semibold text-gray-900 mb-2">Vibe</div>
                <div className="flex flex-wrap gap-2">
                  {neighborhood.vibe.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full bg-orange-100 px-2.5 py-1 text-xs font-medium text-orange-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Itineraries Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Walking Itineraries
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {itineraries.map((itinerary) => (
              <Link
                key={itinerary.id}
                href={`/itineraries/${itinerary.id}`}
                className="group rounded-xl bg-white p-6 shadow-md transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                    {itinerary.title}
                  </h3>
                  <svg
                    className="h-5 w-5 text-gray-400 group-hover:text-orange-600 transition-colors"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>

                <p className="text-gray-600 mb-4">{itinerary.description}</p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {itinerary.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                    </svg>
                    {itinerary.distance}
                  </span>
                  <span className="capitalize flex items-center gap-1">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                      />
                    </svg>
                    {itinerary.difficulty}
                  </span>
                  <span className="flex items-center gap-1">
                    📍 {itinerary.stops.length} stops
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Food Spots Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Food & Drink Spots
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {foodSpots.map((spot) => (
              <div
                key={spot.id}
                className="rounded-xl bg-white p-6 shadow-md"
              >
                <div className="mb-3">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {spot.name}
                    </h3>
                    <span className="text-orange-600 font-medium">
                      {spot.priceRange}
                    </span>
                  </div>
                  {spot.nameJp && (
                    <div className="text-sm text-gray-500 mb-2">
                      {spot.nameJp}
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                      {spot.type}
                    </span>
                    <span className="text-sm text-gray-600">{spot.cuisine}</span>
                  </div>
                </div>

                {spot.description && (
                  <p className="text-sm text-gray-600 mb-3">
                    {spot.description}
                  </p>
                )}

                {spot.mustTry && spot.mustTry.length > 0 && (
                  <div className="mb-3">
                    <div className="text-xs font-semibold text-gray-700 mb-1">
                      Must Try:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {spot.mustTry.map((item) => (
                        <span
                          key={item}
                          className="text-xs text-gray-600 bg-orange-50 rounded px-2 py-0.5"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {spot.hours && (
                  <div className="text-xs text-gray-500 mt-2">
                    🕐 {spot.hours}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
