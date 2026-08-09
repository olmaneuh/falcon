'use client';

import { Loader2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBriefGeneration } from '@/hooks/useBriefGeneration';
import { BriefDashboard } from '@/components/brief/BriefDashboard';
import { GeneratingOverlay } from '@/components/brief/GeneratingOverlay';

export default function BriefPage() {
  const { state, brief, generate } = useBriefGeneration();

  return (
    <div className="flex flex-col h-full">
      {/* Page header */}
      <div className="border-b border-border px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <h1 className="text-lg font-semibold truncate">Intelligence Brief</h1>
          <p className="text-muted-foreground text-sm mt-0.5 truncate sm:whitespace-normal">
            AI-generated executive analysis from your documents
          </p>
        </div>

        <Button onClick={generate} disabled={state === 'generating'} className="shrink-0">
          {state === 'generating' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Zap className="h-4 w-4" />
          )}
          <span className="hidden sm:inline">Generate Intelligence Brief</span>
        </Button>
      </div>

      {/* Content area */}
      <div className="flex-1 min-h-0">
        {state === 'idle' && <IdleEmptyState onGenerate={generate} />}
        {state === 'generating' && <GeneratingOverlay />}
        {state === 'ready' && brief && <BriefDashboard brief={brief} />}
        {state === 'error' && <ErrorState onRetry={generate} />}
      </div>
    </div>
  );
}

function IdleEmptyState({ onGenerate }: { onGenerate: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 h-full text-center px-4">
      <div className="flex items-center justify-center h-14 w-14 rounded-full bg-muted">
        <Zap className="h-6 w-6 text-muted-foreground" />
      </div>
      <div>
        <p className="font-semibold text-base">No brief generated yet</p>
        <p className="text-sm text-muted-foreground mt-1 max-w-xs">
          Click &ldquo;Generate Intelligence Brief&rdquo; above to analyze your documents and
          produce an AI executive summary.
        </p>
      </div>
      <Button variant="outline" size="sm" onClick={onGenerate}>
        <Zap className="h-3.5 w-3.5" />
        Generate now
      </Button>
    </div>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 h-full text-center px-4">
      <p className="font-semibold text-base text-destructive">Brief generation failed</p>
      <p className="text-sm text-muted-foreground max-w-xs">
        Something went wrong while generating the brief. Please try again.
      </p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        <Zap className="h-3.5 w-3.5" />
        Retry
      </Button>
    </div>
  );
}
