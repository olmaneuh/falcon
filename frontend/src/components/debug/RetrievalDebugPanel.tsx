'use client';

import { useDebugPanel } from '@/contexts/DebugPanelContext';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ChunkCard } from './ChunkCard';
import { VectorScoreTable } from './VectorScoreTable';
import { LLMPromptViewer } from './LLMPromptViewer';

export function RetrievalDebugPanel() {
  const { isOpen, close, debugData } = useDebugPanel();

  const sortedChunks = debugData ? [...debugData.chunks].sort((a, b) => b.score - a.score) : [];

  return (
    <Sheet
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <SheetContent
        side="right"
        className="w-[90vw] sm:w-[420px] md:w-[480px] lg:w-[540px] p-0 flex flex-col"
      >
        <SheetHeader className="px-4 py-3 sm:px-6 sm:py-4 border-b border-border shrink-0">
          <SheetTitle>Retrieval Debug</SheetTitle>
          <SheetDescription>Last query internals</SheetDescription>
        </SheetHeader>

        {debugData === null ? (
          <div className="flex-1 flex items-center justify-center px-4 sm:px-6">
            <p className="text-sm text-muted-foreground text-center">
              Submit a question to see debug data
            </p>
          </div>
        ) : (
          <ScrollArea className="flex-1">
            <div className="px-4 py-3 sm:px-6 sm:py-4 space-y-6">
              {/* Section 1 — Retrieved Chunks */}
              <section className="space-y-3">
                <h3 className="text-sm font-semibold">Retrieved Chunks</h3>
                <div className="space-y-3">
                  {sortedChunks.map((chunk, i) => (
                    <ChunkCard key={chunk.id} chunk={chunk} rank={i + 1} />
                  ))}
                </div>
              </section>

              <Separator />

              {/* Section 2 — Vector Score Summary */}
              <section className="space-y-3">
                <h3 className="text-sm font-semibold">Vector Score Summary</h3>
                <VectorScoreTable chunks={sortedChunks} />
              </section>

              <Separator />

              {/* Section 3 — LLM Prompt */}
              <section className="space-y-3">
                <h3 className="text-sm font-semibold">LLM Prompt</h3>
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-xs text-muted-foreground shrink-0">Query:</span>
                  <Badge
                    variant="secondary"
                    className="text-xs font-normal truncate max-w-[180px] sm:max-w-[260px]"
                  >
                    {debugData.query}
                  </Badge>
                </div>
                <LLMPromptViewer prompt={debugData.llmPrompt} />
              </section>
            </div>
          </ScrollArea>
        )}
      </SheetContent>
    </Sheet>
  );
}
