import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';

interface BriefSectionProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}

export function BriefSection({ title, icon, children }: BriefSectionProps) {
  return (
    <Card className="p-4 sm:p-6">
      <div className="flex items-center gap-2">
        {icon && <span className="text-muted-foreground shrink-0">{icon}</span>}
        <h2 className="text-base font-semibold">{title}</h2>
      </div>
      <div className="mt-4">{children}</div>
    </Card>
  );
}
