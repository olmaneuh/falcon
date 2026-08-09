'use client';

import { Bug } from 'lucide-react';
import { useChat } from '@/hooks/useChat';
import { ChatThread } from '@/components/qa/ChatThread';
import { ChatInput } from '@/components/qa/ChatInput';
import { Button } from '@/components/ui/button';
import { useDebugPanel } from '@/contexts/DebugPanelContext';

export default function Home() {
  const { messages, isLoading, sendMessage } = useChat();
  const { toggle } = useDebugPanel();

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <h1 className="text-lg font-semibold tracking-tight truncate">Financial Q&amp;A</h1>
          <p className="text-muted-foreground text-sm truncate sm:whitespace-normal">
            Ask questions about your loaded documents
          </p>
        </div>

        <Button onClick={toggle} aria-label="Toggle debug panel" className="shrink-0">
          <Bug className="h-4 w-4" />
          <span className="hidden sm:inline">Retrieval Debug Panel</span>
        </Button>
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
