import { ListOrdered } from 'lucide-react';
import { BriefSection } from '@/components/brief/BriefSection';
import { CitationExplorer } from '@/components/brief/CitationExplorer';
import type { BriefClaim } from '@/lib/types';

interface QuarterSummarySectionProps {
  bulletPoints: BriefClaim[];
}

export function QuarterSummarySection({ bulletPoints }: QuarterSummarySectionProps) {
  return (
    <BriefSection title="Quarter Summary" icon={<ListOrdered className="h-4 w-4" />}>
      <ul className="flex flex-col gap-3">
        {bulletPoints.map((claim, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed">
            <span className="text-muted-foreground shrink-0 mt-0.5">&bull;</span>
            <CitationExplorer claim={claim} />
          </li>
        ))}
      </ul>
    </BriefSection>
  );
}
