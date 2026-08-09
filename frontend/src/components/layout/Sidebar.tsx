'use client';

import { SidebarContent } from '@/components/layout/SidebarContent';

export function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:flex-col w-72 shrink-0 border-r border-border bg-muted/80 overflow-hidden">
      <SidebarContent />
    </aside>
  );
}
