'use client';

import type { KeyboardEvent } from 'react';
import { BookOpen } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import type { BriefClaim } from '@/lib/types';

interface CitationExplorerProps {
  claim: BriefClaim;
}

export function CitationExplorer({ claim }: CitationExplorerProps) {
  const { citation } = claim;

  function handleKeyDown(e: KeyboardEvent<HTMLSpanElement>) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      // Radix PopoverTrigger responds to pointer events; simulate click
      (e.currentTarget as HTMLElement).click();
    }
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <span
          role="button"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="border-b border-dotted border-primary/60 cursor-pointer hover:border-primary transition-colors"
        >
          {claim.text}
        </span>
      </PopoverTrigger>

      <PopoverContent
        className="w-[calc(100vw-2rem)] sm:w-80"
        align="start"
        side="top"
        collisionPadding={16}
      >
        <div className="flex flex-col gap-3">
          {/* Header */}
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            <BookOpen className="h-3.5 w-3.5" />
            Source
          </div>

          {/* Document name */}
          <p className="text-sm font-semibold leading-tight">{citation.documentName}</p>

          {/* Page / section */}
          <p className="text-xs text-muted-foreground">
            Page {citation.page} &middot; {citation.section}
          </p>

          {/* Paragraph quote */}
          <blockquote className="text-xs italic text-muted-foreground border-l-2 border-[#D4AF37] pl-4 leading-relaxed">
            &ldquo;{citation.paragraphQuote}&rdquo;
          </blockquote>
        </div>
      </PopoverContent>
    </Popover>
  );
}
