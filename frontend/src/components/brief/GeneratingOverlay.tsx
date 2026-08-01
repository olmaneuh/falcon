'use client';

import { useEffect, useState } from 'react';
import { Loader2, CheckCircle2, Circle, Loader } from 'lucide-react';
import { cn } from '@/lib/utils';

type NodeState = 'pending' | 'running' | 'complete';

interface WorkerNode {
  label: string;
  state: NodeState;
}

const INITIAL_NODES: WorkerNode[] = [
  { label: 'Metrics Extraction', state: 'pending' },
  { label: 'Risk Analysis', state: 'pending' },
  { label: 'Driver Analysis', state: 'pending' },
  { label: 'Leadership Quotes', state: 'pending' },
];

// Each node starts running with a stagger, then completes.
// Purely cosmetic — does not reflect real task progress.
const NODE_TRANSITIONS: Array<{ nodeIndex: number; nextState: NodeState; delayMs: number }> = [
  { nodeIndex: 0, nextState: 'running', delayMs: 300 },
  { nodeIndex: 1, nextState: 'running', delayMs: 600 },
  { nodeIndex: 2, nextState: 'running', delayMs: 900 },
  { nodeIndex: 3, nextState: 'running', delayMs: 1_200 },
  { nodeIndex: 0, nextState: 'complete', delayMs: 1_800 },
  { nodeIndex: 1, nextState: 'complete', delayMs: 2_200 },
  { nodeIndex: 2, nextState: 'complete', delayMs: 2_600 },
  { nodeIndex: 3, nextState: 'complete', delayMs: 3_000 },
];

export function GeneratingOverlay() {
  const [nodes, setNodes] = useState<WorkerNode[]>(INITIAL_NODES);

  useEffect(() => {
    const timers = NODE_TRANSITIONS.map(({ nodeIndex, nextState, delayMs }) =>
      setTimeout(() => {
        setNodes((prev) => prev.map((n, i) => (i === nodeIndex ? { ...n, state: nextState } : n)));
      }, delayMs),
    );

    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-6 h-full text-center px-4">
      {/* Spinner + heading */}
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-base font-semibold">Generating Intelligence Brief&hellip;</p>
        <p className="text-sm text-muted-foreground">
          Analyzing documents across parallel worker nodes
        </p>
      </div>

      {/* Node progress */}
      <div className="flex flex-col gap-3 w-full max-w-xs">
        {nodes.map((node) => (
          <div
            key={node.label}
            className="flex items-center gap-3 bg-muted/30 rounded-lg border border-border px-4 py-3 text-sm"
          >
            {node.state === 'pending' && (
              <Circle className="h-4 w-4 text-muted-foreground shrink-0" />
            )}
            {node.state === 'running' && (
              <Loader className="h-4 w-4 text-primary animate-spin shrink-0" />
            )}
            {node.state === 'complete' && (
              <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
            )}
            <span
              className={cn(
                'font-medium',
                node.state === 'pending' && 'text-muted-foreground',
                node.state === 'running' && 'text-foreground',
                node.state === 'complete' && 'text-foreground',
              )}
            >
              {node.label}
            </span>
            {node.state === 'running' && (
              <span className="ml-auto text-xs text-primary">Running</span>
            )}
            {node.state === 'complete' && (
              <span className="ml-auto text-xs text-green-500">Done</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
