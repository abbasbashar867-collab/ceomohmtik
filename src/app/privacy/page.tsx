'use client';

import React from 'react';

export default function PrivacyPage() {
  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-4">
          سياسة الخصوصية وحماية البيانات — MOHIMTAK
        </h1>

        <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-bold text-slate-900 dark:text-white text-base">1. البيانات التي نجمعها</h2>
            <p>
              نقوم بجمع البيانات الضرورية لتقديم الخدمة: الاسم الكامل، رقم الهاتف العراقي، البريد الإلكتروني، بيانات المحفظة ورقم التحويل (زين كاش، كي كارد)، ومستندات التحقق للشركات ولقطات شاشة إثباتات المهام.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-bold text-slate-900 dark:text-white text-base">2. كيفية استخدام البيانات</h2>
            <p>
              تُستخدم البيانات لمعالجة المدفوعات والتحقق من صحة إنجاز المهام، وتوثيق السجلات في دفتر الحسابات المزدوج لمنع النزاعات والاحتيال المالي، والتواصل بخصوص حالة الحسابات والإشعارات.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-bold text-slate-900 dark:text-white text-base">3. سرية وأمان البيانات المالية</h2>
            <p>
              نطبق أعلى معايير التشفير وقواعد الأمان السحابية؛ ولا نقوم ببيع أو مشاركة بياناتك الشخصية أو المالية مع أي طرف ثالث لأغراض تسويقية خارجية دون موافقتك الصريحة.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-bold text-slate-900 dark:text-white text-base">4. حقوقك وإدارة الحساب</h2>
            <p>
              يحق لك في أي وقت مراجعة بياناتك، أو تعديل معلومات الاتصال، أو طلب إغلاق الحساب بالتواصل مع الدعم الفني بعد تسوية أي مستحقات أو التزامات مالية قائمة.
            </p>
          </section>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-400">
            للاستفسارات الأمنية أو القانونية: legal@mohimtak.iq
          </div>
        </div>
      </div>
    </div>
  );
}
