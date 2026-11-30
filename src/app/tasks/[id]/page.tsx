'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { usePlatform } from '@/context/PlatformContext';
import {
  Target,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  Building2,
  FileText,
  Upload,
  Link2,
  Send,
  ChevronRight,
  Sparkles,
  CreditCard,
} from 'lucide-react';
import { canExecuteTaskWithCard } from '@/lib/cards';
import { uploadProtectedImage } from '@/lib/storage';

export default function TaskDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const taskId = params.id as string;

  const { state, currentUser, submitTaskProof } = usePlatform();

  const task = state.tasks.find((t) => t.id === taskId);

  const [proofText, setProofText] = useState('');
  const [proofImageUrl, setProofImageUrl] = useState('');
  const [uploadingProof, setUploadingProof] = useState(false);
  const [proofLink, setProofLink] = useState('');
  const [confirmedTruth, setConfirmedTruth] = useState(false);

  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!task) {
    return (
      <div className="py-16 text-center space-y-4">
        <h2 className="text-lg font-bold text-slate-800">المهمة المطلوبة غير موجودة أو انتهت صلاحيتها</h2>
        <Link href="/tasks" className="text-xs text-brand-600 font-bold underline">
          العودة لاستعراض المهام
        </Link>
      </div>
    );
  }

  // Check if current user already submitted
  const alreadySubmitted = currentUser
    ? state.submissions.find(
        (s) => s.taskId === task.id && s.userId === currentUser.id && s.status !== 'rejected'
      )
    : null;

  const handleSubmitProof = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!currentUser) {
      setError('يرجى تسجيل الدخول أولاً لتنفيذ المهمة.');
      return;
    }

    if (currentUser.status !== 'approved') {
      setError('حسابك بانتظار مراجعة الإدارة (Pending). لا يمكن رفع إثباتات قبل تفعيل الحساب.');
      return;
    }

    if (!confirmedTruth) {
      setError('يجب الإقرار بصحة الإثبات المرفوع وعدم مخالفته للشروط.');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      const res = submitTaskProof(task.id, {
        proofText,
        proofImageUrl: proofImageUrl || undefined,
        proofLink: proofLink || undefined,
      });

      setSubmitting(false);

      if (res.success) {
        setSuccessMessage(res.message);
      } else {
        setError(res.message);
      }
    }, 400);
  };

  return (
    <div className="py-8 bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Link href="/tasks" className="hover:text-slate-600">
            المهام المتاحة
          </Link>
          <span>/</span>
          <span className="text-slate-700 dark:text-slate-200 font-bold truncate">
            {task.title}
          </span>
        </div>

        {/* Task Header Box */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
                  {task.taskType}
                </span>
                <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  {task.companyName}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                {task.title}
              </h1>
            </div>

            <div className="text-left sm:text-right bg-brand-50 dark:bg-brand-950/60 p-3.5 rounded-xl border border-brand-200 dark:border-brand-900 flex-shrink-0">
              <div className="text-[10px] text-brand-700 dark:text-brand-300 font-bold uppercase">
                مكافأة الإنجاز المضمونة
              </div>
              <div className="text-2xl font-black text-brand-600 dark:text-brand-400">
                +{task.rewardIQD.toLocaleString()} د.ع
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-slate-400 block">المقاعد المتبقية:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {task.availableSeats} من {task.totalSeats}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block">نوع الإثبات المطلوب:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200 capitalize">
                {task.proofType}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block">تاريخ النهاية:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {new Date(task.endDate).toLocaleDateString()}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block">الضمان المالي:</span>
              <span className="font-bold text-emerald-600 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                محجوز ومضمون
              </span>
            </div>
          </div>
        </div>

        {/* Instructions & Conditions */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 space-y-6">
            {/* Step-by-Step Instructions */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-brand-600" />
                <span>خطوات وتعليمات التنفيذ</span>
              </h3>
              <ol className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                {task.instructions.map((step, idx) => (
                  <li key={idx} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/40">
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {/* Conditions */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2 text-amber-600">
                <AlertCircle className="w-4 h-4" />
                <span>شروط القبول وتجنب الرفض</span>
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {task.conditions.map((cond, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Submission Form Section */}
          <div className="md:col-span-5">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Upload className="w-4 h-4 text-brand-600" />
                <span>إرسال إثبات التنفيذ</span>
              </h3>

              {successMessage ? (
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200 leading-relaxed">
                    {successMessage}
                  </div>
                  <Link
                    href="/dashboard/submissions"
                    className="inline-block px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
                  >
                    متابعة حالة الإثبات
                  </Link>
                </div>
              ) : alreadySubmitted ? (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-center space-y-2">
                  <Clock className="w-8 h-8 text-amber-600 mx-auto animate-pulse" />
                  <div className="text-xs font-bold text-amber-900 dark:text-amber-200">
                    لقد قمت بإرسال إثبات لهذه المهمة بالفعل وهو قيد المراجعة.
                  </div>
                  <Link
                    href="/dashboard/submissions"
                    className="inline-block text-xs text-brand-600 font-bold underline"
                  >
                    مشاهدة الإثبات المسجل
                  </Link>
                </div>
              ) : currentUser && !canExecuteTaskWithCard(currentUser.card, task.requiredCardTier || 'standard').allowed ? (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-center space-y-3">
                  <CreditCard className="w-8 h-8 text-amber-600 mx-auto" />
                  <div className="text-xs font-bold text-amber-900 dark:text-amber-200 leading-relaxed">
                    {canExecuteTaskWithCard(currentUser.card, task.requiredCardTier || 'standard').reason}
                  </div>
                  <Link
                    href="/cards"
                    className="inline-block px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs"
                  >
                    شراء أو ترقية البطاقة الآن
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmitProof} className="space-y-4">
                  {error && (
                    <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 text-xs text-red-700 dark:text-red-300">
                      {error}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      نص وتفاصيل الإثبات (اسم الحساب، التعليق...)
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={proofText}
                      onChange={(e) => setProofText(e.target.value)}
                      placeholder="أدخل اسم حسابك في المتجر، تاريخ التنفيذ، وأي تفاصيل مطلوبة..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      رفع صورة إثبات التنفيذ (لقطة شاشة) *
                    </label>
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                      {proofImageUrl ? (
                        <img src={proofImageUrl} alt="إثبات التنفيذ" className="max-h-40 rounded-lg object-contain" />
                      ) : (
                        <>
                          <Upload className="w-6 h-6 text-slate-400 mb-1" />
                          <span className="text-xs text-slate-500">
                            {uploadingProof ? 'جاري رفع الصورة...' : 'اضغط لاختيار صورة من جهازك (JPG, PNG)'}
                          </span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file || !currentUser) return;
                          try {
                            setUploadingProof(true);
                            const res = await uploadProtectedImage(file, `task_proofs/${task.id}/${currentUser.id}`);
                            setProofImageUrl(res.url);
                          } catch (err: any) {
                            setError(err.message || 'فشل رفع الصورة');
                          } finally {
                            setUploadingProof(false);
                          }
                        }}
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      رابط المشاركة أو المنشور (اختياري)
                    </label>
                    <input
                      type="url"
                      value={proofLink}
                      onChange={(e) => setProofLink(e.target.value)}
                      placeholder="https://facebook.com/..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>

                  <div className="flex items-start gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="truthConfirm"
                      checked={confirmedTruth}
                      onChange={(e) => setConfirmedTruth(e.target.checked)}
                      className="mt-0.5 w-4 h-4 text-brand-600 rounded border-slate-300"
                    />
                    <label htmlFor="truthConfirm" className="text-[11px] text-slate-500 leading-snug">
                      أقر بأنني قمت بتنفيذ المهمة بنفسي دون تكرار أو حسابات وهمية، وأن الإثبات صحيح ومطابق للشروط.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4 rtl:rotate-180" />
                    <span>{submitting ? 'جارٍ الإرسال والتدقيق...' : 'تأكيد وإرسال الإثبات'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
