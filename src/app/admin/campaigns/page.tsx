'use client';

import React from 'react';
import { usePlatform } from '@/context/PlatformContext';
import { Megaphone, CheckSquare, CheckCircle2, XCircle, Clock, Trash2 } from 'lucide-react';

export default function AdminCampaignsPage() {
  const { state, approveCampaign, rejectCampaign, approveTask, rejectTask } = usePlatform();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">إدارة الحملات والمهام المركزية</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          التحكم بالحملات والمهام المنشورة وإيقافها أو الموافقة عليها
        </p>
      </div>

      {/* Campaigns Section */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Megaphone className="w-4 h-4 text-blue-600" />
          <span>الحملات المسجلة ({state.campaigns.length})</span>
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500">
              <tr>
                <th className="p-3">اسم الحملة</th>
                <th className="p-3">الشركة</th>
                <th className="p-3">الميزانية</th>
                <th className="p-3">المشاركون</th>
                <th className="p-3">الحالة</th>
                <th className="p-3">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {state.campaigns.map((camp) => (
                <tr key={camp.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">{camp.title}</td>
                  <td className="p-3 text-slate-500">{camp.companyName}</td>
                  <td className="p-3 font-bold">{camp.totalBudgetIQD.toLocaleString()} د.ع</td>
                  <td className="p-3">
                    {camp.completedParticipantsCount} من {camp.targetParticipantsCount}
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {camp.status}
                    </span>
                  </td>
                  <td className="p-3 flex items-center gap-2">
                    <button
                      onClick={() => approveCampaign(camp.id)}
                      className="px-2.5 py-1 rounded bg-emerald-600 text-white font-bold text-[10px]"
                    >
                      تفعيل
                    </button>
                    <button
                      onClick={() => rejectCampaign(camp.id, 'مخالفة معايير النشر')}
                      className="px-2.5 py-1 rounded bg-red-600 text-white font-bold text-[10px]"
                    >
                      إيقاف
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tasks Section */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <CheckSquare className="w-4 h-4 text-brand-600" />
          <span>المهام الفردية ({state.tasks.length})</span>
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500">
              <tr>
                <th className="p-3">عنوان المهمة</th>
                <th className="p-3">الشركة</th>
                <th className="p-3">المكافأة</th>
                <th className="p-3">المقاعد المتاحة</th>
                <th className="p-3">الحالة</th>
                <th className="p-3">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {state.tasks.map((task) => (
                <tr key={task.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">{task.title}</td>
                  <td className="p-3 text-slate-500">{task.companyName}</td>
                  <td className="p-3 font-bold text-brand-600">{task.rewardIQD.toLocaleString()} د.ع</td>
                  <td className="p-3">
                    {task.availableSeats} من {task.totalSeats}
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {task.status}
                    </span>
                  </td>
                  <td className="p-3 flex items-center gap-2">
                    <button
                      onClick={() => approveTask(task.id)}
                      className="px-2.5 py-1 rounded bg-emerald-600 text-white font-bold text-[10px]"
                    >
                      تفعيل
                    </button>
                    <button
                      onClick={() => rejectTask(task.id, 'مخالفة الشروط')}
                      className="px-2.5 py-1 rounded bg-red-600 text-white font-bold text-[10px]"
                    >
                      تعطيل
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
