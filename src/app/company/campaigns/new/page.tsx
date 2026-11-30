'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { usePlatform } from '@/context/PlatformContext';
import Sidebar from '@/components/Sidebar';
import {
  Megaphone,
  DollarSign,
  Users,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Wallet,
} from 'lucide-react';

export default function NewCampaignPage() {
  const router = useRouter();
  const { currentUser, getUserWallet, createCampaign } = usePlatform();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [targetObjective, setTargetObjective] = useState('');
  const [totalBudgetIQD, setTotalBudgetIQD] = useState<number>(150000);
  const [rewardPerParticipantIQD, setRewardPerParticipantIQD] = useState<number>(1500);
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(
    new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0]
  );
  const [conditionsText, setConditionsText] = useState(
    'حساب عراقي موثق\nتنفيذ المهمة مرة واحدة فقط\nتقديم لقطة شاشة واضحة'
  );

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!currentUser || currentUser.role !== 'company') {
    return <div className="p-8 text-center text-slate-500">مخصص للشركات المعتمدة فقط</div>;
  }

  const wallet = getUserWallet(currentUser.id);
  const estimatedParticipants = Math.floor(totalBudgetIQD / (rewardPerParticipantIQD || 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (wallet.availableBalance < totalBudgetIQD) {
      setError(
        `رصيدك المتاح (${wallet.availableBalance.toLocaleString()} د.ع) غير كافٍ لتغطية ميزانية الحملة (${totalBudgetIQD.toLocaleString()} د.ع). يرجى شحن المحفظة أولاً.`
      );
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      const conditions = conditionsText
        .split('\n')
        .map((c) => c.trim())
        .filter(Boolean);

      const res = createCampaign({
        title,
        description,
        targetObjective,
        totalBudgetIQD,
        rewardPerParticipantIQD,
        targetParticipantsCount: estimatedParticipants,
        startDate: new Date(startDate).toISOString(),
        endDate: new Date(endDate).toISOString(),
        eligibilityConditions: conditions,
      });

      setSubmitting(false);

      if (res.success) {
        setSuccess(res.message);
        setTimeout(() => {
          router.push('/company');
        }, 1200);
      } else {
        setError(res.message);
      }
    }, 400);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">إطلاق حملة تسويقية جديدة</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              حدد الميزانية والمكافأة لكل مشارك وسيتم حجز المبلغ في الضمان المالي لحماية التنفيذ
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-right">
            <span className="text-slate-400 block">رصيد محفظتك المتاح:</span>
            <span className="font-black text-brand-600">{wallet.availableBalance.toLocaleString()} د.ع</span>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 text-xs text-emerald-700 font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                عنوان الحملة
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="مثال: حملة تجربة وتقييم تطبيق توصيل الطلبات في بغداد"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                وصف الحملة وأهدافها
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="اشرح الهدف من الحملة والنتائج المطلوبة من المستخدمين..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Financials Budget Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  الميزانية الكلية (IQD)
                </label>
                <input
                  type="number"
                  step={5000}
                  min={10000}
                  required
                  value={totalBudgetIQD}
                  onChange={(e) => setTotalBudgetIQD(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  المكافأة لكل مشارك (IQD)
                </label>
                <input
                  type="number"
                  step={250}
                  min={500}
                  required
                  value={rewardPerParticipantIQD}
                  onChange={(e) => setRewardPerParticipantIQD(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  العدد المتوقع للمشاركين
                </label>
                <div className="px-3 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-xs font-black text-slate-800 dark:text-slate-100">
                  {estimatedParticipants} مشارك
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  تاريخ بداية الحملة
                </label>
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  تاريخ نهاية الحملة
                </label>
                <input
                  type="date"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                شروط المشاركة (سطر لكل شرط)
              </label>
              <textarea
                rows={3}
                value={conditionsText}
                onChange={(e) => setConditionsText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Link
              href="/company"
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-100"
            >
              إلغاء
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md disabled:opacity-50"
            >
              {submitting ? 'جارٍ الحجز والإنشاء...' : 'حجز الميزانية وإطلاق الحملة'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
