import { AlertTriangle } from 'lucide-react';
import { BriefSection } from '@/components/brief/BriefSection';
import { CitationExplorer } from '@/components/brief/CitationExplorer';
import { Badge } from '@/components/ui/badge';
import type { BriefRisk } from '@/lib/types';
import { cn } from '@/lib/utils';

interface RiskSummarySectionProps {
  risks: BriefRisk[];
}

const CATEGORY_CLASSES: Record<BriefRisk['category'], string> = {
  Operational: 'bg-amber-500/15 text-amber-600 border-amber-500/30 dark:text-amber-400',
  Market: 'bg-blue-500/15 text-blue-600 border-blue-500/30 dark:text-blue-400',
  Regulatory: 'bg-red-500/15 text-red-600 border-red-500/30 dark:text-red-400',
};

export function RiskSummarySection({ risks }: RiskSummarySectionProps) {
  return (
    <BriefSection title="Risk Summary" icon={<AlertTriangle className="h-4 w-4" />}>
      <div className="flex flex-col gap-4">
        {risks.map((risk, i) => (
          <div key={i} className="flex gap-3 text-sm leading-relaxed">
            <Badge
              variant="outline"
              className={cn('shrink-0 self-start mt-0.5', CATEGORY_CLASSES[risk.category])}
            >
              {risk.category}
            </Badge>
            <CitationExplorer claim={risk.description} />
          </div>
        ))}
      </div>
    </BriefSection>
  );
}
