'use client';

import React from 'react';
import Link from 'next/link';
import { usePlatform } from '@/context/PlatformContext';
import {
  Building2,
  Megaphone,
  PlusCircle,
  FileSearch,
  Wallet,
  TrendingUp,
  CheckCircle2,
  Clock,
  Users,
  ChevronLeft,
} from 'lucide-react';
import Sidebar from '@/components/Sidebar';

export default function CompanyDashboardPage() {
  const { currentUser, currentRole, getUserWallet, state } = usePlatform();

  if (!currentUser || currentUser.role !== 'company') {
    return (
      <div className="p-8 text-center text-slate-500">
        هذه الصفحة مخصصة لحسابات الشركات المسجلة والمعتمدة.
      </div>
    );
  }

  const wallet = getUserWallet(currentUser.id);
  const myCampaigns = state.campaigns.filter((c) => c.companyId === currentUser.id);
  const myTasks = state.tasks.filter((t) => t.companyId === currentUser.id);
  const mySubmissions = state.submissions.filter((s) => s.companyId === currentUser.id);
  const pendingSubmissions = mySubmissions.filter((s) => s.status === 'under_review');

  const totalCommittedBudget = myCampaigns.reduce((sum, c) => sum + c.totalBudgetIQD, 0);

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-primary-700 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black">
                لوحة أعمال: {(currentUser as any).companyName || currentUser.fullName}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-bold">
                شركة معتمدة
              </span>
            </div>
            <p className="text-xs sm:text-sm text-blue-100">
              أطلق الحملات، أنشئ المهام، وراجع إثباتات المشاركين لضمان أقصى عائد حقيقي
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/company/campaigns/new"
              className="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-md hover:bg-slate-100 transition-all flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4 text-blue-600" />
              <span>إطلاق حملة جديدة</span>
            </Link>
            <Link
              href="/company/tasks/new"
              className="px-4 py-2.5 rounded-xl bg-blue-800 text-white font-bold text-xs border border-white/20 hover:bg-blue-900 transition-all flex items-center gap-1.5"
            >
              <Megaphone className="w-4 h-4 text-blue-300" />
              <span>إنشاء مهمة سريعة</span>
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>رصيد محفظة الشركة المتاح</span>
              <Wallet className="w-4 h-4 text-blue-500" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {wallet.availableBalance.toLocaleString()}{' '}
              <span className="text-xs font-bold text-slate-400">د.ع</span>
            </div>
            <Link href="/wallet" className="text-[11px] text-blue-600 font-bold hover:underline">
              شحن الرصيد لتمويل الحملات ←
            </Link>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>الحملات النشطة</span>
              <Megaphone className="w-4 h-4 text-brand-500" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {myCampaigns.length}
            </div>
            <div className="text-[11px] text-slate-400">حملات تسويقية جارية</div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>إثباتات بانتظار المراجعة</span>
              <FileSearch className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-2xl font-black text-amber-600 dark:text-amber-400">
              {pendingSubmissions.length}
            </div>
            <Link href="/company/submissions" className="text-[11px] text-amber-600 font-bold hover:underline">
              مراجعة الإثباتات وقبولها ←
            </Link>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>الميزانيات المخصصة للحملات</span>
              <TrendingUp className="w-4 h-4 text-purple-500" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {totalCommittedBudget.toLocaleString()}{' '}
              <span className="text-xs font-bold text-slate-400">د.ع</span>
            </div>
            <div className="text-[11px] text-slate-400">محجوزة في الضمان (Escrow)</div>
          </div>
        </div>

        {/* Campaigns Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">حملات الشركة وأداؤها</h2>
            <Link
              href="/company/campaigns/new"
              className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <span>حملة جديدة</span>
              <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500">
                <tr>
                  <th className="p-3 rounded-r-xl">اسم الحملة</th>
                  <th className="p-3">الميزانية الكلية</th>
                  <th className="p-3">المكافأة / مشارك</th>
                  <th className="p-3">المشاركون</th>
                  <th className="p-3">الحالة</th>
                  <th className="p-3 rounded-l-xl">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {myCampaigns.map((camp) => (
                  <tr key={camp.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="p-3 font-bold text-slate-900 dark:text-white">{camp.title}</td>
                    <td className="p-3 font-bold">{camp.totalBudgetIQD.toLocaleString()} د.ع</td>
                    <td className="p-3 text-brand-600 font-bold">
                      {camp.rewardPerParticipantIQD.toLocaleString()} د.ع
                    </td>
                    <td className="p-3">
                      {camp.completedParticipantsCount} من {camp.targetParticipantsCount}
                    </td>
                    <td className="p-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        {camp.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <Link
                        href="/company/submissions"
                        className="text-blue-600 font-bold hover:underline"
                      >
                        مراجعة المشاركات
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
