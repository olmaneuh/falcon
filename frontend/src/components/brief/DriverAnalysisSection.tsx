import { BarChart3, ArrowRight } from 'lucide-react';
import { BriefSection } from '@/components/brief/BriefSection';
import { CitationExplorer } from '@/components/brief/CitationExplorer';
import type { BriefClaim } from '@/lib/types';

interface DriverAnalysisSectionProps {
  drivers: BriefClaim[];
}

export function DriverAnalysisSection({ drivers }: DriverAnalysisSectionProps) {
  return (
    <BriefSection title="Driver Analysis" icon={<BarChart3 className="h-4 w-4" />}>
      <div className="flex flex-col gap-4">
        {drivers.map((driver, i) => (
          <div key={i} className="flex gap-2 text-sm leading-relaxed">
            <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <CitationExplorer claim={driver} />
          </div>
        ))}
      </div>
    </BriefSection>
  );
}
