'use client';

import { FilePlusCorner } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { DocumentCard } from '@/components/documents/DocumentCard';
import { UploadZone } from '@/components/documents/UploadZone';
import { useSidebar } from '@/contexts/SidebarContext';

export function SidebarContent() {
  const { documents, addDocuments } = useSidebar();
  const readyCount = documents.filter((d) => d.status === 'ready').length;

  return (
    <>
      {/* Header */}
      <div className="h-20 flex items-center px-4 gap-2 border-b border-border shrink-0">
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Active Context
        </span>
        <Badge variant="secondary" className="border border-border text-xs px-1.5 py-0">
          {readyCount}
        </Badge>
      </div>

      {/* Document list */}
      <ScrollArea className="flex-1">
        {documents.length === 0 ? (
          <div className="p-4 flex flex-col items-center justify-center gap-2 h-32 text-muted-foreground">
            <FilePlusCorner className="h-6 w-6" />
            <p className="text-xs text-center leading-relaxed">Upload PDFs to get started</p>
          </div>
        ) : (
          <div className="p-3 flex flex-col gap-2">
            {documents.map((doc) => (
              <DocumentCard key={doc.id} document={doc} />
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Upload footer */}
      <div className="p-4 border-t border-border shrink-0">
        <UploadZone onFilesSelected={addDocuments} />
      </div>
    </>
  );
}
