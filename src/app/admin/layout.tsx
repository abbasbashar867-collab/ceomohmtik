'use client';

import React from 'react';
import Sidebar from '@/components/Sidebar';
import { usePlatform } from '@/context/PlatformContext';
import { ShieldAlert, Lock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, currentRole } = usePlatform();

  // Strict verification: only role == 'admin' can view
  if (!currentUser || currentRole !== 'admin') {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 bg-slate-900 text-white">
        <div className="max-w-md w-full p-8 rounded-2xl bg-slate-800/90 border border-red-500/30 text-center space-y-5 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-red-500/20 text-red-400 flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-black text-white">غير مصرح بالوصول</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              هذه المنطقة محمية ومخصصة للإدارة المركزية فقط. يرجى تسجيل الدخول بحساب مصرح له.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Link
              href="/login"
              className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-lg transition-all"
            >
              الانتقال إلى تسجيل الدخول
            </Link>
            <Link href="/" className="inline-block text-xs text-slate-400 hover:text-white pt-1">
              العودة إلى الصفحة الرئيسية
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden min-h-[calc(100vh-4rem)]">
        {children}
      </main>
    </div>
  );
}
