import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4 p-6">
      <h2 className="text-2xl font-semibold">404 — Page Not Found</h2>
      <p className="text-muted-foreground text-sm">The page you are looking for does not exist.</p>
      <Button asChild variant="outline">
        <Link href="/">Return Home</Link>
      </Button>
    </div>
  );
}
