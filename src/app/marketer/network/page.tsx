'use client';

import React from 'react';
import { usePlatform } from '@/context/PlatformContext';
import Sidebar from '@/components/Sidebar';
import { Users, CheckCircle2, Clock } from 'lucide-react';

export default function MarketerNetworkPage() {
  const { currentUser, state } = usePlatform();

  if (!currentUser || currentUser.role !== 'marketer') {
    return <div className="p-8 text-center text-slate-500">مخصص لشركاء التسويق</div>;
  }

  // Users referred by this marketer
  const referredUsers = state.users.filter(
    (u) => u.referralCodeUsed === (currentUser as any).referralCode
  );

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">شبكة المستخدمين المحالين</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            قائمة بالمستخدمين المسجلين عبر رابط إحالتك وحالة نشاطهم وإنجازاتهم
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500">
                <tr>
                  <th className="p-3.5">اسم المستخدم</th>
                  <th className="p-3.5">البريد الإلكتروني</th>
                  <th className="p-3.5">المهام المكتملة</th>
                  <th className="p-3.5">تاريخ التسجيل</th>
                  <th className="p-3.5">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {referredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-400">
                      لا يوجد مستخدمون مسجلون عبر كودك حتى الآن.
                    </td>
                  </tr>
                ) : (
                  referredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                      <td className="p-3.5 font-bold text-slate-900 dark:text-white">{u.fullName}</td>
                      <td className="p-3.5 text-slate-500">{u.email}</td>
                      <td className="p-3.5 font-bold text-brand-600">{u.completedTasksCount}</td>
                      <td className="p-3.5 text-slate-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td className="p-3.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          {u.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
