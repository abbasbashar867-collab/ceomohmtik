'use client';

import React from 'react';
import Link from 'next/link';
import { usePlatform } from '@/context/PlatformContext';
import {
  Layers,
  ArrowRight,
  CheckCircle,
  Building2,
  Users,
  Wallet,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  CreditCard,
  Target,
  FileCheck,
  ChevronRight,
  HelpCircle,
} from 'lucide-react';

export default function HomePage() {
  const { t, state, currentUser, switchAccountForDemo } = usePlatform();

  const totalTasks = state.tasks.filter((t) => t.status === 'active').length;
  const totalCampaigns = state.campaigns.filter((c) => c.status === 'active').length;

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-gradient-to-b from-white via-slate-50 to-slate-100 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-right">
              {/* Iraqi Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800 text-brand-800 dark:text-brand-300 text-xs font-bold">
                <span className="flex h-2 w-2 rounded-full bg-brand-500 animate-ping" />
                <span>المنصة الرقمية الأولى المعتمدة في العراق 🇮🇶</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 dark:text-white leading-[1.2] tracking-tight">
                أعمالك وحملاتك <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-primary-600">
                  بنتائج حقيقية وموثوقة
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                منصة <strong>مهمتك (MOHIMTAK)</strong> تجمع بين الشركات العراقية الباحثة عن الترويج والتفاعل الحقيقي، وبين آلاف المستخدمين والمسوقين القادرين على الإنجاز الفوري مع ضمان مالي كامل عبر المحافظ الإلكترونية.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/register"
                  className="px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-brand-600/25 transition-all flex items-center gap-2 group"
                >
                  <span>ابدأ الآن مجاناً</span>
                  <ChevronRight className="w-4 h-4 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/tasks"
                  className="px-6 py-3.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-sm sm:text-base border border-slate-200 dark:border-slate-700 transition-all flex items-center gap-2"
                >
                  <span>استكشف المهام النشطة</span>
                  <Target className="w-4 h-4 text-brand-600" />
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 grid grid-cols-3 gap-4 border-t border-slate-200/80 dark:border-slate-800">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">100%</div>
                  <div className="text-xs text-slate-500 font-semibold">ضمان مالي للمكافآت</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">د.ع IQD</div>
                  <div className="text-xs text-slate-500 font-semibold">دعم الدينار العراقي</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">تدقيق مزدوج</div>
                  <div className="text-xs text-slate-500 font-semibold">مراجعة دقيقة للإثباتات</div>
                </div>
              </div>
            </div>

            {/* Visual Hero Mockup */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto rounded-2xl bg-white dark:bg-slate-800 p-6 shadow-2xl border border-slate-200/80 dark:border-slate-700 space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700/60">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-brand-500 text-white flex items-center justify-center font-bold text-xs">
                      M
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">محفظة مهمتك الرقمية</div>
                      <div className="text-[10px] text-slate-400">سجل المدفوعات والضمانات المالية</div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold">
                    نشط وآمن
                  </span>
                </div>

                {/* Balance Preview */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 text-white space-y-3">
                  <div className="text-xs text-slate-400 font-medium">الرصيد المتاح للتحويل الفوري</div>
                  <div className="text-3xl font-black tracking-tight text-white flex items-baseline gap-2">
                    <span>1,850,000</span>
                    <span className="text-xs font-bold text-brand-400">دينار عراقي</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-700/60 text-[11px]">
                    <div>
                      <span className="text-slate-400">أرباح معلقة: </span>
                      <span className="font-bold text-amber-300">145,000 د.ع</span>
                    </div>
                    <div>
                      <span className="text-slate-400">المسحوبات: </span>
                      <span className="font-bold text-emerald-400">5,400,000 د.ع</span>
                    </div>
                  </div>
                </div>

                {/* Recent Task Card */}
                <div className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950 px-2 py-0.5 rounded">
                      مهمة منجزة بنجاح
                    </span>
                    <span className="text-[10px] text-slate-400">منذ 15 دقيقة</span>
                  </div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    تقييم تطبيق الرافدين باي الرقمي في جوجل بلاي
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200/50 dark:border-slate-800">
                    <span className="text-slate-500 font-semibold">المكافأة المكتسبة:</span>
                    <span className="font-black text-brand-600">+1,500 د.ع</span>
                  </div>
                </div>

                {/* Iraqi Gateways Logos */}
                <div className="pt-2 text-center space-y-2">
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    وسائل الدفع والسحب المعتمدة في العراق
                  </div>
                  <div className="flex items-center justify-center gap-2 flex-wrap text-xs font-bold text-slate-600 dark:text-slate-300">
                    <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700">زين كاش</span>
                    <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700">كي كارد</span>
                    <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700">آسيا حوالة</span>
                    <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700">فاست باي</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
            <h2 className="text-xs font-bold text-brand-600 uppercase tracking-wider">دورة العمل في مهمتك</h2>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              كيف تعمل المنصة للجميع؟
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              خطوات واضحة، نظام تدقيق صارم، وتحويلات مالية مؤتمتة وموثقة في دفتر حسابات محاسبي.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StepCard
              number="01"
              title="الشركات تطلق الحملات"
              description="تحدد الشركة المهمة المطلوبة، الميزانية بالدينار العراقي، ومكافأة كل مشارك مع حجز المبلغ كضمان مالي."
            />
            <StepCard
              number="02"
              title="المستخدمون ينفذون"
              description="يطلع المستخدمون على التعليمات والشروط، ويشتركون في المقاعد المتاحة ثم ينفذون المطلوب ويرفعون الإثبات."
            />
            <StepCard
              number="03"
              title="المراجعة والتدقيق"
              description="تتم مراجعة الإثباتات بدقة لمنع التكرار والحسابات الوهمية واعتماد المشاركات المستوفية فقط."
            />
            <StepCard
              number="04"
              title="صرف الأرباح والمحفظة"
              description="تُضاف المكافأة فورياً إلى محفظة المستخدم مع إمكانية سحبها نقدياً عبر زين كاش، كي كارد، أو آسيا حوالة."
            />
          </div>
        </div>
      </section>

      {/* Role Benefits Section */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* For Companies */}
            <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">لأصحاب الشركات والأعمال</h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  احصل على نتائج حقيقية وموثقة لتطبيقك، متجرك، أو علامتك التجارية دون إهدار ميزانيتك على الإعلانات الوهمية.
                </p>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>دفع مقابل النتائج المكتملة والمقبولة فقط</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>فحص لقطات الشاشة وروابط الإثبات قبل الصرف</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>تقارير لحظية وإحصائيات ROI تفصيلية</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>شحن ميسر عبر بوابات الدفع والمصارف العراقية</span>
                </li>
              </ul>
              <Link
                href="/register?role=company"
                className="inline-block px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs"
              >
                سجل حساب شركة
              </Link>
            </div>

            {/* For Users */}
            <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">للمستخدمين ومنفذي المهام</h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  استثمر وقتك وحقق دخلاً حقيقياً بالدينار العراقي عبر هاتفك من خلال تنفيذ مهام رقمية سهلة وموثوقة.
                </p>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>مهام يومية متجددة في مختلف المجالات</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>إيداع المكافآت مباشرة في محفظتك المتاحة</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>سحب أرباحك بسهولة على زين كاش أو كي كارد</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>أرباح إضافية عبر كود الإحالة ودعوة الأصدقاء</span>
                </li>
              </ul>
              <Link
                href="/register?role=user"
                className="inline-block px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
              >
                سجل كمنفذ مهام
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="py-16 bg-gradient-to-r from-brand-700 via-brand-600 to-primary-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-4xl font-black">جاهز للبدء في أكبر منصة مهام رقمية في العراق؟</h2>
          <p className="text-sm sm:text-base text-brand-100 max-w-2xl mx-auto leading-relaxed">
            انضم الآن إلى شبكة مهمتك، سواء كنت شركة ترغب بنشر حملتك أو مستخدماً يبحث عن تحقيق أرباح موثوقة.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap pt-2">
            <Link
              href="/register"
              className="px-6 py-3.5 rounded-xl bg-white text-slate-900 font-extrabold text-sm hover:bg-slate-100 shadow-xl transition-all"
            >
              إنشاء حساب جديد الآن
            </Link>
            <Link
              href="/how-it-works"
              className="px-6 py-3.5 rounded-xl bg-brand-800/60 hover:bg-brand-800 text-white font-bold text-sm border border-brand-400/40 transition-all"
            >
              دليل الاستخدام الكامل
            </Link>
          </div>
        </div>
      </section>

      {/* Global Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-black text-lg">
              <Layers className="w-5 h-5 text-brand-500" />
              <span>MOHIMTAK | مهمتك</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              المنصة العراقية الأولى لربط الأعمال والمهام والحملات والمحافظ المالية. نظام متكامل وشفاف يضمن حقوق جميع الأطراف.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">روابط سريعة</h4>
            <ul className="space-y-1 text-xs">
              <li><Link href="/tasks" className="hover:text-white">المهام المتاحة</Link></li>
              <li><Link href="/campaigns" className="hover:text-white">الحملات النشطة</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white">كيف تعمل المنصة</Link></li>
              <li><Link href="/faq" className="hover:text-white">الأسئلة الشائعة</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">السياسات والضمان</h4>
            <ul className="space-y-1 text-xs">
              <li><Link href="/terms" className="hover:text-white">شروط الاستخدام</Link></li>
              <li><Link href="/privacy" className="hover:text-white">سياسة الخصوصية</Link></li>
              <li><Link href="/support" className="hover:text-white">الدعم والشكاوى</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">المقر والاتصال</h4>
            <div className="text-xs space-y-1 text-slate-400">
              <p>📍 العراق، بغداد</p>
              <p>📧 support@mohimtak.iq</p>
              <p>📞 +964 770 000 0001</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} MOHIMTAK (مهمتك). جميع الحقوق محفوظة لجمهورية العراق.
        </div>
      </footer>
    </div>
  );
}

function StepCard({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60 relative space-y-3">
      <div className="text-2xl font-black text-brand-600/40 dark:text-brand-400/30">{number}</div>
      <h4 className="text-base font-bold text-slate-900 dark:text-white">{title}</h4>
      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}
