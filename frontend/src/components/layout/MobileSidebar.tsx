'use client';

import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { SidebarContent } from '@/components/layout/SidebarContent';
import { useSidebar } from '@/contexts/SidebarContext';

export function MobileSidebar() {
  const { isOpen, close } = useSidebar();

  return (
    <Sheet
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <SheetContent side="left" className="p-0 flex flex-col">
        <SheetTitle className="sr-only">Document Sidebar</SheetTitle>
        <SidebarContent />
      </SheetContent>
    </Sheet>
  );
}
