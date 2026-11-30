'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePlatform } from '@/context/PlatformContext';
import {
  Search,
  Filter,
  Target,
  Clock,
  CheckCircle2,
  ChevronLeft,
  Users,
  Coins,
  Sparkles,
} from 'lucide-react';

export default function TasksExplorerPage() {
  const { state } = usePlatform();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'reward_high' | 'reward_low' | 'seats_left'>('reward_high');

  const activeTasks = state.tasks.filter((t) => t.status === 'active');

  const filteredTasks = activeTasks
    .filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesType = selectedType === 'all' || task.taskType === selectedType;

      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === 'reward_high') return b.rewardIQD - a.rewardIQD;
      if (sortBy === 'reward_low') return a.rewardIQD - b.rewardIQD;
      return b.availableSeats - a.availableSeats;
    });

  return (
    <div className="py-8 bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                استكشاف المهام الرقمية
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300 text-xs font-bold">
                {activeTasks.length} مهمة متاحة
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              اختر المهمة المناسبة، اتبع التعليمات بدقة، واحصل على مكافأتك مباشرة في محفظتك
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بالعنوان أو اسم الشركة..."
              className="w-full pl-3 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none"
            >
              <option value="all">جميع الأنواع</option>
              <option value="app_review">تقييم تطبيقات</option>
              <option value="social_share">مشاركة تواصل اجتماعي</option>
              <option value="survey">استبيانات واستطلاعات</option>
              <option value="content_creation">صناعة محتوى</option>
              <option value="signup">تسجيل في مواقع</option>
              <option value="custom">مهام مخصصة</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none"
            >
              <option value="reward_high">الأعلى مكافأة أولاً</option>
              <option value="reward_low">الأقل مكافأة أولاً</option>
              <option value="seats_left">المقاعد المتاحة</option>
            </select>
          </div>
        </div>

        {/* Tasks Grid */}
        {filteredTasks.length === 0 ? (
          <div className="p-16 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <Target className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300">لا توجد نتائج مطابقة لبحثك</h3>
            <p className="text-xs text-slate-400">جرب البحث بكلمات أخرى أو تغيير نوع المهمة.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTasks.map((task) => {
              const progressPercent = Math.min(
                100,
                Math.round((task.completedSeats / task.totalSeats) * 100)
              );

              return (
                <div
                  key={task.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-md hover:border-brand-300 transition-all flex flex-col justify-between"
                >
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
                        {task.taskType}
                      </span>
                      <span className="text-xs text-slate-400 truncate max-w-[140px]">
                        {task.companyName}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                      {task.title}
                    </h3>

                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {task.description}
                    </p>

                    {/* Seats Progress Bar */}
                    <div className="space-y-1 pt-2">
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span>المقاعد المتبقية: {task.availableSeats}</span>
                        <span>{progressPercent}% مكتمل</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-brand-500 rounded-full"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase">المكافأة المعتمدة</div>
                      <div className="text-base font-black text-brand-600 dark:text-brand-400">
                        {task.rewardIQD.toLocaleString()} د.ع
                      </div>
                    </div>

                    <Link
                      href={`/tasks/${task.id}`}
                      className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-sm flex items-center gap-1 group"
                    >
                      <span>عرض وتثبيت</span>
                      <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
