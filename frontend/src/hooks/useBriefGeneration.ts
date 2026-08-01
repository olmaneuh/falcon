'use client';

import { useState, useEffect, useRef } from 'react';
import type { IntelligenceBrief } from '@/lib/types';
import * as api from '@/lib/api';

export type BriefState = 'idle' | 'generating' | 'ready' | 'error';

export interface UseBriefGeneration {
  state: BriefState;
  brief: IntelligenceBrief | null;
  generate: () => Promise<void>;
}

export function useBriefGeneration(): UseBriefGeneration {
  const [state, setState] = useState<BriefState>('idle');
  const [brief, setBrief] = useState<IntelligenceBrief | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Clear interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  async function generate() {
    // Don't re-trigger if already generating
    if (state === 'generating') return;

    setState('generating');

    try {
      const { taskId } = await api.generateBrief([]);

      intervalRef.current = setInterval(async () => {
        try {
          const status = await api.getBriefStatus(taskId);

          if (status.status === 'completed' && status.brief) {
            if (intervalRef.current !== null) {
              clearInterval(intervalRef.current);
              intervalRef.current = null;
            }
            setBrief(status.brief);
            setState('ready');
          } else if (status.status === 'failed') {
            if (intervalRef.current !== null) {
              clearInterval(intervalRef.current);
              intervalRef.current = null;
            }
            setState('error');
          }
        } catch {
          if (intervalRef.current !== null) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          setState('error');
        }
      }, 1_500);
    } catch {
      setState('error');
    }
  }

  return { state, brief, generate };
}
