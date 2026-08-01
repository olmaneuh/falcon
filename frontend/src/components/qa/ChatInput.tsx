'use client';

import { useState, useRef, useCallback, KeyboardEvent } from 'react';
import { SendHorizontal } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

interface ChatInputProps {
  isLoading: boolean;
  onSend: (question: string) => Promise<void>;
}

export function ChatInput({ isLoading, onSend }: ChatInputProps) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = useCallback(async () => {
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;
    setValue('');
    await onSend(trimmed);
    textareaRef.current?.focus();
  }, [value, isLoading, onSend]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        void handleSend();
      }
    },
    [handleSend],
  );

  return (
    <div className="border-t border-border p-4">
      <div className="flex gap-3 items-end">
        <Textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          rows={3}
          placeholder="Ask a financial question about the loaded documents..."
          className="resize-none flex-1"
        />
        <Button
          onClick={() => void handleSend()}
          disabled={isLoading || !value.trim()}
          size="default"
          className="shrink-0"
        >
          <SendHorizontal className="h-4 w-4" />
          <span className="hidden sm:inline ml-1">Send</span>
        </Button>
      </div>
    </div>
  );
}
