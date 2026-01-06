export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  quickReplies?: string[];
  tripRecommendations?: TripRecommendation[];
}

export interface ChatRequest {
  messages: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}

export interface TripRecommendation {
  id: string;
  name: string;
  location: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  tags: string[];
  reason?: string;
}

export interface Trip extends TripRecommendation {
  description: string;
  highlights: string[];
  included: string[];
  notIncluded: string[];
  itinerary: ItineraryDay[];
  requirements: {
    fitnessLevel: string;
    gear: string[];
    vaccinations?: string[];
    visa?: string;
  };
  reviews: Review[];
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  activities: string[];
  meals: ('breakfast' | 'lunch' | 'dinner')[];
  accommodation: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
  tripDate: string;
  verified: boolean;
}

export type AdventureCategory =
  | 'mountain'
  | 'water'
  | 'cultural'
  | 'wildlife'
  | 'multi-sport'
  | 'expedition';
