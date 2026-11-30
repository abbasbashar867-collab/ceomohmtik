'use client';

import React, { useState } from 'react';
import { usePlatform } from '@/context/PlatformContext';
import {
  FileSearch,
  CheckCircle2,
  XCircle,
  Clock,
  UserCheck,
  Building2,
  Share2,
  ArrowDownLeft,
  ArrowUpRight,
  Eye,
  AlertCircle,
  Megaphone,
} from 'lucide-react';

export default function ApprovalsCenterPage() {
  const {
    state,
    approveAccount,
    rejectAccount,
    approveDeposit,
    rejectDeposit,
    settleWithdrawal,
    rejectWithdrawal,
    reviewSubmission,
    approveCardPurchase,
    rejectCardPurchase,
  } = usePlatform();

  const [activeSection, setActiveSection] = useState<
    'accounts' | 'deposits' | 'withdrawals' | 'cards' | 'submissions'
  >('accounts');

  // Pending items
  const pendingAccounts = [
    ...state.users.filter((u) => u.status === 'pending').map((u) => ({ ...u, entityRole: 'user' as const })),
    ...state.companies.filter((c) => c.status === 'pending').map((c) => ({ ...c, entityRole: 'company' as const })),
    ...state.marketers.filter((m) => m.status === 'pending').map((m) => ({ ...m, entityRole: 'marketer' as const })),
  ];

  const pendingDeposits = state.deposits.filter((d) => d.status === 'pending');
  const pendingWithdrawals = state.withdrawals.filter((w) => w.status === 'pending');
  const pendingCards = (state.cardRequests || []).filter(
    (c) => c.status === 'pending_admin_approval' || c.status === 'pending_payment' || c.status === 'renewal_pending'
  );
  const pendingSubmissions = state.submissions.filter((s) => s.status === 'under_review');

  // Modal State for Reject Reason
  const [rejectModalData, setRejectModalData] = useState<{
    type: 'account' | 'deposit' | 'withdrawal' | 'submission';
    id: string;
    role?: any;
  } | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  // Settlement Modal for Withdrawal
  const [settleModalWithdrawal, setSettleModalWithdrawal] = useState<any>(null);
  const [settleRef, setSettleRef] = useState('');

  // Image Lightbox Preview Modal
  const [previewImage, setPreviewImage] = useState<{ url: string; title: string } | null>(null);

  const handleConfirmReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectModalData || !rejectionReason) return;

    if (rejectModalData.type === 'account') {
      rejectAccount(rejectModalData.id, rejectModalData.role, rejectionReason);
    } else if (rejectModalData.type === 'deposit') {
      rejectDeposit(rejectModalData.id, rejectionReason);
    } else if (rejectModalData.type === 'withdrawal') {
      rejectWithdrawal(rejectModalData.id, rejectionReason);
    } else if (rejectModalData.type === 'submission') {
      reviewSubmission(rejectModalData.id, 'rejected', rejectionReason);
    }

    setRejectModalData(null);
    setRejectionReason('');
  };

  const handleConfirmSettlement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!settleModalWithdrawal || !settleRef) return;
    settleWithdrawal(settleModalWithdrawal.id, settleRef);
    setSettleModalWithdrawal(null);
    setSettleRef('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">مركز الموافقات الموحد</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          مراجعة واعتماد الحسابات الجديدة، طلبات شحن المحافظ، أوامر السحب، وإثباتات إنجاز المهام
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold flex-wrap">
        <button
          onClick={() => setActiveSection('accounts')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
            activeSection === 'accounts'
              ? 'bg-amber-500 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>الحسابات الجديدة ({pendingAccounts.length})</span>
        </button>

        <button
          onClick={() => setActiveSection('deposits')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
            activeSection === 'deposits'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <ArrowDownLeft className="w-4 h-4" />
          <span>طلبات الشحن ({pendingDeposits.length})</span>
        </button>

        <button
          onClick={() => setActiveSection('withdrawals')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
            activeSection === 'withdrawals'
              ? 'bg-purple-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <ArrowUpRight className="w-4 h-4" />
          <span>طلبات السحب ({pendingWithdrawals.length})</span>
        </button>

        <button
          onClick={() => setActiveSection('cards')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
            activeSection === 'cards'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Megaphone className="w-4 h-4" />
          <span>تصدير البطاقات ({pendingCards.length})</span>
        </button>

        <button
          onClick={() => setActiveSection('submissions')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
            activeSection === 'submissions'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <FileSearch className="w-4 h-4" />
          <span>إثباتات المهام ({pendingSubmissions.length})</span>
        </button>
      </div>

      {/* SECTION 1: Pending Accounts */}
      {activeSection === 'accounts' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            الحسابات الجديدة بانتظار التحقق والموافقة ({pendingAccounts.length})
          </h2>

          {pendingAccounts.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              لا توجد طلبات حسابات جديدة معلقة حالياً.
            </div>
          ) : (
            <div className="space-y-3">
              {pendingAccounts.map((acc) => (
                <div
                  key={acc.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">
                        {acc.fullName}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                        {acc.entityRole === 'company' ? 'شركة' : acc.entityRole === 'marketer' ? 'مسوق' : 'مستخدم'}
                      </span>
                    </div>
                    <div className="text-slate-500">
                      البريد: {acc.email} • الهاتف: {acc.phone} • مسجل بتاريخ: {new Date(acc.createdAt).toLocaleDateString()}
                    </div>
                    {acc.entityRole === 'company' && (
                      <div className="text-blue-600 font-semibold">
                        اسم المنشأة: {(acc as any).companyName} • النشاط: {(acc as any).businessDescription || 'غير محدد'}
                      </div>
                    )}
                    {(acc as any).kycDocuments && (
                      <div className="flex items-center gap-3 pt-2">
                        {(acc as any).kycDocuments.frontIdImage && (
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewImage({
                                url: (acc as any).kycDocuments.frontIdImage,
                                title: `الهوية الأمامية — ${acc.fullName}`,
                              })
                            }
                            className="group relative rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700"
                          >
                            <img
                              src={(acc as any).kycDocuments.frontIdImage}
                              alt="الهوية الأمامية"
                              className="h-16 w-24 object-cover group-hover:opacity-80"
                            />
                            <span className="block text-[10px] font-bold bg-slate-900/75 text-white px-1.5 py-0.5 text-center">
                              عرض الهوية
                            </span>
                          </button>
                        )}
                        {(acc as any).kycDocuments.residenceCardImage && (
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewImage({
                                url: (acc as any).kycDocuments.residenceCardImage,
                                title: `بطاقة السكن — ${acc.fullName}`,
                              })
                            }
                            className="group relative rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700"
                          >
                            <img
                              src={(acc as any).kycDocuments.residenceCardImage}
                              alt="بطاقة السكن"
                              className="h-16 w-24 object-cover group-hover:opacity-80"
                            />
                            <span className="block text-[10px] font-bold bg-slate-900/75 text-white px-1.5 py-0.5 text-center">
                              بطاقة السكن
                            </span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setRejectModalData({ type: 'account', id: acc.id, role: acc.entityRole })}
                      className="px-3.5 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold flex items-center gap-1"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>رفض</span>
                    </button>
                    <button
                      onClick={() => approveAccount(acc.id, acc.entityRole)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>موافقة وتفعيل</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 2: Pending Deposits */}
      {activeSection === 'deposits' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            طلبات شحن المحافظ بانتظار مطابقة الحوالات ({pendingDeposits.length})
          </h2>

          {pendingDeposits.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">لا توجد طلبات شحن معلقة.</div>
          ) : (
            <div className="space-y-3">
              {pendingDeposits.map((dep) => (
                <div
                  key={dep.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">
                        {dep.amount.toLocaleString()} د.ع
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800">
                        {dep.paymentMethod}
                      </span>
                    </div>
                    <div className="text-slate-500">
                      الحساب: {dep.accountName} ({dep.accountRole}) • الرقم المرجعي: {dep.transferReferenceNumber || 'غير مذكور'}
                    </div>
                    {dep.proofDocumentUrl && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewImage({
                              url: dep.proofDocumentUrl!,
                              title: `إشعار شحن — ${dep.accountName}`,
                            })
                          }
                          className="text-blue-600 underline font-bold flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>فتح ومعاينة صورة إشعار الحوالة</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setRejectModalData({ type: 'deposit', id: dep.id })}
                      className="px-3.5 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold"
                    >
                      رفض الحوالة
                    </button>
                    <button
                      onClick={() => approveDeposit(dep.id)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow"
                    >
                      تأكيد ومطابقة الإيداع
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: Pending Withdrawals */}
      {activeSection === 'withdrawals' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            أوامر سحب الأرباح بانتظار التحويل الفعلي ({pendingWithdrawals.length})
          </h2>

          {pendingWithdrawals.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">لا توجد طلبات سحب معلقة.</div>
          ) : (
            <div className="space-y-3">
              {pendingWithdrawals.map((wth) => (
                <div
                  key={wth.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">
                        المطلوب: {wth.amount.toLocaleString()} د.ع (صافي التحويل: {wth.netPayoutAmount.toLocaleString()} د.ع)
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800">
                        {wth.payoutMethod}
                      </span>
                    </div>
                    <div className="text-slate-700 dark:text-slate-300 font-semibold">
                      المستلم: {wth.recipientAccountName} • رقم المحفظة: {wth.recipientAccountNumber}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      طلب بواسطة: {wth.accountName} ({wth.accountRole}) • التاريخ: {new Date(wth.createdAt).toLocaleString()}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setRejectModalData({ type: 'withdrawal', id: wth.id })}
                      className="px-3.5 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold"
                    >
                      رفض واسترداد
                    </button>
                    <button
                      onClick={() => setSettleModalWithdrawal(wth)}
                      className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow"
                    >
                      تسوية وإثبات الدفع
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 4: Pending Card Exports */}
      {activeSection === 'cards' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            طلبات تصدير وتفعيل بطاقات العضوية ({pendingCards.length})
          </h2>

          {pendingCards.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">لا توجد طلبات بطاقات معلقة حالياً.</div>
          ) : (
            <div className="space-y-3">
              {pendingCards.map((req) => (
                <div
                  key={req.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-1">
                    <div className="font-bold text-slate-900 dark:text-white text-sm">
                      {req.accountName} ({req.accountRole}) — فئة: {req.tier}
                    </div>
                    <div className="text-slate-500">
                      رقم العضوية: <span className="font-mono font-bold">{req.membershipNumber}</span> • السعر: {req.priceIQD.toLocaleString()} د.ع
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => rejectCardPurchase(req.id, 'لم يتم تأكيد الدفع')}
                      className="px-3.5 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold"
                    >
                      رفض
                    </button>
                    <button
                      onClick={() =>
                        approveCardPurchase(
                          req.id,
                          new Date(Date.now() + 365 * 86400000).toISOString()
                        )
                      }
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow"
                    >
                      تفعيل وتصدير البطاقة (سنة)
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 5: Pending Submissions */}
      {activeSection === 'submissions' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            إثباتات المهام قيد فحص الإدارة ({pendingSubmissions.length})
          </h2>

          {pendingSubmissions.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">لا توجد إثباتات بانتظار المراجعة.</div>
          ) : (
            <div className="space-y-3">
              {pendingSubmissions.map((sub) => (
                <div
                  key={sub.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-1">
                    <div className="font-bold text-slate-900 dark:text-white text-sm">
                      {sub.taskTitle}
                    </div>
                    <div className="text-slate-600 dark:text-slate-400">
                      المستخدم: {sub.userName} • الشركة: {sub.companyName} • المكافأة: {sub.rewardIQD.toLocaleString()} د.ع
                    </div>
                    <div className="text-slate-500 font-mono bg-white dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-800">
                      {sub.proofText}
                    </div>
                    {sub.proofImageUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewImage({
                            url: sub.proofImageUrl!,
                            title: `إثبات المهمة — ${sub.userName}`,
                          })
                        }
                        className="mt-1 inline-flex items-center gap-1.5 text-brand-600 font-bold underline"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>فتح صورة إثبات التنفيذ</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setRejectModalData({ type: 'submission', id: sub.id })}
                      className="px-3.5 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold"
                    >
                      رفض
                    </button>
                    <button
                      onClick={() => reviewSubmission(sub.id, 'approved')}
                      className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow"
                    >
                      اعتماد وصرف المكافأة
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Reject Reason Modal */}
      {rejectModalData && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2 text-red-600">
              <AlertCircle className="w-5 h-5" />
              <span>تأكيد الرفض مع تسجيل السبب</span>
            </h3>

            <form onSubmit={handleConfirmReject} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  سبب الرفض (إلزامي للتوثيق والإشعار):
                </label>
                <textarea
                  rows={3}
                  required
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="أدخل سبب الرفض بوضوح ليظهر للمستخدم أو الشركة في الإشعار وسجل التدقيق..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRejectModalData(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold hover:bg-slate-100"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs"
                >
                  تأكيد الرفض
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Settle Withdrawal Modal */}
      {settleModalWithdrawal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2 text-purple-600">
              <CheckCircle2 className="w-5 h-5" />
              <span>إثبات وتسوية الحوالة النقدية للسحب</span>
            </h3>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs space-y-1">
              <div><strong>المستلم: </strong>{settleModalWithdrawal.recipientAccountName}</div>
              <div><strong>الرقم: </strong>{settleModalWithdrawal.recipientAccountNumber} ({settleModalWithdrawal.payoutMethod})</div>
              <div><strong>صافي المبلغ المحول: </strong>{settleModalWithdrawal.netPayoutAmount.toLocaleString()} د.ع</div>
            </div>

            <form onSubmit={handleConfirmSettlement} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  رقم إشعار التحويل / المرجع البنكي (ZainCash / QiCard Ref):
                </label>
                <input
                  type="text"
                  required
                  value={settleRef}
                  onChange={(e) => setSettleRef(e.target.value)}
                  placeholder="مثال: TXN-ZC-8899201"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSettleModalWithdrawal(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold hover:bg-slate-100"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs"
                >
                  تأكيد تسوية السحب وقيدها في الدفتر
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Full-Size Image Lightbox Modal */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="max-w-3xl w-full bg-white dark:bg-slate-900 rounded-2xl p-4 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">{previewImage.title}</h4>
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold"
              >
                إغلاق
              </button>
            </div>
            <div className="flex items-center justify-center bg-slate-100 dark:bg-slate-950 rounded-xl overflow-hidden max-h-[75vh]">
              <img src={previewImage.url} alt={previewImage.title} className="max-h-[75vh] w-auto object-contain" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
