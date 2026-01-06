import ChatWidget from '@/components/ChatWidget';
import ScrollToTop from '@/components/ui/ScrollToTop';
import Link from 'next/link';

const categories = [
  {
    id: 'mountain',
    label: 'Mountain Adventures',
    tripCount: 245,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
  },
  {
    id: 'water',
    label: 'Water Sports',
    tripCount: 189,
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80',
  },
  {
    id: 'cultural',
    label: 'Cultural Expeditions',
    tripCount: 312,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
  },
  {
    id: 'wildlife',
    label: 'Wildlife Safaris',
    tripCount: 156,
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80',
  },
  {
    id: 'multi-sport',
    label: 'Multi-Sport',
    tripCount: 98,
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
  },
  {
    id: 'expedition',
    label: 'Expeditions',
    tripCount: 67,
    image: 'https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=800&q=80',
  },
];

const stats = [
  { value: '1,200+', label: 'Vetted Adventures' },
  { value: '4.8/5', label: 'Average Rating' },
  { value: '50k+', label: 'Happy Travelers' },
  { value: '85+', label: 'Countries' },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-deep-teal overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        {/* Navigation */}
        <nav className="relative z-10 flex items-center justify-between px-6 py-4 md:px-12 md:py-6">
          <div className="text-white font-bold text-xl md:text-2xl tracking-tight">
            AdventureAI
          </div>
          <div className="flex items-center gap-4 md:gap-8">
            <Link
              href="/browse"
              className="text-white/80 hover:text-white text-small md:text-body transition-colors"
            >
              Browse Trips
            </Link>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-small md:text-body transition-colors">
              Sign In
            </button>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 pt-12 md:pt-20 pb-24">
          <div className="text-center mb-10 md:mb-16">
            <h1 className="text-h1-mobile md:text-h1-desktop text-white mb-6 max-w-4xl mx-auto">
              Your Next Adventure,
              <br />
              <span className="text-adventure-orange">Powered by AI</span>
            </h1>
            <p className="text-body-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
              Tell us what excites you. Our AI concierge will match you with
              adventures you didn&apos;t know existed.
            </p>
          </div>

          {/* Chat Widget */}
          <ChatWidget />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-white/60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-16">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-h2-mobile md:text-h2-desktop text-deep-teal font-bold">
                  {stat.value}
                </div>
                <div className="text-small text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
            <div className="flex items-center gap-2 text-gray-500">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-small font-medium">Verified by Experts</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-small font-medium">24/7 Support</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-small font-medium">3,400+ Reviews</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-small font-medium">Secure Booking</span>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-h2-mobile md:text-h2-desktop text-gray-800 mb-4">
              Browse by Adventure Type
            </h2>
            <p className="text-body-lg text-gray-600 max-w-2xl mx-auto">
              Not sure where to start? Explore our curated categories.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/browse?category=${category.id}`}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundImage: `url(${category.image})` }}
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-end">
                  <h3 className="text-body md:text-body-lg font-semibold text-white">
                    {category.label}
                  </h3>
                  <p className="text-small text-white/80 mt-1">
                    {category.tripCount} adventures
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/browse"
              className="inline-flex items-center gap-2 px-8 py-4 bg-adventure-orange text-white rounded-lg font-semibold hover:bg-adventure-orange-dark transition-colors"
            >
              View All Adventures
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
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-h2-mobile md:text-h2-desktop text-gray-800 mb-4">
              How It Works
            </h2>
            <p className="text-body-lg text-gray-600 max-w-2xl mx-auto">
              Planning your adventure has never been easier.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                step: '01',
                title: 'Tell Us Your Dreams',
                description:
                  'Chat with our AI concierge about what excites you. Be as specific or vague as you want.',
              },
              {
                step: '02',
                title: 'Get Personalized Matches',
                description:
                  'Our AI analyzes thousands of trips to find the perfect matches based on your preferences.',
              },
              {
                step: '03',
                title: 'Book with Confidence',
                description:
                  'Every trip is vetted by experts. Book directly with transparent pricing and 24/7 support.',
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-adventure-orange/10 text-adventure-orange font-bold text-h3 mb-6">
                  {item.step}
                </div>
                <h3 className="text-h3 text-gray-800 mb-3">{item.title}</h3>
                <p className="text-body text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-gradient-to-r from-deep-teal to-blue-900 py-16 md:py-24">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-h2-mobile md:text-h2-desktop text-white mb-6">
            Ready to Find Your Adventure?
          </h2>
          <p className="text-body-lg text-blue-100 max-w-2xl mx-auto mb-8">
            Start a conversation with our AI concierge and discover trips
            tailored just for you.
          </p>
          <ScrollToTop className="px-8 py-4 bg-adventure-orange text-white rounded-lg font-semibold hover:bg-adventure-orange-dark transition-colors">
            Plan My Adventure
          </ScrollToTop>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-white font-bold text-xl mb-4">AdventureAI</div>
              <p className="text-small">
                AI-powered adventure travel discovery. Find trips you never knew
                existed.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Explore</h4>
              <ul className="space-y-2 text-small">
                <li><Link href="/browse" className="hover:text-white transition-colors">All Adventures</Link></li>
                <li><Link href="/browse?category=mountain" className="hover:text-white transition-colors">Mountain</Link></li>
                <li><Link href="/browse?category=water" className="hover:text-white transition-colors">Water Sports</Link></li>
                <li><Link href="/browse?category=wildlife" className="hover:text-white transition-colors">Wildlife</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-small">
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
                <li><Link href="/safety" className="hover:text-white transition-colors">Safety</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-small">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-small">
            <p>&copy; {new Date().getFullYear()} AdventureAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
