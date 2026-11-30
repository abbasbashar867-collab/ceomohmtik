'use client';

import React from 'react';

export default function TermsPage() {
  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-4">
          شروط وأحكام الاستخدام — منصة مهمتك (MOHIMTAK)
        </h1>

        <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-bold text-slate-900 dark:text-white text-base">1. مقدمة وقبول الشروط</h2>
            <p>
              تحكم هذه الشروط والأحكام استخدامك لمنصة مهمتك الإلكترونية وجميع الخدمات والمحافظ المالية المرتبطة بها في جمهورية العراق. يعد تسجيلك أو استخدامك للمنصة إقراراً ملزماً بموافقتك الكاملة على هذه البنود.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-bold text-slate-900 dark:text-white text-base">2. حسابات المستخدمين والشركات</h2>
            <p>
              يلتزم المستخدم والشركة بتقديم معلومات صحيحة ودقيقة عند التسجيل. تخضع الحسابات لمراجعة وتفعيل الإدارة المركزية، ويحق للمنصة تعليق أو حظر أي حساب يُشتبه في تزوير بياناته أو ارتكاب مخالفات تجارية.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-bold text-slate-900 dark:text-white text-base">3. تنفيذ المهام والتحقق من الإثباتات</h2>
            <p>
              يلتزم منفذ المهمة بإنجاز المطلوب بحسب التعليمات الموضحة في تفاصيل المهمة وتقديم لقطة شاشة أو إثبات حقيقي غير منسوخ أو مضلل. تُحظر المشاركات المتكررة من نفس المستخدم لنفس المهمة إذا كانت مخصصة لمرة واحدة.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-bold text-slate-900 dark:text-white text-base">4. النظام المالي والمحافظ وعمليات السحب</h2>
            <p>
              تتم جميع المعاملات بالدينار العراقي (IQD). تُحجز مبالغ الحملات في حساب الضمان، وتُصرف المكافآت للمستخدم عند قبول الإثبات فقط. تخضع طلبات السحب والشحن للتدقيق الإداري والحد الأدنى المعلن في إعدادات المنصة.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-bold text-slate-900 dark:text-white text-base">5. مكافحة الاحتيال والنزاعات</h2>
            <p>
              يُحظر منعاً باتاً استخدام برامج الروبوت أو المحاكاة أو التلاعب بالدفاتر المالية. في حال نشوء أي نزاع بين الشركة والمنفذ حول إثبات ما، تفصل الإدارة المركزية في النزاع ويكون قرارها نهائياً وموثقاً في سجل التدقيق.
            </p>
          </section>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-400">
            آخر تحديث: تشرين الثاني 2026 — بغداد، العراق.
          </div>
        </div>
      </div>
    </div>
  );
}
