'use client';

import { useChat } from '@/hooks/useChat';
import { ChatThread } from '@/components/qa/ChatThread';
import { ChatInput } from '@/components/qa/ChatInput';

export default function Home() {
  const { messages, isLoading, sendMessage } = useChat();

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border px-6 py-4 shrink-0">
        <h1 className="text-lg font-semibold tracking-tight">Financial Q&amp;A</h1>
        <p className="text-muted-foreground text-sm">Ask questions about your loaded documents</p>
      </div>

      {/* Scrollable message thread */}
      <ChatThread messages={messages} isLoading={isLoading} />

      {/* Sticky bottom input */}
      <div className="shrink-0">
        <ChatInput isLoading={isLoading} onSend={sendMessage} />
      </div>
    </div>
  );
}
