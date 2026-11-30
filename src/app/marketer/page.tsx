'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePlatform } from '@/context/PlatformContext';
import Sidebar from '@/components/Sidebar';
import {
  Share2,
  Copy,
  Check,
  Users,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle2,
  Wallet,
  Sparkles,
} from 'lucide-react';

export default function MarketerDashboardPage() {
  const { currentUser, getUserWallet, state } = usePlatform();
  const [copied, setCopied] = useState(false);

  if (!currentUser || currentUser.role !== 'marketer') {
    return <div className="p-8 text-center text-slate-500">مخصص لشركاء التسويق المعتمدين</div>;
  }

  const marketer = currentUser as any;
  const wallet = getUserWallet(currentUser.id);

  const referralCode = marketer.referralCode || 'IQ-ALI99';
  const referralLink = `https://mohimtak.iq/register?ref=${referralCode}`;

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-700 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black">
                بوابة الشريك والمسوق: {marketer.fullName}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-bold">
                نسبة العمولة: {marketer.commissionRatePercent || state.settings.defaultMarketerCommissionPercent}%
              </span>
            </div>
            <p className="text-xs sm:text-sm text-purple-100">
              تتبع المسجلين عن طريقك، العمولات المكتسبة، وسحب مستحقاتك مباشرة لمحفظتك
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/wallet"
              className="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-md hover:bg-slate-100 transition-all flex items-center gap-1.5"
            >
              <Wallet className="w-4 h-4 text-purple-600" />
              <span>محفظة العمولات</span>
            </Link>
          </div>
        </div>

        {/* Referral Link Quick Box */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              رابط الإحالة المباشر الخاص بك:
            </span>
            <span className="text-xs font-mono font-bold text-purple-600">كود: {referralCode}</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={referralLink}
              className="flex-1 px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-mono border border-slate-200 dark:border-slate-700"
            />
            <button
              onClick={copyLink}
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
            >
              {copied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'تم النسخ!' : 'نسخ'}</span>
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>إجمالي المسجلين</span>
              <Users className="w-4 h-4 text-purple-500" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {marketer.totalReferredCount || 42}
            </div>
            <div className="text-[11px] text-slate-400">مستخدم مسجل عبر كودك</div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>المستخدمون النشطون</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
              {marketer.activeReferredCount || 28}
            </div>
            <div className="text-[11px] text-slate-400">أنجزوا مهام معتمدة</div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>العمولات المكتسبة المتاحة</span>
              <DollarSign className="w-4 h-4 text-brand-500" />
            </div>
            <div className="text-2xl font-black text-brand-600 dark:text-brand-400">
              {wallet.availableBalance.toLocaleString()}{' '}
              <span className="text-xs">د.ع</span>
            </div>
            <div className="text-[11px] text-slate-400">جاهزة للسحب الفوري</div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>إجمالي العمولات المصروفة</span>
              <TrendingUp className="w-4 h-4 text-blue-500" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {(marketer.paidCommissionsIQD || wallet.totalWithdrawn).toLocaleString()}{' '}
              <span className="text-xs font-bold text-slate-400">د.ع</span>
            </div>
            <div className="text-[11px] text-slate-400">تم تحويلها بنجاح</div>
          </div>
        </div>

        {/* Marketing Rules Box */}
        <div className="p-6 rounded-2xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>قواعد وضمانات احتساب العمولات</span>
          </h3>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
              <span>تحتسب العمولة فور اعتماد مراجعة الإثبات في المهمة للمستخدم المحال.</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
              <span>يتم قيد العمولة آلياً في دفتر الحسابات المزدوج (Ledger) كالتزام مالي موثق.</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
              <span>تمنع المنصة الإحالات الوهمية أو تسجيل حسابات متعددة لنفس الجهاز وتخضع لفلاتر أمان.</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
