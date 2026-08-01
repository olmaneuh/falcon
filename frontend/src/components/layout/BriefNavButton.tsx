'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

export function BriefNavButton() {
  const pathname = usePathname();
  const isActive = pathname === '/brief';

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          asChild
          variant={isActive ? 'secondary' : 'ghost'}
          size="icon"
          aria-label="Intelligence Brief"
        >
          <Link href="/brief">
            <Zap className="h-4 w-4" />
          </Link>
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">Intelligence Brief</TooltipContent>
    </Tooltip>
  );
}
