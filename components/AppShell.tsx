'use client';

import { ReactNode } from 'react';
import { Header } from './Header';
import { Navigation } from './Navigation';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <Header />
      <main className="container mx-auto px-4 py-6 max-w-3xl">
        {children}
      </main>
      <Navigation />
    </div>
  );
}
