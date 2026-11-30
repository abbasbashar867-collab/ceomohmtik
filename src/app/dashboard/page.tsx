'use client';

import React from 'react';
import Link from 'next/link';
import { usePlatform } from '@/context/PlatformContext';
import {
  Wallet,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Target,
  FileCheck,
  Share2,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

export default function UserDashboardPage() {
  const { currentUser, getUserWallet, state, t } = usePlatform();

  if (!currentUser) {
    return (
      <div className="p-8 text-center text-slate-500">
        يرجى تسجيل الدخول للوصول إلى لوحة التحكم
      </div>
    );
  }

  const wallet = getUserWallet(currentUser.id);
  const mySubmissions = state.submissions.filter((s) => s.userId === currentUser.id);
  const recentTransactions = state.ledgerTransactions
    .filter((tx) => tx.initiatorId === currentUser.id || tx.descriptionAr.includes(currentUser.fullName))
    .slice(0, 5);

  const availableTasks = state.tasks.filter((t) => t.status === 'active' && t.availableSeats > 0);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-brand-700 via-brand-600 to-primary-700 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black">
              أهلاً بك، {currentUser.fullName}!
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-bold">
              منفذ مهام
            </span>
          </div>
          <p className="text-xs sm:text-sm text-brand-100">
            تابع أرباحك وإثباتاتك والمهام اليومية الجديدة المتاحة في العراق
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/dashboard/tasks"
            className="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-md hover:bg-slate-100 transition-all flex items-center gap-1.5"
          >
            <Target className="w-4 h-4 text-brand-600" />
            <span>تصفح المهام</span>
          </Link>
          <Link
            href="/wallet"
            className="px-4 py-2.5 rounded-xl bg-brand-800/80 text-white font-bold text-xs border border-white/20 hover:bg-brand-800 transition-all flex items-center gap-1.5"
          >
            <Wallet className="w-4 h-4 text-brand-300" />
            <span>سحب الأرباح</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Available Balance */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>الرصيد المتاح للسحب</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {wallet.availableBalance.toLocaleString()}{' '}
            <span className="text-xs font-bold text-slate-400">د.ع</span>
          </div>
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>جاهز للتحويل الفوري</span>
          </div>
        </div>

        {/* Pending Rewards */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>الأرباح قيد المراجعة</span>
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400">
            {wallet.pendingBalance.toLocaleString()}{' '}
            <span className="text-xs font-bold text-slate-400">د.ع</span>
          </div>
          <div className="text-[11px] text-slate-400 font-medium">
            تُضاف فور اعتماد الإثبات
          </div>
        </div>

        {/* Completed Tasks */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>المهام المكتملة</span>
            <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 flex items-center justify-center">
              <FileCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {mySubmissions.filter((s) => s.status === 'approved').length}
          </div>
          <div className="text-[11px] text-slate-400 font-medium">
            مهمة معتمدة ومدفوعة
          </div>
        </div>

        {/* Total Withdrawn */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>إجمالي المسحوبات</span>
            <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-950 text-purple-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {wallet.totalWithdrawn.toLocaleString()}{' '}
            <span className="text-xs font-bold text-slate-400">د.ع</span>
          </div>
          <div className="text-[11px] text-slate-400 font-medium">
            حوالات مستلمة بنجاح
          </div>
        </div>
      </div>

      {/* Main Section: Available Tasks Preview + Recent Submissions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Available Tasks */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-brand-600" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">مهام نشطة يمكنك تنفيذها الآن</h2>
            </div>
            <Link
              href="/dashboard/tasks"
              className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
            >
              <span>عرض الكل ({availableTasks.length})</span>
              <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>

          <div className="space-y-3">
            {availableTasks.slice(0, 3).map((task) => (
              <div
                key={task.id}
                className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-800/30 flex items-center justify-between gap-4 hover:border-brand-300 transition-colors"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300">
                      {task.taskType}
                    </span>
                    <span className="text-xs text-slate-400">{task.companyName}</span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                    {task.title}
                  </h4>
                  <div className="text-[11px] text-slate-500">
                    المقاعد المتبقية: <span className="font-bold text-slate-800 dark:text-slate-200">{task.availableSeats}</span> من {task.totalSeats}
                  </div>
                </div>

                <div className="text-left flex-shrink-0 space-y-1.5">
                  <div className="text-sm font-black text-brand-600 dark:text-brand-400">
                    +{task.rewardIQD.toLocaleString()} د.ع
                  </div>
                  <Link
                    href={`/tasks/${task.id}`}
                    className="inline-block px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs"
                  >
                    تنفيذ المهمة
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* My Submissions Trackers */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">حالة إثباتاتي الأخيرة</h2>
            </div>
            <Link
              href="/dashboard/submissions"
              className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
            >
              <span>السجل الكامل</span>
              <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>

          {mySubmissions.length === 0 ? (
            <div className="text-center py-10 text-slate-400 text-xs">
              لم تقم برفع أي إثبات حتى الآن. اختر مهمة وابدأ بكسب الأرباح!
            </div>
          ) : (
            <div className="space-y-3">
              {mySubmissions.slice(0, 3).map((sub) => (
                <div
                  key={sub.id}
                  className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[180px]">
                      {sub.taskTitle}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        sub.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : sub.status === 'rejected'
                          ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {sub.status === 'approved'
                        ? 'تم الاعتماد'
                        : sub.status === 'rejected'
                        ? 'مرفوض'
                        : 'قيد التدقيق'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>المكافأة: {sub.rewardIQD.toLocaleString()} د.ع</span>
                    <span>{new Date(sub.createdAt).toLocaleDateString()}</span>
                  </div>
                  {sub.status === 'rejected' && sub.rejectionReason && (
                    <div className="text-[11px] text-red-600 dark:text-red-400 p-2 rounded bg-red-50 dark:bg-red-950/40">
                      سبب الرفض: {sub.rejectionReason}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
