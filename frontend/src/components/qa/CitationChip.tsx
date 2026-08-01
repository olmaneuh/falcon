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
    <div
      role="button"
      tabIndex={0}
      onClick={() => setExpanded((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setExpanded((prev) => !prev);
        }
      }}
      className={cn(
        'bg-muted rounded-md px-2 py-1 text-xs cursor-pointer border border-border',
        'hover:border-primary transition-colors inline-block',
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
          <blockquote className="border-l-2 border-primary pl-2 italic text-muted-foreground">
            &ldquo;{citation.paragraphQuote}&rdquo;
          </blockquote>
        </div>
      )}
    </div>
  );
}
