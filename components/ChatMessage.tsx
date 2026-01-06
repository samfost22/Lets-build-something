'use client';

import { ChatMessage as ChatMessageType } from '@/types/chat';
import TripCard from './ui/TripCard';

interface ChatMessageProps {
  message: ChatMessageType;
  onQuickReply?: (reply: string) => void;
  isLatest?: boolean;
}

export default function ChatMessage({
  message,
  onQuickReply,
  isLatest = false,
}: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-[85%] ${isUser ? '' : 'flex gap-3'}`}>
        {/* Avatar for assistant */}
        {!isUser && (
          <div className="w-8 h-8 rounded-full bg-deep-teal flex items-center justify-center flex-shrink-0">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        )}

        <div className="flex flex-col">
          {/* Message bubble */}
          <div
            className={`px-4 py-3 rounded-2xl shadow-low ${
              isUser
                ? 'bg-adventure-orange text-white rounded-br-md'
                : 'bg-gray-50 text-gray-800 rounded-bl-md'
            }`}
          >
            <p className="text-body leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          </div>

          {/* Trip recommendations */}
          {message.tripRecommendations &&
            message.tripRecommendations.length > 0 && (
              <div className="mt-4 space-y-3">
                {message.tripRecommendations.map((trip) => (
                  <TripCard key={trip.id} trip={trip} showReason compact />
                ))}
              </div>
            )}

          {/* Quick replies */}
          {isLatest &&
            message.quickReplies &&
            message.quickReplies.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {message.quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => onQuickReply?.(reply)}
                    className="px-4 py-2 bg-white border-2 border-adventure-orange text-adventure-orange
                             rounded-full text-small font-medium
                             hover:bg-adventure-orange hover:text-white
                             transition-colors duration-200"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
