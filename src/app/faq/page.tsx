'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'ما هي منصة مهمتك (MOHIMTAK)؟',
      a: 'مهمتك هي أول منصة إلكترونية عراقية متكاملة للربط بين الشركات وأصحاب الأعمال من جهة، وبين المستخدمين والمسوقين من جهة أخرى، لتنفيذ المهام الرقمية والحملات التسويقية بنظام محافظ مالية آمن بالدينار العراقي.',
    },
    {
      q: 'ما هي العملة المعتمدة في المنصة؟',
      a: 'العملة الأساسية المعتمدة لجميع الحسابات، والمكافآت، والميزانيات، والتحويلات هي الدينار العراقي (IQD)، مع دعم التحويلات الداخلية عبر بوابات زين كاش، كي كارد، آسيا حوالة، وفاست باي.',
    },
    {
      q: 'كم يبلغ الحد الأدنى لسحب الأرباح للمستخدمين؟',
      a: 'الحد الأدنى لطلب سحب الأرباح هو 10,000 دينار عراقي. يتم حجز المبلغ فورياً ومعالجة التحويل إلى محفظتك الإلكترونية خلال ساعات الدوام الرسمي بعد مراجعة وتدقيق الإدارة.',
    },
    {
      q: 'كيف تضمن الشركات عدم إهدار ميزانيتها على إثباتات وهمية؟',
      a: 'لا تُصرف أي مكافأة إلا بعد فحص الإثبات المرفوع (لقطة الشاشة، الرابط، أو المستند) والتأكد من مطابقة الشروط. في حال عدم الالتزام، يمكن رفض الإثبات مع كتابة سبب الرفض وإعادة المقعد المتاح للمستخدمين الآخرين.',
    },
    {
      q: 'كيف يعمل نظام التسويق والإحالة (Affiliate)؟',
      a: 'يحصل كل مسوق على رابط وكود إحالة خاص به. عندما يقوم مستخدم أو شركة بالتسجيل عن طريقه وإنجاز مهام مستوفية للشروط، تُحتسب عمولة تسويقية تُضاف إلى محفظة المسوق ويمكنه سحبها نقدياً.',
    },
    {
      q: 'لماذا تكون حالة الحساب الجديد "قيد الانتظار" (Pending)؟',
      a: 'حرصاً على أمان المنصة ومنع الحسابات الوهمية أو التحايل التجاري، تخضع جميع الحسابات الجديدة لتدقيق وموافقة الإدارة المركزية قبل تفعيل إمكانية السحب أو نشر الحملات الحساسة.',
    },
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-950 text-brand-600 flex items-center justify-center mx-auto">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">الأسئلة الشائعة</h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
            إليك الإجابات على أكثر الاستفسارات شيوعاً حول نظام المهام، والمحافظ، وإجراءات السحب والشحن في العراق.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-5 text-right flex items-center justify-between font-bold text-sm sm:text-base text-slate-800 dark:text-slate-200"
              >
                <span>{faq.q}</span>
                {openIndex === idx ? (
                  <ChevronUp className="w-4 h-4 text-brand-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === idx && (
                <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/60 pt-4 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-brand-50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-900 text-center space-y-3">
          <h3 className="font-bold text-sm text-brand-900 dark:text-brand-200">هل لديك سؤال آخر؟</h3>
          <p className="text-xs text-brand-700 dark:text-brand-400">
            فريق الدعم الفني متواجد لمساعدتك وحل أي استفسار أو مشكلة تقنية أو مالية.
          </p>
          <Link
            href="/support"
            className="inline-block px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs"
          >
            تواصل مع الدعم الفني
          </Link>
        </div>
      </div>
    </div>
  );
}
