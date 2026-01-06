'use client';

import { useState, useEffect, useRef } from 'react';
import { ChatMessage as ChatMessageType } from '@/types/chat';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';

const INITIAL_MESSAGE: ChatMessageType = {
  id: 'initial',
  role: 'assistant',
  content:
    "Hey! I'm your adventure travel concierge. Whether you're dreaming of surfing in Bali, trekking through Patagonia, or diving in the Maldives - I'm here to help you find the perfect trip. What kind of adventure are you looking for?",
  quickReplies: [
    'Surf trip somewhere warm',
    'Mountain trekking adventure',
    'Wildlife safari',
    'Surprise me!',
  ],
};

function TypingIndicator() {
  return (
    <div className="flex justify-start mb-4">
      <div className="flex gap-3">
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
        <div className="bg-gray-50 rounded-2xl rounded-bl-md px-4 py-3 shadow-low">
          <div className="flex gap-1.5">
            <span
              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
              style={{ animationDelay: '0ms', animationDuration: '1s' }}
            />
            <span
              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
              style={{ animationDelay: '150ms', animationDuration: '1s' }}
            />
            <span
              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
              style={{ animationDelay: '300ms', animationDuration: '1s' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChatWidget() {
  const [messages, setMessages] = useState<ChatMessageType[]>([INITIAL_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const sendMessage = async (content: string) => {
    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      role: 'user',
      content,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const assistantMessage: ChatMessageType = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: '',
    };

    try {
      const messagesToSend = [...messages, userMessage]
        .filter((m) => m.id !== 'initial')
        .map((m) => ({ role: m.role, content: m.content }));

      if (messagesToSend.length === 1) {
        messagesToSend.unshift({
          role: 'assistant',
          content: INITIAL_MESSAGE.content,
        });
      }

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: messagesToSend }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No reader available');
      }

      // Add the assistant message once we start receiving content
      let hasAddedMessage = false;
      let accumulatedContent = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulatedContent += chunk;

        if (!hasAddedMessage) {
          setMessages((prev) => [
            ...prev,
            { ...assistantMessage, content: accumulatedContent },
          ]);
          hasAddedMessage = true;
        } else {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMessage.id
                ? { ...m, content: accumulatedContent }
                : m
            )
          );
        }
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages((prev) => [
        ...prev,
        {
          ...assistantMessage,
          content:
            'Sorry, I had trouble processing that. Could you try again?',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickReply = (reply: string) => {
    sendMessage(reply);
  };

  const lastMessageIndex = messages.length - 1;

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-floating overflow-hidden flex flex-col h-[600px] md:h-[650px]">
      {/* Header */}
      <div className="bg-gradient-to-r from-deep-teal to-deep-teal/90 text-white px-6 py-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
          <svg
            className="w-6 h-6"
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
        <div>
          <h2 className="font-semibold">Adventure Concierge</h2>
          <p className="text-small text-white/80">AI-powered trip planning</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
        {messages.map((message, index) => (
          <ChatMessage
            key={message.id}
            message={message}
            onQuickReply={handleQuickReply}
            isLatest={index === lastMessageIndex && !isLoading}
          />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <ChatInput onSend={sendMessage} disabled={isLoading} />
    </div>
  );
}
