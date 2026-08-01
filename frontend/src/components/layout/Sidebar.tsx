'use client';

import { FileX } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { DocumentCard } from '@/components/documents/DocumentCard';
import { UploadZone } from '@/components/documents/UploadZone';
import { useDocumentIngestion } from '@/hooks/useDocumentIngestion';

export function Sidebar() {
  const { documents, addDocuments, removeDocument } = useDocumentIngestion();
  const readyCount = documents.filter((d) => d.status === 'ready').length;

  return (
    <aside className="w-72 shrink-0 flex flex-col border-r border-border bg-muted/30 overflow-hidden">
      {/* Header */}
      <div className="h-14 flex items-center px-4 gap-2 border-b border-border shrink-0">
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Active Context
        </span>
        <Badge variant="secondary" className="text-xs px-1.5 py-0">
          {readyCount}
        </Badge>
      </div>

      {/* Document list */}
      <ScrollArea className="flex-1">
        {documents.length === 0 ? (
          <div className="p-4 flex flex-col items-center justify-center gap-2 h-32 text-muted-foreground">
            <FileX className="h-6 w-6" />
            <p className="text-xs text-center leading-relaxed">Upload PDFs to get started</p>
          </div>
        ) : (
          <div className="p-3 flex flex-col gap-2">
            {documents.map((doc) => (
              <DocumentCard key={doc.id} document={doc} onDelete={removeDocument} />
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Upload footer */}
      <div className="p-3 border-t border-border shrink-0">
        <UploadZone onFilesSelected={addDocuments} />
      </div>
    </aside>
  );
}
