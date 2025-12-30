import ChatWidget from '@/components/ChatWidget';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-teal-600">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-10 md:mb-14">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            Find Your Next Adventure
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Tell us what you&apos;re dreaming of. Our AI concierge will match you with the perfect trip.
          </p>
        </div>
        <ChatWidget />
      </div>
    </main>
  );
}
