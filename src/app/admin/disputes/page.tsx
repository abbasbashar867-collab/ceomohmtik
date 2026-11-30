'use client';

import React, { useState } from 'react';
import { usePlatform } from '@/context/PlatformContext';
import { Scale, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

export default function AdminDisputesPage() {
  const { state, resolveDispute, reviewSubmission } = usePlatform();
  const [decisionNotes, setDecisionNotes] = useState('');
  const [selectedDispute, setSelectedDispute] = useState<any>(null);

  const handleResolve = (status: 'resolved_user' | 'resolved_company' | 'dismissed') => {
    if (!selectedDispute) return;
    resolveDispute(selectedDispute.id, status, decisionNotes || 'تم الفصل من قبل الإدارة المركزية');

    // If resolved in user's favor, auto approve submission payout
    if (status === 'resolved_user') {
      reviewSubmission(selectedDispute.submissionId, 'approved');
    }

    setSelectedDispute(null);
    setDecisionNotes('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">مركز فض النزاعات والشكاوى</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          التحكيم الإداري بين المستخدمين والشركات حول رفض الإثباتات وصرف المكافآت
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Scale className="w-4 h-4 text-amber-500" />
          <span>النزاعات المسجلة ({state.disputes.length})</span>
        </h2>

        {state.disputes.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs">
            لا توجد نزاعات مفتوحة حالياً. جميع العمليات تسير بسلاسة.
          </div>
        ) : (
          <div className="space-y-3">
            {state.disputes.map((disp) => (
              <div
                key={disp.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 text-xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white text-sm">
                    نزاع على المهمة #{disp.taskId}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                    {disp.status}
                  </span>
                </div>
                <div className="text-slate-600 dark:text-slate-400">
                  الشاكي: {disp.userName} • ضد الشركة: {disp.companyName} • التاريخ: {new Date(disp.createdAt).toLocaleDateString()}
                </div>
                <div className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <strong>سبب النزاع: </strong> {disp.reason}
                  <div className="mt-1 text-slate-500"><strong>الأدلة المرفقة: </strong>{disp.evidenceText}</div>
                </div>

                {disp.status === 'open' && (
                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      onClick={() => {
                        setSelectedDispute(disp);
                        setDecisionNotes('الموافقة لصالح المستخدم وصرف المكافأة فوراً');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-[11px]"
                    >
                      الحكم لصالح المستخدم (صرف المكافأة)
                    </button>
                    <button
                      onClick={() => {
                        setSelectedDispute(disp);
                        setDecisionNotes('تأكيد قرار الشركة برفض الإثبات لعدم استيفاء الشروط');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-red-600 text-white font-bold text-[11px]"
                    >
                      تأييد رفض الشركة
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Decision Modal */}
      {selectedDispute && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              إصدار القرار الإداري النهائي للنزاع
            </h3>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                حيثيات القرار وملاحظات الحكم:
              </label>
              <textarea
                rows={3}
                value={decisionNotes}
                onChange={(e) => setDecisionNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setSelectedDispute(null)}
                className="px-3 py-1.5 rounded-lg border text-xs"
              >
                إلغاء
              </button>
              <button
                onClick={() => handleResolve('resolved_user')}
                className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-xs"
              >
                صرف للمستخدم
              </button>
              <button
                onClick={() => handleResolve('resolved_company')}
                className="px-4 py-1.5 rounded-lg bg-red-600 text-white font-bold text-xs"
              >
                رفض الشكوى
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
