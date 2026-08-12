'use client';

import { useState } from 'react';
import type { Citation } from '@/lib/types';
import { cn } from '@/lib/utils';

interface CitationChipProps {
  citation: Citation;
  index: number;
}

export function CitationChip({ citation, index }: CitationChipProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setExpanded((prev) => !prev)}
      className={cn(
        'rounded-full px-2.5 py-1 text-xs cursor-pointer text-left',
        'bg-muted text-muted-foreground hover:bg-muted/70',
        'transition-colors inline-block',
      )}
    >
      {!expanded ? (
        <span>
          <span className="font-mono text-muted-foreground">[{index}]</span>{' '}
          <span className="text-foreground">{citation.documentName}</span>
          <span className="text-muted-foreground">, p.{citation.page}</span>
        </span>
      ) : (
        <div className="space-y-1 max-w-xs sm:max-w-sm">
          <div className="font-medium text-foreground">
            {citation.documentName}
            <span className="text-muted-foreground font-normal">
              {' '}
              — p.{citation.page}, {citation.section}
            </span>
          </div>
          <blockquote className="border-l-2 border-gold pl-4 italic text-muted-foreground">
            &ldquo;{citation.paragraphQuote}&rdquo;
          </blockquote>
        </div>
      )}
    </button>
  );
}
