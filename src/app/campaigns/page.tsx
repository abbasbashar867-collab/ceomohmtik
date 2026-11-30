'use client';

import React from 'react';
import Link from 'next/link';
import { usePlatform } from '@/context/PlatformContext';
import { Megaphone, Users, Target, Calendar, CheckCircle2, Building2 } from 'lucide-react';

export default function CampaignsPage() {
  const { state } = usePlatform();
  const campaigns = state.campaigns.filter((c) => c.status === 'active');

  return (
    <div className="py-8 bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            الحملات التسويقية والترويجية في العراق
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            حملات كبرى تطلقها الشركات العراقية المعتمدة لزيادة التفاعل والتقييمات الرقمية
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {campaigns.map((camp) => {
            const progress = Math.min(
              100,
              Math.round((camp.completedParticipantsCount / camp.targetParticipantsCount) * 100)
            );

            return (
              <div
                key={camp.id}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5" />
                      {camp.companyName}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      نشطة
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {camp.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {camp.description}
                  </p>

                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between text-[11px] text-slate-500">
                      <span>إنجاز الحملة: {camp.completedParticipantsCount} من {camp.targetParticipantsCount}</span>
                      <span className="font-bold">{progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px]">مكافأة المشارك:</span>
                    <span className="font-black text-brand-600 dark:text-brand-400 text-sm">
                      {camp.rewardPerParticipantIQD.toLocaleString()} د.ع
                    </span>
                  </div>

                  <Link
                    href="/tasks"
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold text-xs"
                  >
                    استعراض مهام الحملة
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
