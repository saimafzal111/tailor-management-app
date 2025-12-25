import { ReactNode } from 'react';
import { AppSidebar } from './AppSidebar';
import { Header } from './Header';

interface MainLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export function MainLayout({ children, title, subtitle }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <main className="ml-64 flex-1">
        <Header title={title} subtitle={subtitle} />
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
