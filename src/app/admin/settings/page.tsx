'use client';

import React, { useState } from 'react';
import { usePlatform } from '@/context/PlatformContext';
import { Settings, Save, CheckCircle2, ShieldCheck, CreditCard } from 'lucide-react';

export default function AdminSettingsPage() {
  const { state, updatePlatformSettings } = usePlatform();

  const [settings, setSettings] = useState(state.settings);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updatePlatformSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">إعدادات المنصة والرسوم المركزية</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          التحكم بحدود السحب، نسب العمولات، بوابات الدفع، وحالات النظام
        </p>
      </div>

      {saved && (
        <div className="p-4 rounded-xl bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>تم حفظ الإعدادات وتوثيق التغيير في سجل التدقيق الأمني بنجاح!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
        {/* Financial Rules */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-brand-600" />
            <span>المعايير والرسوم المالية بالدينار العراقي (IQD)</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                الحد الأدنى للسحب (د.ع)
              </label>
              <input
                type="number"
                step={1000}
                value={settings.minWithdrawalAmountIQD}
                onChange={(e) =>
                  setSettings({ ...settings, minWithdrawalAmountIQD: Number(e.target.value) })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold bg-white dark:bg-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                نسبة رسوم السحب الإدارية (%)
              </label>
              <input
                type="number"
                step={0.5}
                value={settings.withdrawalFeePercent}
                onChange={(e) =>
                  setSettings({ ...settings, withdrawalFeePercent: Number(e.target.value) })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold bg-white dark:bg-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                نسبة عمولة المسوقين الافتراضية (%)
              </label>
              <input
                type="number"
                step={0.5}
                value={settings.defaultMarketerCommissionPercent}
                onChange={(e) =>
                  setSettings({ ...settings, defaultMarketerCommissionPercent: Number(e.target.value) })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold bg-white dark:bg-slate-800"
              />
            </div>
          </div>
        </div>

        {/* Operational Toggles */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-500" />
            <span>مفاتيح وحالات النظام</span>
          </h2>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40">
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">وضع الصيانة (Maintenance Mode)</div>
                <div className="text-[11px] text-slate-400">إيقاف العمليات مؤقتاً لأعمال الصيانة والتحديث</div>
              </div>
              <input
                type="checkbox"
                checked={settings.maintenanceMode}
                onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                className="w-5 h-5 text-amber-600 rounded"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40">
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">إيقاف التسجيل الجديد مؤقتاً</div>
                <div className="text-[11px] text-slate-400">منع فتح حسابات جديدة لفترة محددة</div>
              </div>
              <input
                type="checkbox"
                checked={settings.registrationPaused}
                onChange={(e) => setSettings({ ...settings, registrationPaused: e.target.checked })}
                className="w-5 h-5 text-amber-600 rounded"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40">
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">إيقاف إنشاء الحملات مؤقتاً</div>
                <div className="text-[11px] text-slate-400">تقييد الشركات من إطلاق حملات جديدة</div>
              </div>
              <input
                type="checkbox"
                checked={settings.campaignCreationPaused}
                onChange={(e) => setSettings({ ...settings, campaignCreationPaused: e.target.checked })}
                className="w-5 h-5 text-amber-600 rounded"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            <span>حفظ الإعدادات وتطبيقها</span>
          </button>
        </div>
      </form>
    </div>
  );
}
