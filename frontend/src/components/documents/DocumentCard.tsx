'use client';

import { CheckCircle2, FileText, Loader2, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { FinancialDocument, IngestionStatus } from '@/lib/types';

interface DocumentCardProps {
  document: FinancialDocument;
  onDelete: (id: string) => void;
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
      'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800',
    icon: <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse inline-block" />,
    progress: 25,
  },
  parsed: {
    label: 'Parsing...',
    className:
      'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800',
    icon: <Loader2 className="h-3 w-3 animate-spin inline-block" />,
    progress: 50,
  },
  chunked: {
    label: 'Embedding...',
    className:
      'bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-800',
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

export function DocumentCard({ document, onDelete }: DocumentCardProps) {
  const config = STATUS_CONFIG[document.status];

  return (
    <div className="group relative rounded-md border border-border bg-muted/50 p-2.5 flex flex-col gap-2">
      {/* Top row: icon + name + size + delete */}
      <div className="flex items-start gap-2">
        <FileText className="h-4 w-4 shrink-0 text-muted-foreground mt-0.5" />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium truncate leading-tight" title={document.filename}>
            {document.filename}
          </p>
          <p className="text-xs text-muted-foreground">{formatFileSize(document.fileSize)}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 -mt-0.5 -mr-0.5"
          onClick={() => onDelete(document.id)}
          aria-label={`Remove ${document.filename}`}
        >
          <X className="h-3 w-3" />
        </Button>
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
          document.status === 'ready' ? '[&>div]:bg-emerald-500' : '[&>div]:bg-blue-500',
        )}
      />
    </div>
  );
}
