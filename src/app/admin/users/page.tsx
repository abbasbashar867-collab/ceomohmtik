'use client';

import React, { useState } from 'react';
import { usePlatform } from '@/context/PlatformContext';
import {
  Users,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lock,
  Wallet,
  Building2,
  Share2,
  UserCheck,
  Eye,
} from 'lucide-react';
import { UserRole, AccountStatus } from '@/types';

export default function AdminUsersPage() {
  const {
    state,
    approveAccount,
    rejectAccount,
    suspendAccount,
    banAccount,
    getUserWallet,
    adminAdjustWalletBalance,
    adminUpdateCard,
  } = usePlatform();

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | AccountStatus>('all');
  const [selectedAccount, setSelectedAccount] = useState<any>(null);
  const [adjustAmount, setAdjustAmount] = useState<number>(25000);
  const [adjustReason, setAdjustReason] = useState('إيداع إداري مباشر');
  const [cardTier, setCardTier] = useState<'none' | 'standard' | 'platinum' | 'gold'>('standard');
  const [cardStatus, setCardStatus] = useState<'none' | 'pending_payment' | 'pending_admin_approval' | 'active' | 'rejected' | 'expired' | 'suspended' | 'renewal_pending'>('active');
  const [cardExpiry, setCardExpiry] = useState(new Date(Date.now() + 365 * 86400000).toISOString().split('T')[0]);

  // Combine all accounts
  const allAccounts = [
    ...state.admins.map((a) => ({ ...a, role: 'admin' as const })),
    ...state.companies.map((c) => ({ ...c, role: 'company' as const })),
    ...state.marketers.map((m) => ({ ...m, role: 'marketer' as const })),
    ...state.users.map((u) => ({ ...u, role: 'user' as const })),
  ];

  const filteredAccounts = allAccounts.filter((acc) => {
    const matchesSearch =
      acc.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      acc.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      acc.phone.includes(searchQuery);

    const matchesRole = roleFilter === 'all' || acc.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || acc.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">إدارة الحسابات والمستخدمين</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          فحص بيانات المستخدمين، الشركات، والمسوقين وتعديل صلاحياتهم وحالات الحساب
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث بالاسم، البريد الإلكتروني، أو رقم الهاتف..."
            className="w-full pl-3 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
        </div>

        <div className="flex items-center gap-2 flex-wrap text-xs">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as any)}
            className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold"
          >
            <option value="all">جميع الأدوار</option>
            <option value="user">المستخدمين</option>
            <option value="company">الشركات</option>
            <option value="marketer">المسوقين</option>
            <option value="admin">الإدارة</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold"
          >
            <option value="all">جميع الحالات</option>
            <option value="approved">معتمد (Approved)</option>
            <option value="pending">بانتظار المراجعة (Pending)</option>
            <option value="suspended">موقوف مؤقتاً (Suspended)</option>
            <option value="banned">محظور (Banned)</option>
            <option value="rejected">مرفوض (Rejected)</option>
          </select>
        </div>
      </div>

      {/* Accounts Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500">
              <tr>
                <th className="p-3.5">الاسم الكامل / المنشأة</th>
                <th className="p-3.5">البريد الإلكتروني</th>
                <th className="p-3.5">الهاتف</th>
                <th className="p-3.5">الدور</th>
                <th className="p-3.5">الرصيد المتاح</th>
                <th className="p-3.5">الحالة</th>
                <th className="p-3.5">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredAccounts.map((acc) => {
                const wallet = getUserWallet(acc.id);

                return (
                  <tr key={acc.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white">
                      {acc.fullName}
                    </td>
                    <td className="p-3.5 text-slate-600 dark:text-slate-400 font-mono text-[11px]">
                      {acc.email}
                    </td>
                    <td className="p-3.5 text-slate-500 font-mono text-[11px]">{acc.phone}</td>
                    <td className="p-3.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          acc.role === 'admin'
                            ? 'bg-amber-100 text-amber-800'
                            : acc.role === 'company'
                            ? 'bg-blue-100 text-blue-800'
                            : acc.role === 'marketer'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {acc.role}
                      </span>
                    </td>
                    <td className="p-3.5 font-black text-brand-600 dark:text-brand-400">
                      {wallet.availableBalance.toLocaleString()} د.ع
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          acc.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : acc.status === 'pending'
                            ? 'bg-amber-100 text-amber-800'
                            : acc.status === 'suspended'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {acc.status}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <button
                        onClick={() => setSelectedAccount(acc)}
                        className="px-3 py-1 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold text-[11px] flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>معاينة وتحكم</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Account Details & Control Drawer / Modal */}
      {selectedAccount && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  تفاصيل وتحكم الحساب: {selectedAccount.fullName}
                </h3>
                <span className="text-xs text-slate-400">معرف الحساب: {selectedAccount.id}</span>
              </div>
              <button
                onClick={() => setSelectedAccount(null)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                إغلاق
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl">
              <div>
                <span className="text-slate-400 block">البريد:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{selectedAccount.email}</span>
              </div>
              <div>
                <span className="text-slate-400 block">الهاتف:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{selectedAccount.phone}</span>
              </div>
              <div>
                <span className="text-slate-400 block">نوع الحساب:</span>
                <span className="font-bold capitalize">{selectedAccount.role}</span>
              </div>
              <div>
                <span className="text-slate-400 block">الحالة الحالية:</span>
                <span className="font-bold capitalize text-brand-600">{selectedAccount.status}</span>
              </div>
              <div>
                <span className="text-slate-400 block">الرصيد المتاح:</span>
                <span className="font-black text-brand-600">
                  {getUserWallet(selectedAccount.id).availableBalance.toLocaleString()} د.ع
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">تاريخ التسجيل:</span>
                <span>{new Date(selectedAccount.createdAt).toLocaleString()}</span>
              </div>
            </div>

            {/* KYC Documents Viewer */}
            {selectedAccount.kycDocuments && (
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-500 block">الوثائق الشخصية المرفوعة:</span>
                <div className="grid grid-cols-2 gap-3">
                  {selectedAccount.kycDocuments.frontIdImage && (
                    <a
                      href={selectedAccount.kycDocuments.frontIdImage}
                      target="_blank"
                      rel="noreferrer"
                      className="block rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700"
                    >
                      <img
                        src={selectedAccount.kycDocuments.frontIdImage}
                        alt="الهوية الأمامية"
                        className="h-28 w-full object-cover"
                      />
                      <span className="block text-[10px] font-bold text-center py-1 bg-slate-100 dark:bg-slate-800">
                        الهوية الأمامية (اضغط للتكبير)
                      </span>
                    </a>
                  )}
                  {selectedAccount.kycDocuments.residenceCardImage && (
                    <a
                      href={selectedAccount.kycDocuments.residenceCardImage}
                      target="_blank"
                      rel="noreferrer"
                      className="block rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700"
                    >
                      <img
                        src={selectedAccount.kycDocuments.residenceCardImage}
                        alt="بطاقة السكن"
                        className="h-28 w-full object-cover"
                      />
                      <span className="block text-[10px] font-bold text-center py-1 bg-slate-100 dark:bg-slate-800">
                        بطاقة السكن (اضغط للتكبير)
                      </span>
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Admin Balance & Membership Card Control */}
            {selectedAccount.role !== 'admin' && (
              <div className="pt-3 space-y-3 border-t border-slate-100 dark:border-slate-800">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                    التحكم برصيد المحفظة (إضافة / خصم):
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="number"
                      step={1000}
                      min={1000}
                      value={adjustAmount}
                      onChange={(e) => setAdjustAmount(Number(e.target.value))}
                      className="w-28 px-2.5 py-1.5 rounded-lg border text-xs font-bold bg-white dark:bg-slate-900"
                    />
                    <input
                      type="text"
                      value={adjustReason}
                      onChange={(e) => setAdjustReason(e.target.value)}
                      placeholder="السبب..."
                      className="flex-1 px-2.5 py-1.5 rounded-lg border text-xs bg-white dark:bg-slate-900"
                    />
                    <button
                      type="button"
                      onClick={() => adminAdjustWalletBalance(selectedAccount.id, adjustAmount, 'credit', adjustReason)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-xs"
                    >
                      + إضافة
                    </button>
                    <button
                      type="button"
                      onClick={() => adminAdjustWalletBalance(selectedAccount.id, adjustAmount, 'debit', adjustReason)}
                      className="px-3 py-1.5 rounded-lg bg-red-600 text-white font-bold text-xs"
                    >
                      - خصم
                    </button>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                    بطاقة العضوية وتاريخ الانتهاء (عضوية: {selectedAccount.card?.membershipNumber || 'غير محدد'}):
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={cardTier}
                      onChange={(e) => setCardTier(e.target.value as any)}
                      className="px-2.5 py-1.5 rounded-lg border text-xs font-bold bg-white dark:bg-slate-900"
                    >
                      <option value="none">بدون بطاقة</option>
                      <option value="standard">عادية (25 ألف)</option>
                      <option value="platinum">بلاتينيوم (75 ألف | +15%)</option>
                      <option value="gold">ذهبية (100 ألف | +25%)</option>
                    </select>
                    <select
                      value={cardStatus}
                      onChange={(e) => setCardStatus(e.target.value as any)}
                      className="px-2.5 py-1.5 rounded-lg border text-xs font-bold bg-white dark:bg-slate-900"
                    >
                      <option value="active">فعالة</option>
                      <option value="pending">قيد الانتظار</option>
                      <option value="expired">منتهية</option>
                    </select>
                    <input
                      type="date"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg border text-xs bg-white dark:bg-slate-900"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        adminUpdateCard(selectedAccount.id, selectedAccount.role, cardTier, cardStatus, new Date(cardExpiry).toISOString());
                        setSelectedAccount(null);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold text-xs"
                    >
                      حفظ البطاقة
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Admin Action Buttons */}
            {selectedAccount.role !== 'admin' && (
              <div className="pt-2 space-y-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-400 block">إجراءات الإدارة المركزية:</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    onClick={() => {
                      approveAccount(selectedAccount.id, selectedAccount.role);
                      setSelectedAccount(null);
                    }}
                    className="p-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700"
                  >
                    تفعيل / اعتماد
                  </button>
                  <button
                    onClick={() => {
                      suspendAccount(selectedAccount.id, selectedAccount.role, 'إيقاف مؤقت للتدقيق الأمني');
                      setSelectedAccount(null);
                    }}
                    className="p-2 rounded-xl bg-amber-500 text-white font-bold text-xs hover:bg-amber-600"
                  >
                    تعليق مؤقت
                  </button>
                  <button
                    onClick={() => {
                      banAccount(selectedAccount.id, selectedAccount.role, 'مخالفة معايير وشروط الاستخدام');
                      setSelectedAccount(null);
                    }}
                    className="p-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-black"
                  >
                    حظر نهائي
                  </button>
                  <button
                    onClick={() => {
                      rejectAccount(selectedAccount.id, selectedAccount.role, 'رفض طلب الحساب لعدم مطابقة الشروط');
                      setSelectedAccount(null);
                    }}
                    className="p-2 rounded-xl bg-red-600 text-white font-bold text-xs hover:bg-red-700"
                  >
                    رفض الحساب
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
