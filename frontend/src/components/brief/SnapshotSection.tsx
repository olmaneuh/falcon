import { Building2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { BriefSection } from '@/components/brief/BriefSection';
import type { IntelligenceBrief } from '@/lib/types';

interface SnapshotSectionProps {
  brief: IntelligenceBrief;
}

export function SnapshotSection({ brief }: SnapshotSectionProps) {
  const { companyName, ticker, period, documentsAnalyzed } = brief.snapshot;

  return (
    <BriefSection title="Snapshot" icon={<Building2 className="h-4 w-4" />}>
      <div className="flex flex-col gap-3">
        <div>
          <p className="text-xl font-bold">
            {companyName}{' '}
            <span className="text-base font-normal text-muted-foreground">({ticker})</span>
          </p>
          <p className="text-sm text-muted-foreground mt-0.5">{period}</p>
        </div>

        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
            Documents Analyzed
          </p>
          <div className="flex flex-wrap gap-2">
            {documentsAnalyzed.map((doc) => (
              <Badge key={doc} variant="secondary" className="text-xs font-normal">
                {doc}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </BriefSection>
  );
}
