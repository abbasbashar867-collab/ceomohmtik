'use client';

import React from 'react';
import { usePlatform } from '@/context/PlatformContext';
import Sidebar from '@/components/Sidebar';
import { Building2, ShieldCheck, CheckCircle2, Clock, FileText } from 'lucide-react';

export default function CompanyVerificationPage() {
  const { currentUser } = usePlatform();

  if (!currentUser || currentUser.role !== 'company') {
    return <div className="p-8 text-center text-slate-500">مخصص للشركات المعتمدة فقط</div>;
  }

  const comp = currentUser as any;

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">ملف توثيق الشركة والمستندات</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            بيانات السجل التجاري والشهادات الرسمية المعتمدة لدى منصة مهمتك
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 max-w-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">{comp.companyName}</h3>
                <span className="text-xs text-slate-400">المسؤول: {comp.responsiblePerson}</span>
              </div>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                comp.isVerified
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {comp.isVerified ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
              <span>{comp.isVerified ? 'شركة موثقة رسمياً' : 'قيد التدقيق'}</span>
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-2 border-b border-slate-50 dark:border-slate-800">
              <span className="text-slate-400">رقم السجل التجاري العراقي:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {comp.commercialRegistrationNumber || 'CR-BAGHDAD-88492'}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-50 dark:border-slate-800">
              <span className="text-slate-400">الرقم الضريبي:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {comp.taxNumber || 'TAX-IQ-9921'}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-50 dark:border-slate-800">
              <span className="text-slate-400">العنوان الرسمي:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{comp.address}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-400">البريد الإلكتروني للشركة:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{comp.email}</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
