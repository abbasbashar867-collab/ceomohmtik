'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePlatform } from '@/context/PlatformContext';
import Sidebar from '@/components/Sidebar';
import {
  FileSearch,
  CheckCircle2,
  XCircle,
  Clock,
  ExternalLink,
  AlertCircle,
  Eye,
} from 'lucide-react';

export default function CompanySubmissionsPage() {
  const { currentUser, state, reviewSubmission } = usePlatform();

  const [inspectModalSub, setInspectModalSub] = useState<any>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectBox, setShowRejectBox] = useState(false);

  if (!currentUser || currentUser.role !== 'company') {
    return <div className="p-8 text-center text-slate-500">مخصص للشركات المعتمدة فقط</div>;
  }

  const submissions = state.submissions.filter((s) => s.companyId === currentUser.id);

  const handleApprove = (id: string) => {
    reviewSubmission(id, 'approved');
    setInspectModalSub(null);
  };

  const handleReject = (id: string) => {
    if (!rejectReason) return;
    reviewSubmission(id, 'rejected', rejectReason);
    setInspectModalSub(null);
    setRejectReason('');
    setShowRejectBox(false);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            مراجعة واعتماد إثباتات المهام
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            افحص لقطات الشاشة وتفاصيل إنجاز المستخدمين واعتمد صرف المكافآت أو ارفض غير المطابق
          </p>
        </div>

        {submissions.length === 0 ? (
          <div className="p-16 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <FileSearch className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300">لا توجد إثباتات واردة حالياً</h3>
            <p className="text-xs text-slate-400">ستظهر هنا الإثباتات المرفوعة من المستخدمين فور إنجاز المهام.</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500">
                  <tr>
                    <th className="p-3.5">المهمة</th>
                    <th className="p-3.5">المستخدم</th>
                    <th className="p-3.5">المكافأة</th>
                    <th className="p-3.5">التاريخ</th>
                    <th className="p-3.5">الحالة</th>
                    <th className="p-3.5">الإجراء</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {submissions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                      <td className="p-3.5 font-bold text-slate-900 dark:text-white max-w-[200px] truncate">
                        {sub.taskTitle}
                      </td>
                      <td className="p-3.5 text-slate-700 dark:text-slate-300 font-semibold">
                        {sub.userName}
                      </td>
                      <td className="p-3.5 font-black text-brand-600 dark:text-brand-400">
                        {sub.rewardIQD.toLocaleString()} د.ع
                      </td>
                      <td className="p-3.5 text-slate-400">
                        {new Date(sub.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            sub.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : sub.status === 'rejected'
                              ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          }`}
                        >
                          {sub.status === 'approved'
                            ? 'معتمد'
                            : sub.status === 'rejected'
                            ? 'مرفوض'
                            : 'قيد المراجعة'}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <button
                          onClick={() => {
                            setInspectModalSub(sub);
                            setShowRejectBox(false);
                            setRejectReason('');
                          }}
                          className="px-3 py-1 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold text-[11px] flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>فحص الإثبات</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Inspection & Review Modal */}
        {inspectModalSub && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    تدقيق إثبات المهمة: {inspectModalSub.taskTitle}
                  </h3>
                  <div className="text-xs text-slate-400 mt-0.5">
                    بواسطة: {inspectModalSub.userName} ({inspectModalSub.userEmail}) • المكافأة: {inspectModalSub.rewardIQD.toLocaleString()} د.ع
                  </div>
                </div>
                <button
                  onClick={() => setInspectModalSub(null)}
                  className="text-xs text-slate-400 hover:text-slate-600"
                >
                  إغلاق
                </button>
              </div>

              {/* Text Proof */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-2">
                <span className="font-bold text-slate-500 block">تفاصيل التنفيذ المدخلة من المستخدم:</span>
                <p className="text-slate-800 dark:text-slate-200 leading-relaxed font-mono">
                  {inspectModalSub.proofText}
                </p>
              </div>

              {/* Link */}
              {inspectModalSub.proofLink && (
                <div className="text-xs">
                  <span className="font-bold text-slate-500">الرابط المرفق: </span>
                  <a
                    href={inspectModalSub.proofLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 underline"
                  >
                    {inspectModalSub.proofLink}
                  </a>
                </div>
              )}

              {/* Screenshot */}
              {inspectModalSub.proofImageUrl && (
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-500 block">لقطة الشاشة المرفقة:</span>
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-black/5 flex items-center justify-center">
                    <img
                      src={inspectModalSub.proofImageUrl}
                      alt="Proof"
                      className="max-h-80 w-auto object-contain"
                    />
                  </div>
                </div>
              )}

              {/* Rejection Box if opened */}
              {showRejectBox && (
                <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 space-y-2">
                  <label className="block text-xs font-bold text-red-900 dark:text-red-200">
                    سبب الرفض (إلزامي ليصل للمستخدم بوضوح):
                  </label>
                  <input
                    type="text"
                    required
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder="مثال: لقطة الشاشة غير واضحة ولا تظهر اسم الحساب..."
                    className="w-full px-3 py-2 rounded-lg border border-red-300 dark:border-red-800 text-xs bg-white dark:bg-slate-900"
                  />
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowRejectBox(false)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                    >
                      إلغاء
                    </button>
                    <button
                      type="button"
                      disabled={!rejectReason}
                      onClick={() => handleReject(inspectModalSub.id)}
                      className="px-4 py-1.5 rounded-lg bg-red-600 text-white font-bold text-xs disabled:opacity-50"
                    >
                      تأكيد الرفض مع السبب
                    </button>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              {inspectModalSub.status === 'under_review' && !showRejectBox && (
                <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowRejectBox(true)}
                    className="px-4 py-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold flex items-center gap-1.5"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>رفض الإثبات</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApprove(inspectModalSub.id)}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>قبول واعتماد صرف المكافأة</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
