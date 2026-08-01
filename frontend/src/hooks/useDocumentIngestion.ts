'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { FinancialDocument, IngestionStatus } from '@/lib/types';
import { MOCK_DOCUMENTS } from '@/lib/mock-data';

interface UseDocumentIngestion {
  documents: FinancialDocument[];
  addDocuments: (files: File[]) => void;
  removeDocument: (id: string) => void;
}

const STATUS_CHAIN: IngestionStatus[] = ['parsed', 'chunked', 'ready'];
const STEP_DELAY_MS = 2000;

export function useDocumentIngestion(): UseDocumentIngestion {
  const [documents, setDocuments] = useState<FinancialDocument[]>(MOCK_DOCUMENTS);
  // Map of document id → array of timer IDs for that document's progression chain
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>[]>>(new Map());

  const clearTimersForDoc = useCallback((id: string) => {
    const timers = timersRef.current.get(id);
    if (timers) {
      timers.forEach(clearTimeout);
      timersRef.current.delete(id);
    }
  }, []);

  const addDocuments = useCallback((files: File[]) => {
    const newDocs: FinancialDocument[] = files
      .filter((f) => f.type === 'application/pdf')
      .map((f) => ({
        id: crypto.randomUUID(),
        filename: f.name,
        fileSize: f.size,
        status: 'uploaded' as IngestionStatus,
        uploadedAt: new Date().toISOString(),
      }));

    if (newDocs.length === 0) return;

    setDocuments((prev) => [...prev, ...newDocs]);

    for (const doc of newDocs) {
      const docTimers: ReturnType<typeof setTimeout>[] = [];

      STATUS_CHAIN.forEach((nextStatus, index) => {
        const delay = STEP_DELAY_MS * (index + 1);
        const timer = setTimeout(() => {
          setDocuments((prev) =>
            prev.map((d) => (d.id === doc.id ? { ...d, status: nextStatus } : d)),
          );
        }, delay);
        docTimers.push(timer);
      });

      timersRef.current.set(doc.id, docTimers);
    }
  }, []);

  const removeDocument = useCallback(
    (id: string) => {
      clearTimersForDoc(id);
      setDocuments((prev) => prev.filter((d) => d.id !== id));
    },
    [clearTimersForDoc],
  );

  // Cleanup all timers on unmount
  useEffect(() => {
    const timerMap = timersRef.current;
    return () => {
      timerMap.forEach((timers) => timers.forEach(clearTimeout));
    };
  }, []);

  return { documents, addDocuments, removeDocument };
}
