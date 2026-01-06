'use client';

import { TripRecommendation } from '@/types/chat';
import Link from 'next/link';

interface TripCardProps {
  trip: TripRecommendation;
  showReason?: boolean;
  compact?: boolean;
}

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800',
  intermediate: 'bg-yellow-100 text-yellow-800',
  advanced: 'bg-orange-100 text-orange-800',
  expert: 'bg-red-100 text-red-800',
};

export default function TripCard({
  trip,
  showReason = false,
  compact = false,
}: TripCardProps) {
  return (
    <Link href={`/trips/${trip.id}`}>
      <div
        className={`
          bg-white rounded-xl overflow-hidden shadow-low
          hover:shadow-medium transition-all duration-200
          hover:-translate-y-1 cursor-pointer
          ${compact ? 'flex' : ''}
        `}
      >
        {/* Image */}
        <div
          className={`
            relative bg-gray-200
            ${compact ? 'w-40 h-32 flex-shrink-0' : 'aspect-video'}
          `}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${trip.image})` }}
          />
          {/* Tags overlay */}
          <div className="absolute top-3 left-3 flex gap-2">
            {trip.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-white/90 backdrop-blur-sm text-tiny font-medium rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className={`p-4 ${compact ? 'flex-1' : ''}`}>
          {showReason && trip.reason && (
            <p className="text-tiny text-gray-500 italic mb-2">
              {trip.reason}
            </p>
          )}

          <h3
            className={`font-semibold text-gray-800 line-clamp-2 ${
              compact ? 'text-body' : 'text-body-lg'
            }`}
          >
            {trip.name}
          </h3>

          <div className="flex items-center gap-2 mt-2 text-small text-gray-600">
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
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span>{trip.location}</span>
          </div>

          <div className="flex items-center gap-4 mt-3">
            <span className="text-small text-gray-600">{trip.duration}</span>
            <span
              className={`px-2 py-0.5 text-tiny font-medium rounded-full ${
                difficultyColors[trip.difficulty]
              }`}
            >
              {trip.difficulty}
            </span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-3">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className={`w-4 h-4 ${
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
            <span className="text-small text-gray-600">
              ({trip.reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="mt-4 pt-3 border-t border-gray-100">
            <span className="text-tiny text-gray-500">From</span>
            <span className="ml-1 text-body-lg font-bold text-gray-800">
              ${trip.price.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
