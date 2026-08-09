'use client';

import { useEffect, useRef } from 'react';
import type { ChatMessage } from '@/lib/types';
import { Bot } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { UserMessage } from '@/components/qa/UserMessage';
import { AssistantMessage } from '@/components/qa/AssistantMessage';

interface ChatThreadProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

function LoadingSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Bot className="h-3.5 w-3.5" />
        <span className="font-medium tracking-wide uppercase">FALCON</span>
      </div>
      <div className="space-y-2">
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-4/5" />
        <Skeleton className="h-3.5 w-3/5" />
      </div>
    </div>
  );
}

export function ChatThread({ messages, isLoading }: ChatThreadProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6">
      <div className="flex flex-col gap-4 sm:gap-6 max-w-3xl mx-auto">
        {messages.map((message) => (
          <div key={message.id}>
            {message.role === 'user' ? (
              <UserMessage content={message.content} />
            ) : message.response ? (
              <AssistantMessage response={message.response} />
            ) : (
              // Error message — assistant without a structured response
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Bot className="h-3.5 w-3.5" />
                  <span className="font-medium tracking-wide uppercase">FALCON</span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground italic">
                  {message.content}
                </p>
              </div>
            )}
          </div>
        ))}
        {isLoading && <LoadingSkeleton />}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
