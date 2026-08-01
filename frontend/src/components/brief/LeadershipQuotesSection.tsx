import { Quote } from 'lucide-react';
import { BriefSection } from '@/components/brief/BriefSection';
import { CitationExplorer } from '@/components/brief/CitationExplorer';
import type { BriefQuote } from '@/lib/types';

interface LeadershipQuotesSectionProps {
  quotes: BriefQuote[];
}

export function LeadershipQuotesSection({ quotes }: LeadershipQuotesSectionProps) {
  return (
    <BriefSection title="Leadership Quotes" icon={<Quote className="h-4 w-4" />}>
      <div className="flex flex-col gap-6">
        {quotes.map((q, i) => (
          <blockquote key={i} className="border-l-4 border-primary pl-4 py-2">
            <p className="text-sm italic leading-relaxed">
              <CitationExplorer claim={q.quote} />
            </p>
            <footer className="mt-2 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{q.speaker}</span> &mdash; {q.title}
            </footer>
          </blockquote>
        ))}
      </div>
    </BriefSection>
  );
}
