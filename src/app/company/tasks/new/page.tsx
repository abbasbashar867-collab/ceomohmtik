'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { usePlatform } from '@/context/PlatformContext';
import Sidebar from '@/components/Sidebar';
import { Plus, Trash2 } from 'lucide-react';
import { ProofType } from '@/types';

export default function NewTaskPage() {
  const router = useRouter();
  const { currentUser, createTask, state } = usePlatform();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [taskType, setTaskType] = useState<any>('app_review');
  const [customTaskType, setCustomTaskType] = useState('');
  const [rewardIQD, setRewardIQD] = useState<number>(1500);
  const [totalSeats, setTotalSeats] = useState<number>(50);
  const [proofType, setProofType] = useState<ProofType>('screenshot');
  const [proofInstructions, setProofInstructions] = useState('ارفع لقطة شاشة واضحة تظهر إتمام المهمة واسم حسابك');
  const [instructions, setInstructions] = useState<string[]>([
    'قم بتحميل التطبيق أو فتح الرابط المطلوب.',
    'نفذ الإجراء المطلوب بدقة.',
    'التقط لقطة شاشة واضحة تظهر اسم المستخدم والإجراء المكتمل.',
  ]);
  const [conditions] = useState<string[]>([
    'المشاركة مسموحة لمرة واحدة فقط لكل مستخدم.',
    'يمنع استخدام الحسابات الوهمية أو المكررة.',
  ]);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!currentUser || currentUser.role !== 'company') {
    return <div className="p-8 text-center text-slate-500">مخصص للشركات المعتمدة فقط</div>;
  }

  const handleAddInstruction = () => {
    setInstructions([...instructions, '']);
  };

  const handleUpdateInstruction = (index: number, val: string) => {
    const updated = [...instructions];
    updated[index] = val;
    setInstructions(updated);
  };

  const handleRemoveInstruction = (index: number) => {
    setInstructions(instructions.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (taskType === 'other' && !customTaskType.trim()) {
      setError('يرجى تحديد نوع المهمة المخصص.');
      return;
    }

    const res = createTask({
      title,
      description,
      taskType,
      customTaskType: taskType === 'other' ? customTaskType.trim() : undefined,
      rewardIQD,
      totalSeats,
      proofType,
      proofInstructions,
      instructions: instructions.filter(Boolean),
      conditions: conditions.filter(Boolean),
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 86400000).toISOString(),
    });

    if (res.success) {
      setSuccess(res.message);
      setTimeout(() => {
        router.push('/dashboard/company');
      }, 1000);
    } else {
      setError(res.message);
    }
  };

  const totalRewards = rewardIQD * totalSeats;
  const feePercent = state.settings.platformCampaignFeePercent;
  const platformFee = Math.round(totalRewards * (feePercent / 100));
  const totalCost = totalRewards + platformFee;

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">إنشاء ونشر مهمة جديدة</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            حدد شروط المهمة وخطوات التنفيذ ونوع الإثبات المطلوب من المستخدمين
          </p>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 text-red-700 text-xs font-bold">{error}</div>
        )}
        {success && (
          <div className="p-4 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold">{success}</div>
        )}

        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                عنوان المهمة
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="مثال: تقييم متجرنا في خرائط جوجل بـ 5 نجوم"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                وصف موجز للمهمة
              </label>
              <textarea
                rows={2}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="وضح المطلوب باختصار..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  نوع المهمة
                </label>
                <select
                  value={taskType}
                  onChange={(e) => setTaskType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 font-bold"
                >
                  <option value="app_review">تقييم تطبيق</option>
                  <option value="social_share">مشاركة تواصل اجتماعي</option>
                  <option value="survey">استبيان</option>
                  <option value="content_creation">صناعة محتوى</option>
                  <option value="signup">تسجيل في موقع</option>
                  <option value="other">أخرى (Other)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  المكافأة لكل مشارك (د.ع)
                </label>
                <input
                  type="number"
                  step={250}
                  min={500}
                  required
                  value={rewardIQD}
                  onChange={(e) => setRewardIQD(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold bg-white dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  عدد المقاعد الكلي
                </label>
                <input
                  type="number"
                  min={5}
                  required
                  value={totalSeats}
                  onChange={(e) => setTotalSeats(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold bg-white dark:bg-slate-800"
                />
              </div>
            </div>

            {taskType === 'other' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  حدد نوع المهمة (Specify the task type) *
                </label>
                <input
                  type="text"
                  required
                  value={customTaskType}
                  onChange={(e) => setCustomTaskType(e.target.value)}
                  placeholder="اكتب تصنيف المهمة المطلوب..."
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800"
                />
              </div>
            )}

            {/* Company Platform Fee Breakdown */}
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 text-xs space-y-1.5">
              <div className="font-bold text-blue-900 dark:text-blue-200">ملخص التكلفة والعمولة (تُحتسب على الشركة):</div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>إجمالي مكافآت العملاء ({totalSeats} × {rewardIQD.toLocaleString()} د.ع):</span>
                <span className="font-bold">{totalRewards.toLocaleString()} د.ع</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>رسوم المنصة ({feePercent}%):</span>
                <span className="font-bold">{platformFee.toLocaleString()} د.ع</span>
              </div>
              <div className="flex justify-between font-black text-blue-700 dark:text-blue-300 border-t border-blue-200 dark:border-blue-800 pt-1">
                <span>التكلفة الإجمالية على الشركة:</span>
                <span>{totalCost.toLocaleString()} د.ع</span>
              </div>
            </div>

            {/* Proof Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  نوع الإثبات المطلوب
                </label>
                <select
                  value={proofType}
                  onChange={(e) => setProofType(e.target.value as ProofType)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 font-bold"
                >
                  <option value="screenshot">لقطة شاشة (صورة)</option>
                  <option value="link">رابط مباشر</option>
                  <option value="text">نص أو كود</option>
                  <option value="mixed">مختلط (صورة + رابط)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  تعليمات رفع الإثبات
                </label>
                <input
                  type="text"
                  required
                  value={proofInstructions}
                  onChange={(e) => setProofInstructions(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800"
                />
              </div>
            </div>

            {/* Step-by-Step Instructions */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  خطوات التنفيذ المحددة
                </label>
                <button
                  type="button"
                  onClick={handleAddInstruction}
                  className="text-xs text-blue-600 font-bold flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>إضافة خطوة</span>
                </button>
              </div>

              {instructions.map((inst, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400 w-6 text-center">{idx + 1}.</span>
                  <input
                    type="text"
                    required
                    value={inst}
                    onChange={(e) => handleUpdateInstruction(idx, e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800"
                  />
                  {instructions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveInstruction(idx)}
                      className="p-2 text-slate-400 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Link
              href="/dashboard/company"
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold hover:bg-slate-100"
            >
              إلغاء
            </Link>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
            >
              نشر المهمة للمستخدمين
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
