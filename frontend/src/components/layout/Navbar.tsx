import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { NavLinks } from '@/components/layout/NavLinks';
import { DebugButton } from '@/components/layout/DebugButton';
import { BriefNavButton } from '@/components/layout/BriefNavButton';

export function Navbar() {
  return (
    <TooltipProvider>
      <header className="h-14 flex items-center px-4 gap-6 bg-background border-b border-border shrink-0">
        {/* Logo / Wordmark */}
        <div className="flex items-center gap-2 shrink-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5 text-primary"
            aria-hidden="true"
          >
            <path d="M13.5 2.5c-1.5 0-3 .6-4.1 1.7L3 10.6V21h10.4l6.4-6.4c2.3-2.3 2.3-6 0-8.3-1.1-1.2-2.7-1.8-4.3-1.8zm0 2c1 0 2 .4 2.8 1.1 1.5 1.5 1.5 4 0 5.5L10.6 17H5v-5.6L11 5.3c.7-.5 1.6-.8 2.5-.8z" />
          </svg>
          <span className="font-bold tracking-widest text-sm uppercase select-none">FALCON</span>
        </div>

        {/* Center nav links */}
        <div className="flex-1 flex justify-center">
          <NavLinks />
        </div>

        {/* Right-side controls */}
        <div className="flex items-center gap-1 shrink-0">
          <BriefNavButton />
          <ThemeToggle />
          <DebugButton />
        </div>
      </header>
    </TooltipProvider>
  );
}
