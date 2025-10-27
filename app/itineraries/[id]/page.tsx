import Link from "next/link";
import { notFound } from "next/navigation";
import { getItinerary, getNeighborhood, getFoodSpot } from "@/lib/data";
import Map from "@/components/Map";
import SaveButton from "@/components/SaveButton";

export default async function ItineraryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const itinerary = getItinerary(id);

  if (!itinerary) {
    notFound();
  }

  const neighborhood = getNeighborhood(itinerary.neighborhoodId);

  if (!neighborhood) {
    notFound();
  }

  // Prepare map markers
  const markers = itinerary.stops.map((stop, index) => ({
    position: stop.coordinates,
    title: stop.name,
    description: stop.description,
    number: index + 1,
  }));

  // Calculate center point for map
  const centerLat =
    itinerary.stops.reduce((sum, stop) => sum + stop.coordinates.lat, 0) /
    itinerary.stops.length;
  const centerLng =
    itinerary.stops.reduce((sum, stop) => sum + stop.coordinates.lng, 0) /
    itinerary.stops.length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Link
            href={`/neighborhoods/${neighborhood.id}`}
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
            Back to {neighborhood.name}
          </Link>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-2">
                {itinerary.title}
              </h1>
              <p className="text-lg text-gray-600">{itinerary.description}</p>
            </div>
            <SaveButton itinerary={itinerary} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Quick Info */}
        <div className="mb-8 grid gap-4 sm:grid-cols-4 rounded-xl bg-white p-6 shadow-md">
          <div className="flex items-center gap-3">
            <svg
              className="h-6 w-6 text-orange-600"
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
            <div>
              <div className="text-sm text-gray-500">Duration</div>
              <div className="font-semibold text-gray-900">
                {itinerary.duration}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <svg
              className="h-6 w-6 text-orange-600"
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
            <div>
              <div className="text-sm text-gray-500">Distance</div>
              <div className="font-semibold text-gray-900">
                {itinerary.distance}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <svg
              className="h-6 w-6 text-orange-600"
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
            <div>
              <div className="text-sm text-gray-500">Difficulty</div>
              <div className="font-semibold text-gray-900 capitalize">
                {itinerary.difficulty}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">📍</span>
            <div>
              <div className="text-sm text-gray-500">Stops</div>
              <div className="font-semibold text-gray-900">
                {itinerary.stops.length} places
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Stops List */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Itinerary Stops
            </h2>
            <div className="space-y-4">
              {itinerary.stops.map((stop, index) => {
                const foodSpot = stop.foodSpotId
                  ? getFoodSpot(stop.foodSpotId)
                  : null;

                return (
                  <div
                    key={index}
                    className="rounded-xl bg-white p-6 shadow-md"
                  >
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 text-white font-bold">
                          {index + 1}
                        </div>
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                              {stop.name}
                            </h3>
                            {stop.nameJp && (
                              <div className="text-sm text-gray-500">
                                {stop.nameJp}
                              </div>
                            )}
                          </div>
                          <div className="text-sm text-gray-500">
                            {stop.time}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mb-3">
                          <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                            {stop.type}
                          </span>
                          <span className="text-sm text-gray-600">
                            ⏱ {stop.duration}
                          </span>
                        </div>

                        <p className="text-gray-600 mb-3">{stop.description}</p>

                        {stop.notes && (
                          <div className="rounded-lg bg-orange-50 p-3 text-sm text-gray-700">
                            💡 {stop.notes}
                          </div>
                        )}

                        {foodSpot && foodSpot.mustTry && (
                          <div className="mt-3">
                            <div className="text-xs font-semibold text-gray-700 mb-1">
                              Must Try:
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {foodSpot.mustTry.map((item) => (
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
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tips */}
            {itinerary.tips && itinerary.tips.length > 0 && (
              <div className="mt-8 rounded-xl bg-white p-6 shadow-md">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Tips for this itinerary
                </h3>
                <ul className="space-y-2">
                  {itinerary.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-orange-500 mt-1">•</span>
                      <span className="text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Map */}
          <div className="lg:sticky lg:top-8 h-fit">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Map</h2>
            <div className="rounded-xl bg-white p-4 shadow-md">
              <Map
                center={{ lat: centerLat, lng: centerLng }}
                markers={markers}
                zoom={14}
                className="h-[600px]"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
