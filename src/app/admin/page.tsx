'use client';

import React from 'react';
import Link from 'next/link';
import { usePlatform } from '@/context/PlatformContext';
import {
  ShieldCheck,
  Users,
  Building2,
  Share2,
  Megaphone,
  CheckSquare,
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  TrendingUp,
  Clock,
  AlertTriangle,
  History,
  FileSearch,
  Scale,
  Settings,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { state, currentUser } = usePlatform();

  // Statistics
  const totalUsers = state.users.length;
  const activeUsers = state.users.filter((u) => u.status === 'approved').length;
  const totalCompanies = state.companies.length;
  const totalMarketers = state.marketers.length;
  const totalCampaigns = state.campaigns.length;
  const totalTasks = state.tasks.length;

  const pendingAccounts =
    state.users.filter((u) => u.status === 'pending').length +
    state.companies.filter((c) => c.status === 'pending').length +
    state.marketers.filter((m) => m.status === 'pending').length;

  const pendingDeposits = state.deposits.filter((d) => d.status === 'pending').length;
  const pendingWithdrawals = state.withdrawals.filter((w) => w.status === 'pending').length;
  const pendingSubmissions = state.submissions.filter((s) => s.status === 'under_review').length;

  // Total funds in wallets
  const totalWalletBalances = Object.values(state.wallets).reduce(
    (sum, w) => sum + w.availableBalance,
    0
  );
  const totalPendingBalances = Object.values(state.wallets).reduce(
    (sum, w) => sum + w.pendingBalance,
    0
  );

  const totalDepositsApproved = state.deposits
    .filter((d) => d.status === 'approved')
    .reduce((sum, d) => sum + d.amount, 0);

  const totalWithdrawalsPaid = state.withdrawals
    .filter((w) => w.status === 'paid')
    .reduce((sum, w) => sum + w.amount, 0);

  return (
    <div className="space-y-6">
      {/* Admin Title Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-amber-900/30">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-amber-400" />
            <h1 className="text-xl sm:text-2xl font-black">
              مركز القيادة والرقابة المركزية (Super Admin)
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-300">
            المدير العام: <span className="text-amber-400 font-bold">{currentUser?.fullName}</span> ({currentUser?.email})
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/approvals"
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md transition-all"
          >
            <Clock className="w-4 h-4" />
            <span>مركز الموافقات ({pendingAccounts + pendingDeposits + pendingWithdrawals + pendingSubmissions})</span>
          </Link>
          <Link
            href="/admin/finance"
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 flex items-center gap-1.5 transition-all"
          >
            <Wallet className="w-4 h-4 text-emerald-400" />
            <span>دفتر الأستاذ المزدوج</span>
          </Link>
        </div>
      </div>

      {/* Actionable Pending Approvals Alert Bar */}
      {(pendingAccounts > 0 || pendingDeposits > 0 || pendingWithdrawals > 0 || pendingSubmissions > 0) && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3 text-amber-900 dark:text-amber-200">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <div>
              <span className="font-bold">تنبيهات العمليات المعلقة: </span>
              <span>
                {pendingAccounts} حسابات جديدة بانتظار التفعيل، {pendingDeposits} طلبات شحن، {pendingWithdrawals} طلبات سحب، {pendingSubmissions} إثباتات مهام تحت الفحص.
              </span>
            </div>
          </div>
          <Link
            href="/admin/approvals"
            className="px-3.5 py-1.5 rounded-xl bg-amber-600 text-white font-bold whitespace-nowrap shadow-sm hover:bg-amber-700"
          >
            فتح مركز الموافقات
          </Link>
        </div>
      )}

      {/* FinTech Core Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>إجمالي الإيداعات المشحونة</span>
            <ArrowDownLeft className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {totalDepositsApproved.toLocaleString()} <span className="text-xs">د.ع</span>
          </div>
          <div className="text-[11px] text-blue-600 font-bold">عبر بوابات الدفع العراقية</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>إجمالي المسحوبات المصروفة</span>
            <ArrowUpRight className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {totalWithdrawalsPaid.toLocaleString()} <span className="text-xs">د.ع</span>
          </div>
          <div className="text-[11px] text-purple-600 font-bold">حوالات مسواة ومكتملة</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>إجمالي أرصدة محافظ المستخدمين</span>
            <Wallet className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
            {totalWalletBalances.toLocaleString()} <span className="text-xs">د.ع</span>
          </div>
          <div className="text-[11px] text-slate-400">التزامات المحافظ القائمة</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>الأرباح المعلقة قيد التدقيق</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-500">
            {totalPendingBalances.toLocaleString()} <span className="text-xs">د.ع</span>
          </div>
          <div className="text-[11px] text-slate-400">مكافآت بانتظار الاعتماد</div>
        </div>
      </div>

      {/* Operational Operational Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Link
          href="/admin/users?role=user"
          className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 transition-colors space-y-1"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>المستخدمون</span>
            <Users className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">{totalUsers}</div>
          <div className="text-[10px] text-emerald-600 font-bold">{activeUsers} نشط</div>
        </Link>

        <Link
          href="/admin/users?role=company"
          className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 transition-colors space-y-1"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>الشركات</span>
            <Building2 className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">{totalCompanies}</div>
          <div className="text-[10px] text-blue-600 font-bold">شركات مسجلة</div>
        </Link>

        <Link
          href="/admin/campaigns"
          className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 transition-colors space-y-1"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>الحملات والمهام</span>
            <Megaphone className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">
            {totalCampaigns} / {totalTasks}
          </div>
          <div className="text-[10px] text-purple-600 font-bold">حملة / مهمة</div>
        </Link>

        <Link
          href="/admin/users?role=marketer"
          className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 transition-colors space-y-1"
        >
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>المسوقون</span>
            <Share2 className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">{totalMarketers}</div>
          <div className="text-[10px] text-indigo-600 font-bold">شركاء إحالة</div>
        </Link>
      </div>

      {/* Recent Ledger Audit Stream */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-amber-500" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              آخر الحركات والقيود في دفتر الحسابات المحاسبي (Double-Entry Ledger)
            </h2>
          </div>
          <Link
            href="/admin/finance"
            className="text-xs font-bold text-amber-600 hover:underline"
          >
            مشاهدة جميع القيود ←
          </Link>
        </div>

        <div className="space-y-3">
          {state.ledgerTransactions.slice(0, 5).map((tx) => (
            <div
              key={tx.id}
              className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div className="space-y-0.5">
                <div className="font-bold text-slate-900 dark:text-white">{tx.descriptionAr}</div>
                <div className="text-[10px] text-slate-400">
                  القيد: #{tx.id} • بواسطة: {tx.initiatorEmail} • التاريخ: {new Date(tx.timestamp).toLocaleString()}
                </div>
              </div>
              <div className="text-left font-black text-sm text-slate-800 dark:text-slate-200">
                {tx.totalAmount.toLocaleString()} د.ع
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
