import type { ReactNode } from 'react';

interface BriefSectionProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}

export function BriefSection({ title, icon, children }: BriefSectionProps) {
  return (
    <div className="bg-muted/30 rounded-lg border border-border p-4 sm:p-6">
      <div className="flex items-center gap-2">
        {icon && <span className="text-muted-foreground shrink-0">{icon}</span>}
        <h2 className="text-base font-semibold">{title}</h2>
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}
