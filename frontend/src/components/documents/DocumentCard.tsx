'use client';

import { CheckCircle2, FileText, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { FinancialDocument, IngestionStatus } from '@/lib/types';

interface DocumentCardProps {
  document: FinancialDocument;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const STATUS_CONFIG: Record<
  IngestionStatus,
  { label: string; className: string; icon: React.ReactNode; progress: number }
> = {
  uploaded: {
    label: 'Uploaded',
    className:
      'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    icon: <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-pulse inline-block" />,
    progress: 25,
  },
  parsed: {
    label: 'Parsing...',
    className: 'bg-[#D4AF37]/10 text-[#B4901F] border-[#D4AF37]/30 dark:text-[#D4AF37]',
    icon: <Loader2 className="h-3 w-3 animate-spin inline-block" />,
    progress: 50,
  },
  chunked: {
    label: 'Embedding...',
    className: 'bg-primary/10 text-primary border-primary/20 dark:bg-primary/15 dark:border-primary/30',
    icon: <Loader2 className="h-3 w-3 animate-spin inline-block" />,
    progress: 75,
  },
  ready: {
    label: 'Index Ready',
    className:
      'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800',
    icon: <CheckCircle2 className="h-3 w-3 inline-block" />,
    progress: 100,
  },
};

export function DocumentCard({ document }: DocumentCardProps) {
  const config = STATUS_CONFIG[document.status];

  return (
    <div className="rounded-md border border-border bg-secondary p-2.5 flex flex-col gap-2">
      {/* Top row: icon + name + size */}
      <div className="flex items-start gap-2">
        <FileText className="h-4 w-4 shrink-0 text-muted-foreground mt-0.5" />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium truncate leading-tight" title={document.filename}>
            {document.filename}
          </p>
          <p className="text-xs text-muted-foreground">{formatFileSize(document.fileSize)}</p>
        </div>
      </div>

      {/* Status badge */}
      <div className="flex items-center gap-1.5">
        <Badge
          variant="outline"
          className={cn('text-xs gap-1 py-0 px-1.5 h-5 font-normal', config.className)}
        >
          {config.icon}
          {config.label}
        </Badge>
      </div>

      {/* Progress bar */}
      <Progress
        value={config.progress}
        className={cn(
          'h-1',
          document.status === 'ready' ? '[&>div]:bg-emerald-500' : '[&>div]:bg-primary',
        )}
      />
    </div>
  );
}
