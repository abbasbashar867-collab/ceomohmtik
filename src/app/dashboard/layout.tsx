'use client';

import React from 'react';
import Sidebar from '@/components/Sidebar';
import { usePlatform } from '@/context/PlatformContext';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { currentUser } = usePlatform();

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden min-h-[calc(100vh-4rem)]">
        {children}
      </main>
    </div>
  );
}
