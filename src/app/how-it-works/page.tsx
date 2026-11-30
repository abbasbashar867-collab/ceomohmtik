'use client';

import React from 'react';
import Link from 'next/link';
import {
  Layers,
  Building2,
  Users,
  Wallet,
  ShieldCheck,
  CheckCircle,
  HelpCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export default function HowItWorksPage() {
  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 text-xs font-bold border border-brand-200 dark:border-brand-800">
            <Sparkles className="w-3.5 h-3.5" />
            دليل العمل الإرشادي
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            كيف تعمل منصة مهمتك بالتفصيل؟
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed">
            منظومة مالية وإدارية مترابطة تعتمد على مبدأ الدفع مقابل الإنجاز الحقيقي، مع حفظ مستحقات الشركات والمستخدمين عبر الضمان المالي المحجوز.
          </p>
        </div>

        {/* Section 1: For Companies */}
        <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">دورة عمل الشركات وأصحاب الأعمال</h2>
              <p className="text-xs text-slate-500">من التسجيل والشحن وحتى تدقيق الإنجاز واعتماده</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm">
            <div className="space-y-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40">
              <span className="font-black text-blue-600">المرحلة 1: التوثيق والشحن</span>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                تنشئ الشركة حساباً وتدخل بيانات السجل التجاري، وتقوم الإدارة بتدقيق الحساب. بعد التفعيل، تقوم الشركة بشحن محفظتها عبر زين كاش أو كي كارد.
              </p>
            </div>
            <div className="space-y-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40">
              <span className="font-black text-blue-600">المرحلة 2: إطلاق المهمة أو الحملة</span>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                تحدد الشركة عدد المشاركين والمكافأة لكل مشارك. يقوم النظام تلقائياً بحجز الميزانية من الرصيد المتاح إلى حساب الضمان (Escrow) لحماية حقوق المنفذين.
              </p>
            </div>
            <div className="space-y-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40">
              <span className="font-black text-blue-600">المرحلة 3: مراجعة الإثباتات</span>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                تفحص الشركة لقطات الشاشة أو الروابط المرفوعة من المشاركين؛ وبمجرد الضغط على "قبول"، تُحوّل المكافأة فورياً من الضمان إلى محفظة المستخدم.
              </p>
            </div>
          </div>
        </div>

        {/* Section 2: For Users */}
        <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">دورة عمل المستخدمين ومنفذي المهام</h2>
              <p className="text-xs text-slate-500">من التقديم على المهمة وحتى استلام الكاش في محفظتك</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm">
            <div className="space-y-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40">
              <span className="font-black text-emerald-600">المرحلة 1: تصفح وحجز المقعد</span>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                يختار المستخدم المهام المناسبة (تقييم تطبيق، مشاركة منشور، تعبئة استبيان)، ويقرأ الشروط بعناية لحجز مقعد متاح.
              </p>
            </div>
            <div className="space-y-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40">
              <span className="font-black text-emerald-600">المرحلة 2: التنفيذ ورفع الإثبات</span>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                ينفذ المطلوب بدقة ويلتقط لقطة شاشة توضح هويته أو حسابه ويرفعها في نموذج الإثبات مع كتابة الملاحظات اللازمة.
              </p>
            </div>
            <div className="space-y-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40">
              <span className="font-black text-emerald-600">المرحلة 3: سحب الأرباح نقدياً</span>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                بعد القبول تضاف الأرباح فوراً لمحفظته، وعند بلوغ الحد الأدنى (10,000 د.ع) يطلب السحب ليصل المبلغ مباشرة إلى رقم زين كاش أو كي كارد الخاص به.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Central Admin & Double-Entry Ledger */}
        <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">نظام الرقابة المركزية ودفتر الأستاذ (FinTech Ledger)</h2>
              <p className="text-xs text-slate-500">أمان العمليات وشفافية القيود المالية المزدوجة</p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            جميع الحركات المالية في المنصة محكومة بنظام قيد مزدوج (Double-Entry Bookkeeping). لا يتم تعديل أي رصيد بطريقة مباشرة من الواجهة؛ بل تتطلب كل حركة قيداً مديناً وقيداً دائناً متطابقين، مع تدقيق إداري لطلبات الشحن والسحب وسجل تدقيق (Audit Log) غير قابل للحذف أو التلاعب.
          </p>
        </div>

        <div className="text-center pt-4">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md"
          >
            <span>انضم إلى منصة مهمتك اليوم</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
