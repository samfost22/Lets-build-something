import { Trip, TripRecommendation } from '@/types/chat';

export const sampleTrips: Trip[] = [
  {
    id: 'torres-del-paine-trek',
    name: 'Torres del Paine W Trek',
    location: 'Patagonia, Chile',
    duration: '5 Days / 4 Nights',
    difficulty: 'intermediate',
    price: 2499,
    rating: 4.9,
    reviewCount: 234,
    image: 'https://images.unsplash.com/photo-1531761535209-180857e963b9?w=800&q=80',
    tags: ['Guided', 'Trekking', 'Mountain'],
    description:
      'Experience the iconic W Trek through Torres del Paine National Park, one of the most spectacular hiking destinations in the world. Trek past glaciers, emerald lakes, and the famous granite towers.',
    highlights: [
      'Witness the iconic Torres del Paine granite towers at sunrise',
      'Trek alongside the massive Grey Glacier',
      'Stay in comfortable mountain refugios',
      'Small group experience (max 12 people)',
      'Expert bilingual guides',
    ],
    included: [
      'All accommodations (refugios and hotels)',
      'All meals during the trek',
      'Professional bilingual guide',
      'All park entrance fees',
      'Transfers from Puerto Natales',
      'Sleeping bag and trekking poles',
    ],
    notIncluded: [
      'International flights',
      'Travel insurance (required)',
      'Personal hiking gear',
      'Gratuities',
      'Alcoholic beverages',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Lake Pehoé',
        description:
          'Meet your guide in Puerto Natales and transfer to the park. Take a catamaran across Lake Pehoé with stunning views of the Cuernos del Paine.',
        activities: ['Transfer', 'Catamaran ride', 'Welcome dinner'],
        meals: ['dinner'],
        accommodation: 'Refugio Paine Grande',
      },
      {
        day: 2,
        title: 'Grey Glacier',
        description:
          'Trek to Grey Glacier viewpoint, one of the largest glaciers in the Southern Patagonian Ice Field. Watch massive icebergs calve into the lake.',
        activities: ['Trekking (11km)', 'Glacier viewing'],
        meals: ['breakfast', 'lunch', 'dinner'],
        accommodation: 'Refugio Grey',
      },
      {
        day: 3,
        title: 'French Valley',
        description:
          'Enter the spectacular French Valley, surrounded by towering granite walls and hanging glaciers. One of the most dramatic landscapes in Patagonia.',
        activities: ['Trekking (20km)', 'Valley exploration'],
        meals: ['breakfast', 'lunch', 'dinner'],
        accommodation: 'Refugio Los Cuernos',
      },
      {
        day: 4,
        title: 'Torres Base',
        description:
          'The highlight of the trek! Hike to the base of the famous Torres - three massive granite towers that give the park its name. Sunrise at the towers is unforgettable.',
        activities: ['Trekking (18km)', 'Torres viewpoint'],
        meals: ['breakfast', 'lunch', 'dinner'],
        accommodation: 'Hotel Las Torres',
      },
      {
        day: 5,
        title: 'Departure',
        description:
          'Enjoy a final breakfast with views of the park before transferring back to Puerto Natales.',
        activities: ['Transfer', 'Departure'],
        meals: ['breakfast'],
        accommodation: 'N/A',
      },
    ],
    requirements: {
      fitnessLevel:
        'Intermediate - You should be comfortable hiking 6-8 hours per day with a daypack over uneven terrain.',
      gear: [
        'Waterproof hiking boots (broken in)',
        'Layered clothing for variable weather',
        'Rain jacket and pants',
        'Warm fleece or down jacket',
        'Sun protection (hat, sunscreen, sunglasses)',
        'Water bottle (2L capacity)',
        'Headlamp',
      ],
      vaccinations: ['No specific vaccinations required'],
      visa: 'Most nationalities do not require a visa for Chile (up to 90 days)',
    },
    reviews: [
      {
        id: '1',
        author: 'Sarah M.',
        rating: 5,
        date: '2024-03-15',
        content:
          'Absolutely incredible experience! The guides were knowledgeable and the scenery was beyond anything I could have imagined. The sunrise at the Torres was a life-changing moment.',
        tripDate: 'February 2024',
        verified: true,
      },
      {
        id: '2',
        author: 'James L.',
        rating: 5,
        date: '2024-02-28',
        content:
          'Well organized trek with amazing food and comfortable refugios. The French Valley day was challenging but so rewarding. Highly recommend!',
        tripDate: 'January 2024',
        verified: true,
      },
      {
        id: '3',
        author: 'Emma K.',
        rating: 4,
        date: '2024-01-20',
        content:
          'Great trip overall. Weather was unpredictable (as expected in Patagonia) but our guide handled everything perfectly. Only giving 4 stars because the refugios were quite crowded.',
        tripDate: 'December 2023',
        verified: true,
      },
    ],
  },
  {
    id: 'bali-surf-retreat',
    name: 'Bali Surf & Yoga Retreat',
    location: 'Canggu, Bali',
    duration: '7 Days / 6 Nights',
    difficulty: 'beginner',
    price: 1899,
    rating: 4.8,
    reviewCount: 189,
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80',
    tags: ['Surf', 'Yoga', 'Wellness'],
    description:
      'Combine world-class surf lessons with daily yoga sessions at our beachfront retreat in Canggu. Perfect for beginners looking to catch their first waves while finding inner peace.',
    highlights: [
      'Daily surf lessons with professional instructors',
      'Morning and sunset yoga sessions',
      'Beachfront boutique accommodation',
      'Healthy organic meals included',
      'Visit to sacred water temple',
    ],
    included: [
      'Boutique beachfront accommodation',
      'Daily breakfast and 4 dinners',
      '5 surf lessons with equipment',
      '12 yoga sessions',
      'Airport transfers',
      'Temple visit excursion',
    ],
    notIncluded: [
      'International flights',
      'Travel insurance',
      'Additional meals',
      'Personal expenses',
      'Spa treatments',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Welcome',
        description:
          'Arrive in Bali and transfer to your beachfront accommodation. Evening welcome dinner and orientation.',
        activities: ['Airport transfer', 'Welcome dinner', 'Beach walk'],
        meals: ['dinner'],
        accommodation: 'Canggu Beach Resort',
      },
      {
        day: 2,
        title: 'First Waves',
        description:
          'Morning yoga to prepare your body, then your first surf lesson on the gentle waves of Batu Bolong beach.',
        activities: ['Sunrise yoga', 'Surf lesson', 'Sunset yoga'],
        meals: ['breakfast', 'dinner'],
        accommodation: 'Canggu Beach Resort',
      },
      {
        day: 3,
        title: 'Temple & Traditions',
        description:
          'Visit the sacred Tirta Empul water temple for a traditional purification ceremony. Afternoon free for exploration.',
        activities: ['Morning yoga', 'Temple visit', 'Cultural experience'],
        meals: ['breakfast'],
        accommodation: 'Canggu Beach Resort',
      },
      {
        day: 4,
        title: 'Surf Progression',
        description: 'Continue developing your surf skills with personalized coaching. Learn to read waves and improve your pop-up.',
        activities: ['Sunrise yoga', 'Surf lesson', 'Sunset yoga'],
        meals: ['breakfast', 'dinner'],
        accommodation: 'Canggu Beach Resort',
      },
      {
        day: 5,
        title: 'Riding Green Waves',
        description: 'Take your surfing to the next level by catching unbroken green waves. Celebrate progress with a beach bonfire.',
        activities: ['Morning yoga', 'Advanced surf session', 'Beach bonfire'],
        meals: ['breakfast', 'dinner'],
        accommodation: 'Canggu Beach Resort',
      },
      {
        day: 6,
        title: 'Free Spirit Day',
        description: 'Free day to explore Bali, get a massage, or practice surfing on your own. Final group dinner.',
        activities: ['Optional yoga', 'Free exploration', 'Farewell dinner'],
        meals: ['breakfast', 'dinner'],
        accommodation: 'Canggu Beach Resort',
      },
      {
        day: 7,
        title: 'Departure',
        description: 'Final sunrise yoga session before transfer to the airport.',
        activities: ['Sunrise yoga', 'Airport transfer'],
        meals: ['breakfast'],
        accommodation: 'N/A',
      },
    ],
    requirements: {
      fitnessLevel:
        'Beginner-friendly - Basic swimming ability required. No prior surf or yoga experience needed.',
      gear: [
        'Swimwear',
        'Reef-safe sunscreen',
        'Light, breathable clothing',
        'Sandals',
        'Yoga mat (optional - provided)',
      ],
    },
    reviews: [
      {
        id: '1',
        author: 'Michelle T.',
        rating: 5,
        date: '2024-04-01',
        content:
          'Best week of my life! I went from never surfing to actually riding waves. The yoga was the perfect complement. Staff was amazing and the food was incredible.',
        tripDate: 'March 2024',
        verified: true,
      },
      {
        id: '2',
        author: 'David R.',
        rating: 5,
        date: '2024-03-10',
        content:
          'Exceeded all expectations. The instructors were patient and made learning to surf so fun. The accommodation was beautiful with stunning sunsets every night.',
        tripDate: 'February 2024',
        verified: true,
      },
    ],
  },
  {
    id: 'serengeti-safari',
    name: 'Serengeti Great Migration Safari',
    location: 'Tanzania',
    duration: '8 Days / 7 Nights',
    difficulty: 'beginner',
    price: 5999,
    rating: 4.9,
    reviewCount: 312,
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80',
    tags: ['Safari', 'Wildlife', 'Luxury'],
    description:
      'Witness the greatest wildlife spectacle on Earth - the Great Migration. Follow millions of wildebeest and zebra across the Serengeti plains with expert guides and luxury tented camps.',
    highlights: [
      'Witness the Great Migration',
      'Big Five game viewing',
      'Hot air balloon safari option',
      'Luxury tented camp accommodation',
      'Expert naturalist guides',
      'Ngorongoro Crater excursion',
    ],
    included: [
      'All luxury tented camp accommodation',
      'All meals and beverages',
      'Private 4x4 safari vehicle',
      'Expert English-speaking guide',
      'All park fees and conservancy fees',
      'Domestic flights where applicable',
      'Airport transfers',
    ],
    notIncluded: [
      'International flights',
      'Travel insurance (required)',
      'Visa fees',
      'Hot air balloon safari ($599)',
      'Gratuities',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Arusha',
        description: 'Arrive at Kilimanjaro Airport and transfer to your luxury lodge with views of Mount Meru.',
        activities: ['Airport transfer', 'Welcome dinner'],
        meals: ['dinner'],
        accommodation: 'Arusha Coffee Lodge',
      },
      {
        day: 2,
        title: 'Tarangire National Park',
        description: 'Fly to Tarangire, famous for its massive elephant herds and ancient baobab trees.',
        activities: ['Scenic flight', 'Afternoon game drive'],
        meals: ['breakfast', 'lunch', 'dinner'],
        accommodation: 'Tarangire Treetops',
      },
      {
        day: 3,
        title: 'Ngorongoro Crater',
        description: 'Descend into the world-famous Ngorongoro Crater, a UNESCO World Heritage Site teeming with wildlife.',
        activities: ['Full day crater safari', 'Big Five viewing'],
        meals: ['breakfast', 'lunch', 'dinner'],
        accommodation: 'Ngorongoro Crater Lodge',
      },
      {
        day: 4,
        title: 'Central Serengeti',
        description: 'Enter the legendary Serengeti. Spend the afternoon on game drives searching for lions, leopards, and cheetahs.',
        activities: ['Transfer to Serengeti', 'Afternoon game drive'],
        meals: ['breakfast', 'lunch', 'dinner'],
        accommodation: 'Serengeti Migration Camp',
      },
      {
        day: 5,
        title: 'Following the Migration',
        description: 'Full day tracking the Great Migration. Witness thousands of wildebeest and zebra moving across the plains.',
        activities: ['Full day game drives', 'Migration viewing'],
        meals: ['breakfast', 'lunch', 'dinner'],
        accommodation: 'Serengeti Migration Camp',
      },
      {
        day: 6,
        title: 'Predators & Prey',
        description: 'Early morning balloon safari option. Continue exploring the Serengeti with your expert guide.',
        activities: ['Optional balloon safari', 'Game drives'],
        meals: ['breakfast', 'lunch', 'dinner'],
        accommodation: 'Serengeti Migration Camp',
      },
      {
        day: 7,
        title: 'Northern Serengeti',
        description: 'Move to the northern Serengeti for different landscapes and potential river crossing viewing.',
        activities: ['Scenic drive', 'Game viewing'],
        meals: ['breakfast', 'lunch', 'dinner'],
        accommodation: 'Lamai Serengeti',
      },
      {
        day: 8,
        title: 'Departure',
        description: 'Final morning game drive before flying back to Arusha for your departure.',
        activities: ['Morning game drive', 'Flight to Arusha'],
        meals: ['breakfast'],
        accommodation: 'N/A',
      },
    ],
    requirements: {
      fitnessLevel: 'Beginner-friendly - No physical fitness requirements. Suitable for all ages.',
      gear: [
        'Neutral-colored clothing (khaki, olive, brown)',
        'Wide-brimmed hat',
        'Binoculars',
        'Camera with zoom lens',
        'Sunscreen and sunglasses',
        'Light jacket for cool mornings',
      ],
      vaccinations: ['Yellow fever (required)', 'Typhoid', 'Hepatitis A'],
      visa: 'Visa on arrival available for most nationalities ($50)',
    },
    reviews: [
      {
        id: '1',
        author: 'Robert & Linda H.',
        rating: 5,
        date: '2024-02-20',
        content:
          'A trip of a lifetime! Seeing the migration was absolutely surreal. Our guide Joseph was incredibly knowledgeable. The camps were luxurious beyond expectation.',
        tripDate: 'January 2024',
        verified: true,
      },
    ],
  },
];

export function getTripById(id: string): Trip | undefined {
  return sampleTrips.find((trip) => trip.id === id);
}

export function getTripRecommendations(): TripRecommendation[] {
  return sampleTrips.map(({ id, name, location, duration, difficulty, price, rating, reviewCount, image, tags }) => ({
    id,
    name,
    location,
    duration,
    difficulty,
    price,
    rating,
    reviewCount,
    image,
    tags,
  }));
}

export function getTripsByCategory(category: string): TripRecommendation[] {
  const categoryMap: Record<string, string[]> = {
    mountain: ['Trekking', 'Mountain'],
    water: ['Surf', 'Diving', 'Kayaking'],
    cultural: ['Cultural'],
    wildlife: ['Safari', 'Wildlife'],
    'multi-sport': ['Multi-sport'],
    expedition: ['Expedition'],
  };

  const relevantTags = categoryMap[category] || [];

  return sampleTrips
    .filter((trip) => trip.tags.some((tag) => relevantTags.includes(tag)))
    .map(({ id, name, location, duration, difficulty, price, rating, reviewCount, image, tags }) => ({
      id,
      name,
      location,
      duration,
      difficulty,
      price,
      rating,
      reviewCount,
      image,
      tags,
    }));
}
