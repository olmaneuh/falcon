'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';

interface LLMPromptViewerProps {
  prompt: string;
}

export function LLMPromptViewer({ prompt }: LLMPromptViewerProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1_500);
    } catch {
      // clipboard may be unavailable (non-secure context, permissions denied)
    }
  }

  return (
    <div className="relative bg-background border border-border rounded-md p-3">
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-2 right-2 h-6 w-6"
        onClick={handleCopy}
        aria-label="Copy prompt"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-emerald-500" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </Button>

      <ScrollArea className="h-48">
        <pre className="font-mono text-xs whitespace-pre-wrap pr-8">{prompt}</pre>
      </ScrollArea>
    </div>
  );
}
