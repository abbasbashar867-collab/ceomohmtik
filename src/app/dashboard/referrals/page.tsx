'use client';

import React, { useState } from 'react';
import { usePlatform } from '@/context/PlatformContext';
import { Share2, Copy, Check, Users, DollarSign, Award } from 'lucide-react';

export default function ReferralsPage() {
  const { currentUser, state } = usePlatform();
  const [copied, setCopied] = useState(false);

  if (!currentUser) return null;

  const referralCode = (currentUser as any).referralCode || 'IQ-REF001';
  const referralLink = `https://mohimtak.iq/register?ref=${referralCode}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">برنامج الإحالة والمكافآت</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          شارك رابط دعوتك مع أصدقائك واحصل على عمولات نقدية عند إكمالهم للمهام
        </p>
      </div>

      {/* Share Box */}
      <div className="p-6 rounded-2xl bg-gradient-to-tr from-brand-700 to-primary-700 text-white shadow-lg space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-bold text-brand-200 uppercase tracking-wider">كود الإحالة الخاص بك</span>
          <div className="text-3xl font-black tracking-wider text-white">{referralCode}</div>
        </div>

        <div className="space-y-2">
          <label className="text-xs text-brand-100 font-semibold">رابط التسجيل المباشر</label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={referralLink}
              className="flex-1 px-4 py-2.5 rounded-xl bg-black/25 text-white border border-white/20 text-xs font-mono"
            />
            <button
              onClick={copyToClipboard}
              className="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs flex items-center gap-1.5 shadow hover:bg-slate-100 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'تم النسخ!' : 'نسخ الرابط'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Rules */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
            <Share2 className="w-4 h-4" />
          </div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">1. شارك الرابط</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            انشر الرابط على تليغرام، فيسبوك، أو واتساب بين أصدقائك في العراق.
          </p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 flex items-center justify-center">
            <Users className="w-4 h-4" />
          </div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">2. التسجيل والإنجاز</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            عند تسجيل صديقك وتفعيله لحسابه وإتمام أول مهمة معتمدة.
          </p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-950 text-purple-600 flex items-center justify-center">
            <DollarSign className="w-4 h-4" />
          </div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">3. احتساب العمولة</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            تُودع العمولة مباشرة في محفظتك المتاحة وتسجل في دفتر الحسابات المحاسبي.
          </p>
        </div>
      </div>
    </div>
  );
}
