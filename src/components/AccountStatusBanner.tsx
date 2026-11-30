'use client';

import React from 'react';
import { usePlatform } from '@/context/PlatformContext';
import { Clock, AlertTriangle, ShieldCheck, XCircle } from 'lucide-react';

export default function AccountStatusBanner() {
  const { currentUser } = usePlatform();

  if (!currentUser) return null;

  if (currentUser.status === 'pending') {
    return (
      <div className="bg-amber-50 dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-900/60 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400 animate-pulse flex-shrink-0" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200">
                الحساب بانتظار مراجعة الإدارة وتفعيله (Pending Verification)
              </p>
              <p className="text-xs text-amber-700 dark:text-amber-400 mt-0.5">
                مرحباً بك! فريق الإدارة يقوم حالياً بتدقيق بياناتك المسجلة. يمكنك تصفح المنصة ولكن لا يمكنك إطلاق الحملات أو سحب الأموال لحين اكتمال التدقيق.
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-amber-200/60 dark:bg-amber-900 text-amber-800 dark:text-amber-300 text-xs font-bold whitespace-nowrap">
            قيد الانتظار
          </span>
        </div>
      </div>
    );
  }

  if (currentUser.status === 'suspended') {
    return (
      <div className="bg-red-50 dark:bg-red-950/50 border-b border-red-200 dark:border-red-900/60 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
          <div>
            <p className="text-xs sm:text-sm font-bold text-red-900 dark:text-red-200">
              تم تعليق هذا الحساب مؤقتاً (Suspended)
            </p>
            <p className="text-xs text-red-700 dark:text-red-400 mt-0.5">
              {currentUser.statusReason || 'يرجى مراجعة الدعم الفني لفك التعليق وتوضيح النشاط.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (currentUser.status === 'banned') {
    return (
      <div className="bg-slate-900 text-white px-4 py-3 border-b border-red-600">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          <div>
            <p className="text-xs sm:text-sm font-bold text-red-400">
              تم حظر الحساب نهائياً لمخالفة سياسات المنصة (Banned)
            </p>
            <p className="text-xs text-slate-300 mt-0.5">
              {currentUser.statusReason || 'تم إيقاف صلاحية الدخول لجميع العمليات الحساسة.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
