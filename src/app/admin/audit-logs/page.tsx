'use client';

import React from 'react';
import { usePlatform } from '@/context/PlatformContext';
import { History, ShieldAlert, Lock } from 'lucide-react';

export default function AdminAuditLogsPage() {
  const { state } = usePlatform();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">سجل التدقيق الأمني (Audit Log)</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          سجل غير قابل للحذف يوثق كل إجراء إداري، مالي، أو تعديل صلاحيات مع التاريخ والسبب
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-500" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              العمليات الإدارية الموثقة ({state.auditLogs.length})
            </h2>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">
            حماية تامة: غير قابل للتعديل أو المسح
          </span>
        </div>

        <div className="space-y-3">
          {state.auditLogs.map((log) => (
            <div
              key={log.id}
              className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 text-xs space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white text-sm">
                  {log.action}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {new Date(log.timestamp).toLocaleString()}
                </span>
              </div>
              <div className="text-slate-500">
                المنفذ: <strong>{log.adminName}</strong> ({log.adminEmail}) • المجموعة: {log.targetCollection} • المعرف: {log.targetId}
              </div>
              {log.reason && (
                <div className="text-[11px] text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-700">
                  <strong>السبب المسجل: </strong> {log.reason}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
