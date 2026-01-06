import { getTripRecommendations } from '@/lib/trips';
import TripCard from '@/components/ui/TripCard';
import Link from 'next/link';

const categories = [
  { id: 'all', label: 'All Adventures' },
  { id: 'mountain', label: 'Mountain' },
  { id: 'water', label: 'Water Sports' },
  { id: 'cultural', label: 'Cultural' },
  { id: 'wildlife', label: 'Wildlife' },
  { id: 'multi-sport', label: 'Multi-Sport' },
  { id: 'expedition', label: 'Expeditions' },
];

const difficulties = [
  { id: 'all', label: 'Any Level' },
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
  { id: 'expert', label: 'Expert' },
];

const durations = [
  { id: 'all', label: 'Any Duration' },
  { id: 'short', label: '1-3 Days' },
  { id: 'medium', label: '4-7 Days' },
  { id: 'long', label: '8-14 Days' },
  { id: 'extended', label: '15+ Days' },
];

export default function BrowsePage() {
  const trips = getTripRecommendations();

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
              href="/"
              className="text-gray-600 hover:text-gray-800 text-small transition-colors"
            >
              AI Concierge
            </Link>
            <button className="px-4 py-2 bg-adventure-orange text-white rounded-lg text-small hover:bg-adventure-orange-dark transition-colors">
              Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-r from-deep-teal to-blue-900 py-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-h1-mobile md:text-h1-desktop text-white mb-4">
            Browse Adventures
          </h1>
          <p className="text-body-lg text-blue-100 max-w-2xl mx-auto">
            Explore our curated collection of adventure trips. Filter by
            category, difficulty, and more.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-gray-200 py-6">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-4 items-center">
            {/* Category Filter */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-tiny font-medium text-gray-500 mb-2">
                Category
              </label>
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-adventure-orange focus:border-transparent bg-white text-body">
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-tiny font-medium text-gray-500 mb-2">
                Difficulty
              </label>
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-adventure-orange focus:border-transparent bg-white text-body">
                {difficulties.map((diff) => (
                  <option key={diff.id} value={diff.id}>
                    {diff.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Duration Filter */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-tiny font-medium text-gray-500 mb-2">
                Duration
              </label>
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-adventure-orange focus:border-transparent bg-white text-body">
                {durations.map((dur) => (
                  <option key={dur.id} value={dur.id}>
                    {dur.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range Filter */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-tiny font-medium text-gray-500 mb-2">
                Budget
              </label>
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-adventure-orange focus:border-transparent bg-white text-body">
                <option value="all">Any Budget</option>
                <option value="budget">Under $1,500</option>
                <option value="mid">$1,500 - $3,000</option>
                <option value="premium">$3,000 - $6,000</option>
                <option value="luxury">$6,000+</option>
              </select>
            </div>
          </div>

          {/* Active Filters & Results Count */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
            <div className="text-small text-gray-600">
              Showing <span className="font-semibold">{trips.length}</span>{' '}
              adventures
            </div>
            <div className="flex items-center gap-2">
              <span className="text-small text-gray-500">Sort by:</span>
              <select className="px-3 py-1.5 border border-gray-300 rounded-lg text-small focus:outline-none focus:ring-2 focus:ring-adventure-orange">
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="duration">Duration</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Trip Grid */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="px-8 py-3 border-2 border-adventure-orange text-adventure-orange rounded-lg font-semibold hover:bg-adventure-orange hover:text-white transition-colors">
              Load More Adventures
            </button>
          </div>
        </div>
      </section>

      {/* AI CTA */}
      <section className="bg-gradient-to-r from-adventure-orange to-orange-600 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-h2-mobile md:text-h3 text-white mb-4">
            Can&apos;t Find What You&apos;re Looking For?
          </h2>
          <p className="text-body-lg text-white/90 max-w-2xl mx-auto mb-8">
            Let our AI concierge help you find the perfect adventure based on
            your unique preferences.
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-white text-adventure-orange rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Talk to AI Concierge
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-white font-bold text-xl">AdventureAI</div>
            <div className="flex gap-6 text-small">
              <Link href="/about" className="hover:text-white transition-colors">
                About
              </Link>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact
              </Link>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms
              </Link>
            </div>
            <div className="text-small">
              &copy; {new Date().getFullYear()} AdventureAI
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
