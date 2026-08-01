import type { RetrievalChunk } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface VectorScoreTableProps {
  chunks: RetrievalChunk[];
}

export function VectorScoreTable({ chunks }: VectorScoreTableProps) {
  const topScore = Math.max(...chunks.map((c) => c.score));

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-xs font-medium text-muted-foreground w-10">Rank</TableHead>
          <TableHead className="text-xs font-medium text-muted-foreground">Chunk ID</TableHead>
          <TableHead className="text-xs font-medium text-muted-foreground">Document</TableHead>
          <TableHead className="text-xs font-medium text-muted-foreground text-right">
            Score
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {chunks.map((chunk, i) => {
          const isTop = chunk.score === topScore;
          return (
            <TableRow key={chunk.id}>
              <TableCell className="text-xs">{i + 1}</TableCell>
              <TableCell className="text-xs font-mono">
                {chunk.id.length > 8 ? `${chunk.id.slice(0, 8)}...` : chunk.id}
              </TableCell>
              <TableCell className="text-xs truncate max-w-[120px]">{chunk.documentName}</TableCell>
              <TableCell
                className={`text-xs text-right font-mono ${isTop ? 'font-bold text-emerald-600 dark:text-emerald-400' : ''}`}
              >
                {chunk.score.toFixed(2)}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
