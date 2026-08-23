'use client';

import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import { useDocumentIngestion } from '@/hooks/useDocumentIngestion';

interface SidebarContextValue {
  isOpen: boolean;
  close: () => void;
  toggle: () => void;
  documents: ReturnType<typeof useDocumentIngestion>['documents'];
  addDocuments: ReturnType<typeof useDocumentIngestion>['addDocuments'];
}

const SidebarContext = createContext<SidebarContextValue | null>(null);

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const { documents, addDocuments } = useDocumentIngestion();

  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);

  return (
    <SidebarContext.Provider value={{ isOpen, close, toggle, documents, addDocuments }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar(): SidebarContextValue {
  const ctx = useContext(SidebarContext);
  if (!ctx) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return ctx;
}
