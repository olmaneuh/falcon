import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { NavLinks } from '@/components/layout/NavLinks';
import { Logo } from '@/components/icons/Logo';

export function Navbar() {
  return (
    <TooltipProvider>
      <header className="h-14 flex items-center px-4 gap-6 bg-background border-b border-border shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <Logo className="h-10 w-10 dark:[&_.fill-primary]:fill-foreground dark:[&_.fill-accent]:fill-foreground" />
          <span className="font-bold text-2xl uppercase text-primary dark:text-foreground select-none mt-2">FALCON</span>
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
