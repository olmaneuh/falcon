'use client';

import { Bug } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useDebugPanel } from '@/contexts/DebugPanelContext';

export function DebugButton() {
  const { toggle } = useDebugPanel();

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle debug panel">
          <Bug className="h-4 w-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">Debug panel</TooltipContent>
    </Tooltip>
  );
}
