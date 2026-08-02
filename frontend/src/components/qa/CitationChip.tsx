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
        'rounded-full px-2.5 py-1 text-xs cursor-pointer',
        'bg-slate-100 text-slate-600 hover:bg-slate-200',
        'dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700',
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
          <blockquote className="border-l-2 border-[#D4AF37] pl-4 italic text-muted-foreground">
            &ldquo;{citation.paragraphQuote}&rdquo;
          </blockquote>
        </div>
      )}
    </div>
  );
}
