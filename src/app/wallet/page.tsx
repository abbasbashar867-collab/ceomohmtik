'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePlatform } from '@/context/PlatformContext';
import {
  Wallet as WalletIcon,
  ArrowDownLeft,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  Building2,
  FileText,
  DollarSign,
  PlusCircle,
  HelpCircle,
  ChevronLeft,
  MessageCircle,
} from 'lucide-react';
import { ADMIN_WHATSAPP_DISPLAY, buildAdminWhatsAppUrl } from '@/lib/cards';

export default function WalletPage() {
  const { currentUser, currentRole, getUserWallet, state, requestDeposit, requestWithdrawal, t } = usePlatform();

  const [activeTab, setActiveTab] = useState<'all' | 'deposits' | 'withdrawals'>('all');
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);

  // Deposit Form State
  const [depositAmount, setDepositAmount] = useState<number>(50000);
  const [depositMethod, setDepositMethod] = useState('زين كاش (ZainCash)');
  const [depositRef, setDepositRef] = useState('');
  const [depositProofUrl, setDepositProofUrl] = useState('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop');
  const [depositError, setDepositError] = useState('');
  const [depositSuccess, setDepositSuccess] = useState('');

  // Withdrawal Form State
  const [withdrawAmount, setWithdrawAmount] = useState<number>(20000);
  const [withdrawMethod, setWithdrawMethod] = useState('زين كاش (ZainCash)');
  const [recipientNumber, setRecipientNumber] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [withdrawError, setWithdrawError] = useState('');
  const [withdrawSuccess, setWithdrawSuccess] = useState('');

  if (!currentUser) {
    return (
      <div className="py-16 text-center space-y-4">
        <h2 className="text-base font-bold text-slate-800">يرجى تسجيل الدخول للوصول إلى المحفظة</h2>
        <Link href="/login" className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-bold inline-block">
          تسجيل الدخول
        </Link>
      </div>
    );
  }

  const wallet = getUserWallet(currentUser.id);
  const minWithdrawal = state.settings.minWithdrawalAmountIQD;
  const withdrawalFeePercent = state.settings.withdrawalFeePercent;

  const myDeposits = state.deposits.filter((d) => d.accountId === currentUser.id);
  const myWithdrawals = state.withdrawals.filter((w) => w.accountId === currentUser.id);
  const myTransactions = state.ledgerTransactions.filter(
    (tx) => tx.initiatorId === currentUser.id || tx.descriptionAr.includes(currentUser.fullName)
  );

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDepositError('');
    setDepositSuccess('');

    const res = requestDeposit(depositAmount, depositMethod, depositRef, depositProofUrl);
    if (res.success) {
      setDepositSuccess(res.message);
      const waMsg = `مرحباً إدارة منصة مهمتك،\nطلب شحن محفظة (إيداع)\nالاسم: ${currentUser.fullName}\nالبريد: ${currentUser.email}\nرقم العضوية: ${currentUser.card?.membershipNumber || 'غير محدد'}\nالمبلغ: ${depositAmount.toLocaleString()} د.ع\nالطريقة: ${depositMethod}\nالمرجع: ${depositRef}`;
      window.open(buildAdminWhatsAppUrl(waMsg), '_blank');
    } else {
      setDepositError(res.message);
    }
  };

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setWithdrawError('');
    setWithdrawSuccess('');

    const res = requestWithdrawal(withdrawAmount, withdrawMethod, recipientNumber, recipientName);
    if (res.success) {
      setWithdrawSuccess(res.message);
      const waMsg = `مرحباً إدارة منصة مهمتك،\nطلب سحب أرباح\nالاسم: ${currentUser.fullName}\nالبريد: ${currentUser.email}\nرقم العضوية: ${currentUser.card?.membershipNumber || 'غير محدد'}\nالمبلغ: ${withdrawAmount.toLocaleString()} د.ع\nالطريقة: ${withdrawMethod}\nرقم المستلم: ${recipientNumber}\nاسم المستلم: ${recipientName}`;
      window.open(buildAdminWhatsAppUrl(waMsg), '_blank');
    } else {
      setWithdrawError(res.message);
    }
  };

  return (
    <div className="py-8 bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              المحفظة والعمليات المالية
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              إدارة الإيداعات، سحب الأرباح، وسجل القيود المحاسبية بالدينار العراقي (IQD)
            </p>
          </div>

          <div className="flex items-center gap-2">
            {(currentRole === 'company' || currentRole === 'admin') && (
              <button
                onClick={() => setShowDepositModal(true)}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
              >
                <ArrowDownLeft className="w-4 h-4" />
                <span>شحن المحفظة (إيداع)</span>
              </button>
            )}
            <button
              onClick={() => setShowWithdrawModal(true)}
              className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
            >
              <ArrowUpRight className="w-4 h-4" />
              <span>طلب سحب أرباح</span>
            </button>
          </div>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="text-xs font-bold text-slate-400">الرصيد المتاح للسحب أو التمويل</div>
            <div className="text-2xl font-black text-brand-600 dark:text-brand-400">
              {wallet.availableBalance.toLocaleString()} <span className="text-xs">د.ع</span>
            </div>
            <div className="text-[11px] text-slate-400 font-medium">رصيد حقيقي معتمد</div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="text-xs font-bold text-slate-400">الأرباح المعلقة (تحت المراجعة)</div>
            <div className="text-2xl font-black text-amber-500">
              {wallet.pendingBalance.toLocaleString()} <span className="text-xs">د.ع</span>
            </div>
            <div className="text-[11px] text-slate-400 font-medium">تنتظر اعتماد الإثبات</div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="text-xs font-bold text-slate-400">إجمالي الإيداعات</div>
            <div className="text-2xl font-black text-blue-600 dark:text-blue-400">
              {wallet.totalDeposited.toLocaleString()} <span className="text-xs">د.ع</span>
            </div>
            <div className="text-[11px] text-slate-400 font-medium">مبالغ مشحونة بنجاح</div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="text-xs font-bold text-slate-400">إجمالي المسحوبات المصروفة</div>
            <div className="text-2xl font-black text-purple-600 dark:text-purple-400">
              {wallet.totalWithdrawn.toLocaleString()} <span className="text-xs">د.ع</span>
            </div>
            <div className="text-[11px] text-slate-400 font-medium">حوالات نقدية مستلمة</div>
          </div>
        </div>

        {/* Tab Selector & History */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  activeTab === 'all'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                دفتر المعاملات ({myTransactions.length})
              </button>
              {(currentRole === 'company' || currentRole === 'admin') && (
                <button
                  onClick={() => setActiveTab('deposits')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    activeTab === 'deposits'
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  طلبات الشحن ({myDeposits.length})
                </button>
              )}
              <button
                onClick={() => setActiveTab('withdrawals')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  activeTab === 'withdrawals'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                طلبات السحب ({myWithdrawals.length})
              </button>
            </div>
          </div>

          {/* Transactions List */}
          {activeTab === 'all' && (
            <div className="space-y-3">
              {myTransactions.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  لا توجد قيود مالية مسجلة بعد.
                </div>
              ) : (
                myTransactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 flex items-center justify-between gap-4 text-xs"
                  >
                    <div className="space-y-0.5">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {tx.descriptionAr}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        معرف القيد: #{tx.id} • {new Date(tx.timestamp).toLocaleString()}
                      </div>
                    </div>
                    <div className="text-left font-black text-sm text-slate-800 dark:text-slate-200">
                      {tx.totalAmount.toLocaleString()} د.ع
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Deposits List */}
          {activeTab === 'deposits' && (
            <div className="space-y-3">
              {myDeposits.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">لا توجد طلبات شحن.</div>
              ) : (
                myDeposits.map((dep) => (
                  <div
                    key={dep.id}
                    className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        شحن رصيد بقيمة {dep.amount.toLocaleString()} د.ع عبر {dep.paymentMethod}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        الرقم المرجعي: {dep.transferReferenceNumber || 'غير محدد'} • التاريخ: {new Date(dep.createdAt).toLocaleString()}
                      </div>
                      {dep.adminNotes && (
                        <div className="text-[11px] text-slate-500 mt-1">ملاحظة الإدارة: {dep.adminNotes}</div>
                      )}
                    </div>
                    <div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          dep.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : dep.status === 'rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {dep.status === 'approved' ? 'معتمد' : dep.status === 'rejected' ? 'مرفوض' : 'قيد المراجعة'}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Withdrawals List */}
          {activeTab === 'withdrawals' && (
            <div className="space-y-3">
              {myWithdrawals.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">لا توجد طلبات سحب.</div>
              ) : (
                myWithdrawals.map((wth) => (
                  <div
                    key={wth.id}
                    className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        سحب {wth.amount.toLocaleString()} د.ع (صافي: {wth.netPayoutAmount.toLocaleString()} د.ع) إلى {wth.recipientAccountNumber} ({wth.payoutMethod})
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        رقم الإشعار: {wth.payoutTransferReference || 'قيد الإجراء'} • التاريخ: {new Date(wth.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          wth.status === 'paid'
                            ? 'bg-emerald-100 text-emerald-800'
                            : wth.status === 'rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {wth.status === 'paid' ? 'تم التحويل' : wth.status === 'rejected' ? 'مرفوض ومسترد' : 'قيد المعالجة'}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Deposit Modal */}
        {showDepositModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <ArrowDownLeft className="w-5 h-5 text-blue-600" />
                <span>شحن المحفظة (إيداع رصيد)</span>
              </h3>

              {depositSuccess && (
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold">
                  {depositSuccess}
                </div>
              )}
              {depositError && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold">
                  {depositError}
                </div>
              )}

              <form onSubmit={handleDepositSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    المبلغ بالدينار العراقي (IQD)
                  </label>
                  <input
                    type="number"
                    step={1000}
                    min={5000}
                    required
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    طريقة الدفع في العراق
                  </label>
                  <select
                    value={depositMethod}
                    onChange={(e) => setDepositMethod(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-800"
                  >
                    <option value="زين كاش (ZainCash)">زين كاش (ZainCash) — يُرسل رقم التحويل عبر واتساب الإدارة</option>
                    <option value="مصرف الرافدين / كي كارد (Qi Card)">مصرف الرافدين / كي كارد (Qi Card)</option>
                    <option value="آسيا حوالة (AsiaHawala)">آسيا حوالة (AsiaHawala)</option>
                    <option value="فاست باي (FastPay)">فاست باي (FastPay)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    الرقم المرجعي للإشعار / رقم هاتف المحول
                  </label>
                  <input
                    type="text"
                    required
                    value={depositRef}
                    onChange={(e) => setDepositRef(e.target.value)}
                    placeholder="مثال: ZC-998811 أو 0780xxxxxxx"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    رابط صورة وصل التحويل
                  </label>
                  <input
                    type="url"
                    value={depositProofUrl}
                    onChange={(e) => setDepositProofUrl(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-800"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowDepositModal(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-100"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>إرسال وتحويل لواتساب الإدارة ({ADMIN_WHATSAPP_DISPLAY})</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Withdrawal Modal */}
        {showWithdrawModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <ArrowUpRight className="w-5 h-5 text-brand-600" />
                <span>طلب سحب أرباح</span>
              </h3>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">الرصيد المتاح:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{wallet.availableBalance.toLocaleString()} د.ع</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">الحد الأدنى للسحب:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{minWithdrawal.toLocaleString()} د.ع</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">رسوم السحب الإدارية ({withdrawalFeePercent}%):</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {Math.round(withdrawAmount * (withdrawalFeePercent / 100)).toLocaleString()} د.ع
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-200 dark:border-slate-700 pt-1">
                  <span className="text-slate-700 dark:text-slate-300 font-bold">الصافي المحول لحسابك:</span>
                  <span className="font-black text-brand-600 dark:text-brand-400">
                    {(withdrawAmount - Math.round(withdrawAmount * (withdrawalFeePercent / 100))).toLocaleString()} د.ع
                  </span>
                </div>
              </div>

              {withdrawSuccess && (
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold">
                  {withdrawSuccess}
                </div>
              )}
              {withdrawError && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold">
                  {withdrawError}
                </div>
              )}

              <form onSubmit={handleWithdrawSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    المبلغ المراد سحبه بالدينار العراقي
                  </label>
                  <input
                    type="number"
                    step={1000}
                    min={minWithdrawal}
                    max={wallet.availableBalance}
                    required
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white dark:bg-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    طريقة الاستلام في العراق
                  </label>
                  <select
                    value={withdrawMethod}
                    onChange={(e) => setWithdrawMethod(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white dark:bg-slate-800"
                  >
                    <option value="زين كاش (ZainCash)">زين كاش (ZainCash)</option>
                    <option value="مصرف الرافدين / كي كارد (Qi Card)">مصرف الرافدين / كي كارد (Qi Card)</option>
                    <option value="آسيا حوالة (AsiaHawala)">آسيا حوالة (AsiaHawala)</option>
                    <option value="حوالة مصرفية">حوالة مصرفية مباشرة</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    رقم المحفظة أو الحساب المستلم
                  </label>
                  <input
                    type="text"
                    required
                    value={recipientNumber}
                    onChange={(e) => setRecipientNumber(e.target.value)}
                    placeholder="مثال: 07801234567"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white dark:bg-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    اسم صاحب الحساب المستلم الثلاثي
                  </label>
                  <input
                    type="text"
                    required
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="أحمد كريم كاظم"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white dark:bg-slate-800"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowWithdrawModal(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-100"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>تأكيد وتحويل لواتساب الإدارة ({ADMIN_WHATSAPP_DISPLAY})</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
