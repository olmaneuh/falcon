'use client';

import { CheckCircle2, FileText, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { FinancialDocument, IngestionStatus } from '@/lib/types';

interface DocumentCardProps {
  document: FinancialDocument;
}

/**
 * Formats a byte count into a readable size string.
 *
 * @param bytes - The file size in bytes.
 * @returns A formatted string (e.g. "512 B", "2.4 KB", or "5.0 MB").
 */
function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// Maps each ingestion status to its badge label, styling, icon, and progress percentage.
const STATUS_DISPLAY_CONFIG: Record<
  IngestionStatus,
  { label: string; className: string; icon: React.ReactNode; progress: number }
> = {
  uploaded: {
    label: 'Uploaded',
    className: 'bg-muted text-muted-foreground border-border',
    icon: (
      <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse inline-block" />
    ),
    progress: 25,
  },
  parsed: {
    label: 'Parsing...',
    className: 'bg-gold/10 text-gold-foreground border-gold/30',
    icon: <Loader2 className="h-3 w-3 animate-spin inline-block" />,
    progress: 50,
  },
  chunked: {
    label: 'Embedding...',
    className:
      'bg-primary/10 text-primary border-primary/20 dark:bg-primary/15 dark:border-primary/30',
    icon: <Loader2 className="h-3 w-3 animate-spin inline-block" />,
    progress: 75,
  },
  ready: {
    label: 'Index Ready',
    className: 'bg-success/20 text-success border-success/30',
    icon: <CheckCircle2 className="h-3 w-3 inline-block" />,
    progress: 100,
  },
};

export function DocumentCard({ document }: Readonly<DocumentCardProps>) {
  const displayConfig = STATUS_DISPLAY_CONFIG[document.status];

  return (
    <div className="rounded-md border border-border bg-secondary p-2.5 flex flex-col gap-2">
      {/* Top section: icon + name + size */}
      <div className="flex items-start gap-2">
        <FileText className="h-4 w-4 shrink-0 text-muted-foreground mt-0.5" />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium truncate leading-tight" title={document.filename}>
            {document.filename}
          </p>
          <p className="text-xs text-muted-foreground">{formatFileSize(document.fileSize)}</p>
        </div>
      </div>

      {/* Badge */}
      <div className="flex items-center gap-1.5">
        <Badge
          variant="outline"
          className={cn('text-xs gap-1 py-0 px-1.5 h-5 font-normal', displayConfig.className)}
        >
          {displayConfig.icon}
          {displayConfig.label}
        </Badge>
      </div>

      {/* Progress bar */}
      <Progress
        value={displayConfig.progress}
        className={cn(
          'h-1',
          document.status === 'ready' ? '[&>div]:bg-success' : '[&>div]:bg-primary',
        )}
      />
    </div>
  );
}
