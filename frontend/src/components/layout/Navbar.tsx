'use client';

import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { NavLinks } from '@/components/layout/NavLinks';
import { Logo } from '@/components/icons/Logo';
import { useSidebar } from '@/contexts/SidebarContext';

export function Navbar() {
  const { toggle } = useSidebar();

  return (
    <TooltipProvider>
      <header className="h-14 flex items-center px-3 sm:px-4 gap-2 sm:gap-6 bg-background border-b border-border shrink-0">
        {/* Mobile sidebar trigger */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden h-9 w-9 sm:h-10 sm:w-10 shrink-0"
          onClick={toggle}
          aria-label="Open document sidebar"
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <Logo className="h-8 w-8 sm:h-10 sm:w-10 dark:[&_.fill-primary]:fill-foreground dark:[&_.fill-accent]:fill-foreground" />
          <span className="font-bold text-xl sm:text-2xl uppercase text-primary dark:text-foreground select-none mt-2 hidden sm:inline">
            FALCON
          </span>
        </div>

        {/* NavLinks */}
        <div className="flex-1 flex justify-center">
          <NavLinks />
        </div>

        {/* Right-side controls */}
        <div className="flex items-center gap-1 shrink-0">
          <ThemeToggle />
        </div>
      </header>
    </TooltipProvider>
  );
}
