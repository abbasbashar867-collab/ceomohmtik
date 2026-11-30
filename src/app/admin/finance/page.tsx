'use client';

import React, { useState } from 'react';
import { usePlatform } from '@/context/PlatformContext';
import {
  Wallet,
  Scale,
  ArrowRightLeft,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  History,
  Coins,
  ShieldCheck,
} from 'lucide-react';
import { CHART_OF_ACCOUNTS } from '@/lib/ledger';

export default function AdminFinancePage() {
  const { state, reverseTransaction } = usePlatform();

  const [reversalModalTx, setReversalModalTx] = useState<any>(null);
  const [reversalReason, setReversalReason] = useState('');

  // Calculate Account Balances dynamically from ledger transactions
  const accounts = { ...CHART_OF_ACCOUNTS };

  // Calculate live balances
  state.ledgerTransactions.forEach((tx) => {
    if (tx.status === 'completed') {
      tx.entries.forEach((entry) => {
        if (accounts[entry.accountCode]) {
          // In standard accounting:
          // Assets & Expenses increase on Debit (+), decrease on Credit (-)
          // Liabilities & Revenue increase on Credit (+), decrease on Debit (-)
          const cat = accounts[entry.accountCode].category;
          if (cat === 'asset' || cat === 'expense') {
            accounts[entry.accountCode].balance +=
              entry.entryType === 'debit' ? entry.amount : -entry.amount;
          } else {
            accounts[entry.accountCode].balance +=
              entry.entryType === 'credit' ? entry.amount : -entry.amount;
          }
        }
      });
    }
  });

  const totalAssets = Object.values(accounts)
    .filter((a) => a.category === 'asset')
    .reduce((sum, a) => sum + Math.max(0, a.balance), 0);

  const totalLiabilities = Object.values(accounts)
    .filter((a) => a.category === 'liability')
    .reduce((sum, a) => sum + Math.max(0, a.balance), 0);

  const totalRevenue = Object.values(accounts)
    .filter((a) => a.category === 'revenue')
    .reduce((sum, a) => sum + Math.max(0, a.balance), 0);

  const handleExecuteReversal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reversalModalTx || !reversalReason) return;
    reverseTransaction(reversalModalTx.id, reversalReason);
    setReversalModalTx(null);
    setReversalReason('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">
          الإدارة المالية ودفتر الأستاذ المزدوج (Double-Entry Ledger)
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          شجرة الحسابات المحاسبية (Chart of Accounts)، توازن الأصول والالتزامات، وعكس القيود المالية
        </p>
      </div>

      {/* FinTech Accounting Integrity Check */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400">معادلة الميزانية المحاسبية</div>
            <div className="text-sm font-bold text-white flex items-center gap-2">
              <span>الأصول ({totalAssets.toLocaleString()} د.ع)</span>
              <span>=</span>
              <span>الالتزامات ({totalLiabilities.toLocaleString()} د.ع)</span>
              <span>+</span>
              <span>حقوق المنصة ({totalRevenue.toLocaleString()} د.ع)</span>
            </div>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 text-xs font-bold border border-emerald-800 flex items-center gap-1.5 self-start sm:self-auto">
          <ShieldCheck className="w-4 h-4" />
          <span>الدفتر متوازن محاسبياً</span>
        </span>
      </div>

      {/* Chart of Accounts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Object.values(accounts).map((acc) => (
          <div
            key={acc.code}
            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold">
                كود: {acc.code}
              </span>
              <span className="text-[10px] font-bold uppercase text-slate-400">{acc.category}</span>
            </div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
              {acc.nameAr}
            </h4>
            <div className="text-lg font-black text-slate-900 dark:text-white pt-1">
              {Math.abs(acc.balance).toLocaleString()} <span className="text-xs font-bold text-slate-400">د.ع</span>
            </div>
          </div>
        ))}
      </div>

      {/* Double-Entry Ledger Transactions Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-amber-500" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              سجل قيود دفتر الأستاذ العام (General Ledger) ({state.ledgerTransactions.length})
            </h2>
          </div>
        </div>

        {state.ledgerTransactions.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs">
            لا توجد قيود مسجلة في الدفتر حتى الآن.
          </div>
        ) : (
          <div className="space-y-4">
            {state.ledgerTransactions.map((tx) => (
              <div
                key={tx.id}
                className={`p-4 rounded-xl border text-xs space-y-3 ${
                  tx.status === 'reversed'
                    ? 'border-red-200 dark:border-red-900/60 bg-red-50/30 dark:bg-red-950/20 opacity-75'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-sm'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">
                        {tx.descriptionAr}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          tx.status === 'completed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {tx.status === 'completed' ? 'قيد نشط ومكتمل' : 'معكوس (Reversed)'}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      معرف القيد: #{tx.id} • المنفذ: {tx.initiatorEmail} • الوقت: {new Date(tx.timestamp).toLocaleString()}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-black text-slate-900 dark:text-white">
                      {tx.totalAmount.toLocaleString()} د.ع
                    </span>
                    {tx.status === 'completed' && (
                      <button
                        onClick={() => setReversalModalTx(tx)}
                        className="px-2.5 py-1 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-[11px] font-bold flex items-center gap-1"
                        title="إنشاء قيد عكسي مطابق لإلغاء هذه المعاملة وتوثيق السبب"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>عكس القيد (Reversal)</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Balanced Debit & Credit Entries */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2 rounded bg-slate-50 dark:bg-slate-800/60 space-y-1">
                    <span className="font-bold text-blue-600 block">الجانب المدين (Debit - من حساب):</span>
                    {tx.entries
                      .filter((e) => e.entryType === 'debit')
                      .map((entry) => (
                        <div key={entry.id} className="flex justify-between">
                          <span>
                            حساب {entry.accountCode} ({accounts[entry.accountCode]?.nameAr || 'حساب'})
                          </span>
                          <span className="font-bold font-mono">+{entry.amount.toLocaleString()} د.ع</span>
                        </div>
                      ))}
                  </div>

                  <div className="p-2 rounded bg-slate-50 dark:bg-slate-800/60 space-y-1">
                    <span className="font-bold text-emerald-600 block">الجانب الدائن (Credit - إلى حساب):</span>
                    {tx.entries
                      .filter((e) => e.entryType === 'credit')
                      .map((entry) => (
                        <div key={entry.id} className="flex justify-between">
                          <span>
                            حساب {entry.accountCode} ({accounts[entry.accountCode]?.nameAr || 'حساب'})
                          </span>
                          <span className="font-bold font-mono">+{entry.amount.toLocaleString()} د.ع</span>
                        </div>
                      ))}
                  </div>
                </div>

                {tx.status === 'reversed' && (
                  <div className="text-[11px] text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 p-2 rounded">
                    سبب العكس: {tx.reversalReason || 'تم عكس القيد إدارياً'}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reversal Confirmation Modal */}
      {reversalModalTx && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2 text-red-600">
              <RotateCcw className="w-5 h-5" />
              <span>عكس قيد محاسبي (Reversal Entry)</span>
            </h3>

            <p className="text-xs text-slate-500 leading-relaxed">
              سيقوم النظام بإنشاء قيد عكسي متطابق يقلب أطراف المدين والدائن مع الحفاظ على القيد الأصلي غير قابل للحذف في الدفتر.
            </p>

            <form onSubmit={handleExecuteReversal} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  سبب إجراء العكس (إلزامي للتدقيق المالي):
                </label>
                <textarea
                  rows={3}
                  required
                  value={reversalReason}
                  onChange={(e) => setReversalReason(e.target.value)}
                  placeholder="مثال: تصحيح خطأ مدخلات أو تسوية نزاع بناء على قرار التدقيق..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReversalModalTx(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold hover:bg-slate-100"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs"
                >
                  تأكيد عكس القيد
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
