import { getTripById, getTripRecommendations } from '@/lib/trips';
import TripCard from '@/components/ui/TripCard';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface TripPageProps {
  params: Promise<{ id: string }>;
}

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800',
  intermediate: 'bg-yellow-100 text-yellow-800',
  advanced: 'bg-orange-100 text-orange-800',
  expert: 'bg-red-100 text-red-800',
};

export default async function TripPage({ params }: TripPageProps) {
  const { id } = await params;
  const trip = getTripById(id);

  if (!trip) {
    notFound();
  }

  const otherTrips = getTripRecommendations()
    .filter((t) => t.id !== trip.id)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="text-gray-800 font-bold text-xl tracking-tight"
          >
            AdventureAI
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/browse"
              className="text-gray-600 hover:text-gray-800 text-small transition-colors"
            >
              Browse Trips
            </Link>
            <button className="px-4 py-2 bg-adventure-orange text-white rounded-lg text-small hover:bg-adventure-orange-dark transition-colors">
              Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${trip.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="container mx-auto">
            <div className="flex flex-wrap gap-2 mb-4">
              {trip.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-white/90 backdrop-blur-sm text-small font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-h1-mobile md:text-h1-desktop text-white mb-2">
              {trip.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white/90">
              <span className="flex items-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                {trip.location}
              </span>
              <span>{trip.duration}</span>
              <span
                className={`px-2 py-0.5 text-tiny font-medium rounded-full ${
                  difficultyColors[trip.difficulty]
                }`}
              >
                {trip.difficulty}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Overview */}
            <section>
              <h2 className="text-h2-mobile md:text-h3 text-gray-800 mb-4">
                Overview
              </h2>
              <p className="text-body-lg text-gray-600 leading-relaxed">
                {trip.description}
              </p>
            </section>

            {/* Highlights */}
            <section>
              <h2 className="text-h2-mobile md:text-h3 text-gray-800 mb-4">
                Highlights
              </h2>
              <ul className="space-y-3">
                {trip.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg
                      className="w-6 h-6 text-adventure-orange flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-body text-gray-700">{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Itinerary */}
            <section>
              <h2 className="text-h2-mobile md:text-h3 text-gray-800 mb-6">
                Itinerary
              </h2>
              <div className="space-y-6">
                {trip.itinerary.map((day) => (
                  <div
                    key={day.day}
                    className="bg-white rounded-xl p-6 shadow-low"
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <span className="w-10 h-10 rounded-full bg-adventure-orange/10 text-adventure-orange font-bold flex items-center justify-center">
                        {day.day}
                      </span>
                      <h3 className="text-body-lg font-semibold text-gray-800">
                        {day.title}
                      </h3>
                    </div>
                    <p className="text-body text-gray-600 mb-4">
                      {day.description}
                    </p>
                    <div className="flex flex-wrap gap-4 text-small text-gray-500">
                      <div className="flex items-center gap-2">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                          />
                        </svg>
                        {day.activities.join(', ')}
                      </div>
                      {day.meals.length > 0 && (
                        <div className="flex items-center gap-2">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                            />
                          </svg>
                          Meals: {day.meals.join(', ')}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* What's Included */}
            <section>
              <h2 className="text-h2-mobile md:text-h3 text-gray-800 mb-6">
                What&apos;s Included
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Included
                  </h3>
                  <ul className="space-y-2">
                    {trip.included.map((item, index) => (
                      <li
                        key={index}
                        className="text-small text-gray-600 flex items-start gap-2"
                      >
                        <span className="text-green-500 mt-1">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-red-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                    Not Included
                  </h3>
                  <ul className="space-y-2">
                    {trip.notIncluded.map((item, index) => (
                      <li
                        key={index}
                        className="text-small text-gray-600 flex items-start gap-2"
                      >
                        <span className="text-red-500 mt-1">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Requirements */}
            <section>
              <h2 className="text-h2-mobile md:text-h3 text-gray-800 mb-6">
                Requirements & Gear
              </h2>
              <div className="bg-white rounded-xl p-6 shadow-low space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Fitness Level
                  </h3>
                  <p className="text-body text-gray-600">
                    {trip.requirements.fitnessLevel}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Required Gear
                  </h3>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {trip.requirements.gear.map((item, index) => (
                      <li
                        key={index}
                        className="text-small text-gray-600 flex items-center gap-2"
                      >
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                {trip.requirements.vaccinations && (
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">
                      Vaccinations
                    </h3>
                    <p className="text-small text-gray-600">
                      {trip.requirements.vaccinations.join(', ')}
                    </p>
                  </div>
                )}
                {trip.requirements.visa && (
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">
                      Visa Requirements
                    </h3>
                    <p className="text-small text-gray-600">
                      {trip.requirements.visa}
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Reviews */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-h2-mobile md:text-h3 text-gray-800">
                  Reviews
                </h2>
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className={`w-5 h-5 ${
                          star <= Math.round(trip.rating)
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-body font-semibold">
                    {trip.rating}
                  </span>
                  <span className="text-small text-gray-500">
                    ({trip.reviewCount} reviews)
                  </span>
                </div>
              </div>
              <div className="space-y-6">
                {trip.reviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-white rounded-xl p-6 shadow-low"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-semibold text-gray-600">
                          {review.author.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">
                            {review.author}
                          </div>
                          <div className="text-tiny text-gray-500">
                            {review.tripDate}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg
                            key={star}
                            className={`w-4 h-4 ${
                              star <= review.rating
                                ? 'text-yellow-400'
                                : 'text-gray-300'
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                    <p className="text-body text-gray-600">{review.content}</p>
                    {review.verified && (
                      <div className="mt-3 flex items-center gap-1 text-tiny text-green-600">
                        <svg
                          className="w-4 h-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Verified Traveler
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white rounded-xl shadow-medium p-6">
                <div className="mb-4">
                  <span className="text-small text-gray-500">From</span>
                  <div className="text-h2-mobile font-bold text-gray-800">
                    ${trip.price.toLocaleString()}
                  </div>
                  <span className="text-small text-gray-500">per person</span>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-small font-medium text-gray-700 mb-2">
                      Select Dates
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-adventure-orange focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-small font-medium text-gray-700 mb-2">
                      Travelers
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-adventure-orange focus:border-transparent">
                      <option>1 Traveler</option>
                      <option>2 Travelers</option>
                      <option>3 Travelers</option>
                      <option>4+ Travelers</option>
                    </select>
                  </div>
                </div>

                <button className="w-full py-4 bg-adventure-orange text-white rounded-lg font-semibold hover:bg-adventure-orange-dark transition-colors mb-4">
                  Check Availability
                </button>

                <button className="w-full py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:border-adventure-orange hover:text-adventure-orange transition-colors flex items-center justify-center gap-2">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                  Save to Wishlist
                </button>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-3 text-small text-gray-600 mb-3">
                    <svg
                      className="w-5 h-5 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                    Free cancellation up to 30 days before
                  </div>
                  <div className="flex items-center gap-3 text-small text-gray-600">
                    <svg
                      className="w-5 h-5 text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    24/7 Customer Support
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Trips */}
        <section className="mt-16 pt-16 border-t border-gray-200">
          <h2 className="text-h2-mobile md:text-h3 text-gray-800 mb-8">
            You Might Also Like
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {otherTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
