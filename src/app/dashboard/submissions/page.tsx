'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePlatform } from '@/context/PlatformContext';
import { FileCheck, Clock, CheckCircle2, XCircle, AlertTriangle, ExternalLink } from 'lucide-react';

export default function SubmissionsPage() {
  const { state, currentUser, raiseDispute } = usePlatform();
  const [filterStatus, setFilterStatus] = useState<'all' | 'under_review' | 'approved' | 'rejected'>('all');
  const [disputeModalSubId, setDisputeModalSubId] = useState<string | null>(null);
  const [disputeReason, setDisputeReason] = useState('');
  const [disputeEvidence, setDisputeEvidence] = useState('');

  if (!currentUser) return null;

  const mySubmissions = state.submissions.filter((s) => s.userId === currentUser.id);

  const filtered = mySubmissions.filter((s) => {
    if (filterStatus === 'all') return true;
    return s.status === filterStatus;
  });

  const handleRaiseDispute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!disputeModalSubId || !disputeReason) return;
    raiseDispute(disputeModalSubId, disputeReason, disputeEvidence);
    setDisputeModalSubId(null);
    setDisputeReason('');
    setDisputeEvidence('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">إثباتاتي ومتابعة المهام</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            سجل كامل بجميع مشاركاتك، وحالة المراجعة، والمكافآت المعتمدة أو المرفوضة
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              filterStatus === 'all' ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            الكل ({mySubmissions.length})
          </button>
          <button
            onClick={() => setFilterStatus('under_review')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              filterStatus === 'under_review' ? 'bg-amber-500 text-white' : 'text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            قيد التدقيق
          </button>
          <button
            onClick={() => setFilterStatus('approved')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              filterStatus === 'approved' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            المقبولة
          </button>
          <button
            onClick={() => setFilterStatus('rejected')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              filterStatus === 'rejected' ? 'bg-red-600 text-white' : 'text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            المرفوضة
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-16 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <FileCheck className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300">لا توجد إثباتات مطابقة للتصفية</h3>
          <p className="text-xs text-slate-400">تصفح المهام النشطة وابدأ بإرسال إثباتاتك الأولى.</p>
          <Link
            href="/dashboard/tasks"
            className="inline-block px-4 py-2 rounded-xl bg-brand-600 text-white font-bold text-xs shadow"
          >
            استعراض المهام المتاحة
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((sub) => (
            <div
              key={sub.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {sub.taskTitle}
                    </h3>
                    <span className="text-xs text-slate-400">بواسطة: {sub.companyName}</span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    رقم الإثبات: #{sub.id} • تاريخ الإرسال: {new Date(sub.createdAt).toLocaleString()}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                      sub.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : sub.status === 'rejected'
                        ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {sub.status === 'approved' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : sub.status === 'rejected' ? (
                      <XCircle className="w-3.5 h-3.5" />
                    ) : (
                      <Clock className="w-3.5 h-3.5 animate-pulse" />
                    )}
                    <span>
                      {sub.status === 'approved'
                        ? 'تم القبول والإيداع'
                        : sub.status === 'rejected'
                        ? 'تم الرفض'
                        : 'قيد التدقيق والمراجعة'}
                    </span>
                  </span>
                  <span className="font-black text-sm text-brand-600 dark:text-brand-400">
                    +{sub.rewardIQD.toLocaleString()} د.ع
                  </span>
                </div>
              </div>

              {/* Submission Content */}
              <div className="text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl space-y-2">
                <div>
                  <span className="font-bold text-slate-500">نص وتفاصيل الإثبات: </span>
                  <span>{sub.proofText}</span>
                </div>
                {sub.proofLink && (
                  <div>
                    <span className="font-bold text-slate-500">الرابط المرفق: </span>
                    <a href={sub.proofLink} target="_blank" rel="noreferrer" className="text-brand-600 underline">
                      {sub.proofLink}
                    </a>
                  </div>
                )}
                {sub.proofImageUrl && (
                  <div className="pt-1">
                    <span className="block font-bold text-slate-500 mb-1">صورة لقطة الشاشة المرفقة:</span>
                    <img
                      src={sub.proofImageUrl}
                      alt="Proof"
                      className="max-h-48 rounded-lg border border-slate-200 dark:border-slate-700 object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Rejection Note & Dispute Option */}
              {sub.status === 'rejected' && (
                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="text-red-700 dark:text-red-300">
                    <strong>سبب الرفض من قبل المراجع: </strong>
                    <span>{sub.rejectionReason}</span>
                  </div>
                  <button
                    onClick={() => setDisputeModalSubId(sub.id)}
                    className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold whitespace-nowrap shadow-sm"
                  >
                    رفع اعتراض ونزاع للإدارة
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Dispute Modal */}
      {disputeModalSubId && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <span>رفع نزاع إداري على رفض المهمة</span>
            </h3>
            <p className="text-xs text-slate-500">
              سيتولى فريق الرقابة المركزية فحص إثباتك وقرار الشركة للفصل في استحقاق المكافأة.
            </p>

            <form onSubmit={handleRaiseDispute} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  سبب الاعتراض
                </label>
                <input
                  type="text"
                  required
                  value={disputeReason}
                  onChange={(e) => setDisputeReason(e.target.value)}
                  placeholder="مثال: الإثبات صحيح ومطابق للشروط بالكامل..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  الأدلة الإضافية والتوضيح
                </label>
                <textarea
                  rows={3}
                  required
                  value={disputeEvidence}
                  onChange={(e) => setDisputeEvidence(e.target.value)}
                  placeholder="وضح سبب صحة إنجازك للمهمة..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white dark:bg-slate-800"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDisputeModalSubId(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-100"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs"
                >
                  إرسال النزاع للإدارة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
