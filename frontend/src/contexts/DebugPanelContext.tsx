'use client';

import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { DebugData } from '@/lib/types';
import { MOCK_DEBUG_DATA } from '@/lib/mock-data';

interface DebugPanelContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  debugData: DebugData | null;
  setDebugData: (data: DebugData) => void;
}

const DebugPanelContext = createContext<DebugPanelContextValue | null>(null);

export function DebugPanelProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [debugData, setDebugData] = useState<DebugData | null>(MOCK_DEBUG_DATA);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);

  return (
    <DebugPanelContext.Provider value={{ isOpen, open, close, toggle, debugData, setDebugData }}>
      {children}
    </DebugPanelContext.Provider>
  );
}

export function useDebugPanel(): DebugPanelContextValue {
  const ctx = useContext(DebugPanelContext);
  if (!ctx) {
    throw new Error('useDebugPanel must be used within a DebugPanelProvider');
  }
  return ctx;
}
