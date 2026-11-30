'use client';

import React from 'react';
import { usePlatform } from '@/context/PlatformContext';
import { Bell, CheckCheck, X, CheckCircle2, AlertCircle, Coins, ArrowDownLeft } from 'lucide-react';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NotificationsModal({ isOpen, onClose }: NotificationsModalProps) {
  const { state, currentUser, currentRole, markNotificationRead, markAllNotificationsRead } = usePlatform();

  if (!isOpen) return null;

  const userNotifications = state.notifications.filter(
    (n) => !currentUser || n.recipientId === currentUser.id || n.recipientRole === currentRole
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-end animate-in fade-in duration-150">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col border-l dark:border-slate-800 animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-brand-600" />
            <h3 className="font-bold text-slate-900 dark:text-white">مركز الإشعارات والتنبيهات</h3>
            <span className="px-2 py-0.5 text-xs rounded-full bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300 font-bold">
              {userNotifications.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {userNotifications.some((n) => !n.isRead) && (
              <button
                onClick={markAllNotificationsRead}
                className="text-xs text-brand-600 hover:text-brand-700 font-bold flex items-center gap-1"
                title="تحديد الكل كمقروء"
              >
                <CheckCheck className="w-4 h-4" />
                <span>قراءة الكل</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {userNotifications.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm font-semibold">لا توجد إشعارات جديدة حالياً</p>
            </div>
          ) : (
            userNotifications.map((n) => (
              <div
                key={n.id}
                onClick={() => markNotificationRead(n.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                  n.isRead
                    ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-700/60 opacity-80'
                    : 'bg-brand-50/50 dark:bg-brand-950/30 border-brand-200 dark:border-brand-800/80 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {n.type === 'submission_approved' || n.type === 'account_approved' || n.type === 'deposit_approved' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : n.type === 'withdrawal_paid' ? (
                      <Coins className="w-5 h-5 text-amber-500" />
                    ) : n.type === 'submission_rejected' || n.type === 'account_rejected' ? (
                      <AlertCircle className="w-5 h-5 text-red-500" />
                    ) : (
                      <ArrowDownLeft className="w-5 h-5 text-primary-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">{n.title}</h4>
                      <span className="text-[10px] text-slate-400">
                        {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      {n.message}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
