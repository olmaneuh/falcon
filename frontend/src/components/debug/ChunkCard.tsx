import type { RetrievalChunk } from '@/lib/types';
import { Card } from '@/components/ui/card';

interface ChunkCardProps {
  chunk: RetrievalChunk;
  rank: number;
}

function scoreColor(score: number): string {
  if (score >= 0.85) return 'bg-success';
  if (score >= 0.7) return 'bg-warning';
  return 'bg-destructive';
}

export function ChunkCard({ chunk, rank }: ChunkCardProps) {
  return (
    <Card className="p-3 space-y-2">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="font-medium">#{rank}</span>
        <span className="truncate">{chunk.documentName}</span>
        <span className="shrink-0">p.{chunk.page}</span>
      </div>

      {chunk.section && <p className="text-xs font-medium">{chunk.section}</p>}

      <p className="text-sm">{chunk.text}</p>

      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-muted-foreground">Score:</span>
          <span className="font-mono">{chunk.score.toFixed(2)}</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
          <div
            className={`h-full rounded-full ${scoreColor(chunk.score)}`}
            style={{ width: `${chunk.score * 100}%` }}
          />
        </div>
      </div>
    </Card>
  );
}
