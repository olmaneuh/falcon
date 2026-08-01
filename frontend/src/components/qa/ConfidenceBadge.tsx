import type { ConfidenceLevel } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ConfidenceBadgeProps {
  confidence: ConfidenceLevel;
}

const CONFIG: Record<ConfidenceLevel, { label: string; className: string; dotClass: string }> = {
  High: {
    label: 'High',
    className: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    dotClass: 'bg-emerald-400',
  },
  Medium: {
    label: 'Medium',
    className: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    dotClass: 'bg-amber-400',
  },
  Low: {
    label: 'Low',
    className: 'bg-red-500/20 text-red-400 border-red-500/30',
    dotClass: 'bg-red-400',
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
