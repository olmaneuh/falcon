import { TrendingUp } from 'lucide-react';
import { BriefSection } from '@/components/brief/BriefSection';
import type { KeyMetric } from '@/lib/types';

interface KeyMetricsSectionProps {
  metrics: KeyMetric[];
}

export function KeyMetricsSection({ metrics }: KeyMetricsSectionProps) {
  return (
    <BriefSection title="Key Metrics" icon={<TrendingUp className="h-4 w-4" />}>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {metrics.map((metric, i) => (
          <div key={i} className="bg-background rounded-md border border-border p-4 text-center">
            <p className="text-2xl font-bold font-mono">{metric.value}</p>
            <p className="text-xs text-muted-foreground mt-1 leading-tight">{metric.label}</p>
            <span className="inline-block mt-2 text-[10px] font-medium text-muted-foreground bg-muted rounded px-1.5 py-0.5">
              {metric.period}
            </span>
          </div>
        ))}
      </div>
    </BriefSection>
  );
}
