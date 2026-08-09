import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { DebugPanelProvider } from '@/contexts/DebugPanelContext';
import { SidebarProvider } from '@/contexts/SidebarContext';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { MobileSidebar } from '@/components/layout/MobileSidebar';
import { RetrievalDebugPanel } from '@/components/debug/RetrievalDebugPanel';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'FALCON — Financial Analysis Copilot',
  description:
    'AI-powered financial research assistant with evidence-backed Q&A and automated intelligence briefs.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased bg-background text-foreground">
        <ThemeProvider>
          <SidebarProvider>
            <DebugPanelProvider>
              <div className="flex flex-col h-screen">
                <Navbar />
                <div className="flex flex-1 overflow-hidden">
                  <Sidebar />
                  <main className="flex-1 overflow-auto">{children}</main>
                </div>
              </div>
              <MobileSidebar />
              <RetrievalDebugPanel />
            </DebugPanelProvider>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
