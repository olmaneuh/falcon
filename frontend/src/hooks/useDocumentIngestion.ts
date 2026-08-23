'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { FinancialDocument, IngestionStatus } from '@/lib/types';
import * as api from '@/lib/api';

interface UseDocumentIngestion {
  documents: FinancialDocument[];
  addDocuments: (files: File[]) => void;
  removeDocument: (id: string) => void;
}

const POLL_INTERVAL_MS = 1_500;

export function useDocumentIngestion(): UseDocumentIngestion {
  const [documents, setDocuments] = useState<FinancialDocument[]>([]);
  // Map of document id → active status-poll interval for that document
  const pollersRef = useRef<Map<string, ReturnType<typeof setInterval>>>(new Map());

  const stopPolling = useCallback((id: string) => {
    const interval = pollersRef.current.get(id);
    if (interval) {
      clearInterval(interval);
      pollersRef.current.delete(id);
    }
  }, []);

  const updateStatus = useCallback((id: string, status: IngestionStatus) => {
    setDocuments((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
  }, []);

  const startPolling = useCallback(
    (docId: string) => {
      const interval = setInterval(async () => {
        try {
          const result = await api.getDocumentStatus(docId);
          updateStatus(docId, result.status);
          if (result.status === 'ready') {
            stopPolling(docId);
          }
        } catch (err) {
          console.error(`Failed to poll status for document ${docId}`, err);
          stopPolling(docId);
        }
      }, POLL_INTERVAL_MS);
      pollersRef.current.set(docId, interval);
    },
    [stopPolling, updateStatus],
  );

  const ingestFile = useCallback(
    async (localId: string, file: File) => {
      try {
        const result = await api.uploadDocument(file);
        setDocuments((prev) =>
          prev.map((d) => (d.id === localId ? { ...d, id: result.docId, status: result.status } : d)),
        );
        if (result.status !== 'ready') {
          startPolling(result.docId);
        }
      } catch (err) {
        console.error(`Failed to upload document ${file.name}`, err);
        setDocuments((prev) => prev.filter((d) => d.id !== localId));
      }
    },
    [startPolling],
  );

  const addDocuments = useCallback(
    (files: File[]) => {
      const pdfs = files.filter((f) => f.type === 'application/pdf');
      if (pdfs.length === 0) return;

      const pending = pdfs.map((file) => ({
        file,
        doc: {
          id: crypto.randomUUID(),
          filename: file.name,
          fileSize: file.size,
          status: 'uploaded' as IngestionStatus,
          uploadedAt: new Date().toISOString(),
        } satisfies FinancialDocument,
      }));

      setDocuments((prev) => [...prev, ...pending.map((p) => p.doc)]);

      pending.forEach(({ file, doc }) => {
        void ingestFile(doc.id, file);
      });
    },
    [ingestFile],
  );

  const removeDocument = useCallback((id: string) => {
    stopPolling(id);
    setDocuments((prev) => prev.filter((d) => d.id !== id));
    api.deleteDocument(id).catch((err) => {
      console.error(`Failed to delete document ${id}`, err);
    });
  }, [stopPolling]);

  // Stop all in-flight polling on unmount
  useEffect(() => {
    const pollers = pollersRef.current;
    return () => {
      pollers.forEach((interval) => clearInterval(interval));
    };
  }, []);

  return { documents, addDocuments, removeDocument };
}
