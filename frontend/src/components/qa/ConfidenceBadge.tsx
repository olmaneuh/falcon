import type { ConfidenceLevel } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ConfidenceBadgeProps {
  confidence: ConfidenceLevel;
}

const CONFIG: Record<ConfidenceLevel, { label: string; className: string; dotClass: string }> = {
  High: {
    label: 'High',
    className: 'bg-success/20 text-success border-success/30',
    dotClass: 'bg-success',
  },
  Medium: {
    label: 'Medium',
    className: 'bg-warning/20 text-warning border-warning/30',
    dotClass: 'bg-warning',
  },
  Low: {
    label: 'Low',
    className: 'bg-destructive/20 text-destructive border-destructive/30',
    dotClass: 'bg-destructive',
  },
};

export function ConfidenceBadge({ confidence }: ConfidenceBadgeProps) {
  const { label, className, dotClass } = CONFIG[confidence];

  return (
    <Badge variant="outline" className={cn('gap-1.5 text-xs font-medium', className)}>
      <span className={cn('h-1.5 w-1.5 rounded-full shrink-0', dotClass)} />
      {label}
    </Badge>
  );
}
