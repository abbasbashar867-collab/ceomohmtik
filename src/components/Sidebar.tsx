'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { usePlatform } from '@/context/PlatformContext';
import {
  LayoutDashboard,
  CheckSquare,
  FileCheck,
  Wallet,
  Share2,
  HelpCircle,
  Megaphone,
  PlusCircle,
  FileSearch,
  Users,
  ShieldCheck,
  Scale,
  Settings,
  History,
  FileText,
  Building2,
  DollarSign,
  AlertOctagon,
  CreditCard,
} from 'lucide-react';

export default function Sidebar() {
  const { currentRole, currentUser } = usePlatform();
  const pathname = usePathname();

  if (!currentUser) return null;

  const roleLinks =
    currentRole === 'user'
      ? [
          { href: '/dashboard/customer', icon: LayoutDashboard, label: 'الرئيسية' },
          { href: '/dashboard/tasks', icon: CheckSquare, label: 'المهام' },
          { href: '/dashboard/submissions', icon: FileCheck, label: 'إثباتاتي' },
          { href: '/wallet', icon: Wallet, label: 'المحفظة' },
          { href: '/cards', icon: CreditCard, label: 'البطاقة' },
          { href: '/support', icon: HelpCircle, label: 'الدعم' },
        ]
      : currentRole === 'company'
      ? [
          { href: '/dashboard/company', icon: LayoutDashboard, label: 'الرئيسية' },
          { href: '/company/tasks/new', icon: CheckSquare, label: 'إنشاء مهمة' },
          { href: '/company/submissions', icon: FileSearch, label: 'الإثباتات' },
          { href: '/wallet', icon: Wallet, label: 'المحفظة' },
          { href: '/cards', icon: CreditCard, label: 'البطاقة' },
          { href: '/company/verification', icon: Building2, label: 'التوثيق' },
        ]
      : currentRole === 'marketer'
      ? [
          { href: '/dashboard/marketer', icon: LayoutDashboard, label: 'الإحصائيات' },
          { href: '/marketer/links', icon: Share2, label: 'الروابط' },
          { href: '/marketer/network', icon: Users, label: 'الشبكة' },
          { href: '/wallet', icon: DollarSign, label: 'العمولات' },
        ]
      : [
          { href: '/admin', icon: LayoutDashboard, label: 'القيادة' },
          { href: '/admin/approvals', icon: FileSearch, label: 'الموافقات' },
          { href: '/admin/users', icon: Users, label: 'الحسابات' },
          { href: '/admin/finance', icon: Wallet, label: 'المالية' },
          { href: '/admin/campaigns', icon: Megaphone, label: 'المهام' },
          { href: '/admin/disputes', icon: Scale, label: 'النزاعات' },
          { href: '/admin/audit-logs', icon: History, label: 'التدقيق' },
          { href: '/admin/settings', icon: Settings, label: 'الإعدادات' },
        ];

  return (
    <>
      {/* Mobile Auto-Fitting Grid Navigation (No horizontal scroll) */}
      <div className="md:hidden w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-2 grid grid-cols-4 gap-1.5">
        {roleLinks.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl text-[10px] font-bold text-center ${
                active
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="truncate w-full">{item.label}</span>
            </Link>
          );
        })}
      </div>

      <aside className="hidden md:flex w-64 flex-shrink-0 bg-white dark:bg-slate-900 border-l rtl:border-l-0 rtl:border-r ltr:border-r border-slate-200 dark:border-slate-800 min-h-[calc(100vh-4rem)] p-4 flex-col justify-between">
      <div className="space-y-6">
        {/* User Card */}
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center text-sm shadow">
            {currentUser.fullName.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
              {currentUser.fullName}
            </h4>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  currentUser.status === 'approved'
                    ? 'bg-emerald-500'
                    : currentUser.status === 'pending'
                    ? 'bg-amber-500 animate-pulse'
                    : 'bg-red-500'
                }`}
              />
              <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 capitalize">
                {currentUser.status === 'approved'
                  ? 'حساب معتمد'
                  : currentUser.status === 'pending'
                  ? 'بانتظار الموافقة'
                  : 'موقوف'}
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Navigation according to Role */}
        <nav className="space-y-1">
          {/* USER (Task Performer) */}
          {currentRole === 'user' && (
            <>
              <div className="px-3 pb-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                منطقة منفذ المهام
              </div>
              <SidebarLink href="/dashboard" icon={LayoutDashboard} label="لوحة التحكم الرئيسية" active={pathname === '/dashboard'} />
              <SidebarLink href="/dashboard/tasks" icon={CheckSquare} label="المهام المتاحة" active={pathname.startsWith('/dashboard/tasks')} />
              <SidebarLink href="/dashboard/submissions" icon={FileCheck} label="إثباتاتي ومتابعة الإنجاز" active={pathname.startsWith('/dashboard/submissions')} />
              <SidebarLink href="/wallet" icon={Wallet} label="المحفظة وسحب الأرباح" active={pathname.startsWith('/wallet')} />
              <SidebarLink href="/cards" icon={CreditCard} label="بطاقة العضوية والترقية" active={pathname.startsWith('/cards')} />
              <SidebarLink href="/support" icon={HelpCircle} label="تذاكر الدعم والشكاوى" active={pathname.startsWith('/support')} />
            </>
          )}

          {/* COMPANY (Business Owner) */}
          {currentRole === 'company' && (
            <>
              <div className="px-3 pb-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                لوحة أعمال الشركة
              </div>
              <SidebarLink href="/dashboard/company" icon={LayoutDashboard} label="لوحة التحكم" active={pathname === '/dashboard/company' || pathname === '/company'} />
              <SidebarLink href="/company/tasks/new" icon={CheckSquare} label="إنشاء مهمة جديدة" active={pathname === '/company/tasks/new'} />
              <SidebarLink href="/company/submissions" icon={FileSearch} label="مراجعة واعتماد الإثباتات" active={pathname.startsWith('/company/submissions')} />
              <SidebarLink href="/wallet" icon={Wallet} label="محفظة الشركة وشحن الرصيد" active={pathname.startsWith('/wallet')} />
              <SidebarLink href="/cards" icon={CreditCard} label="بطاقة عضوية الشركة" active={pathname.startsWith('/cards')} />
              <SidebarLink href="/company/verification" icon={Building2} label="ملف الشركة والمستندات" active={pathname.startsWith('/company/verification')} />
            </>
          )}

          {/* MARKETER (Affiliate Partner) */}
          {currentRole === 'marketer' && (
            <>
              <div className="px-3 pb-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                بوابة المسوق والشريك
              </div>
              <SidebarLink href="/marketer" icon={LayoutDashboard} label="إحصائيات التسويق" active={pathname === '/marketer'} />
              <SidebarLink href="/marketer/links" icon={Share2} label="روابط وكوبونات الإحالة" active={pathname.startsWith('/marketer/links')} />
              <SidebarLink href="/marketer/network" icon={Users} label="شبكة المستخدمين المسجلين" active={pathname.startsWith('/marketer/network')} />
              <SidebarLink href="/wallet" icon={DollarSign} label="محفظة العمولات والسحب" active={pathname.startsWith('/wallet')} />
            </>
          )}

          {/* CENTRAL ADMIN (Root Authority) */}
          {currentRole === 'admin' && (
            <>
              <div className="px-3 pb-1 text-[11px] font-bold text-amber-500 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                الإدارة المركزية
              </div>
              <SidebarLink href="/admin" icon={LayoutDashboard} label="لوحة القيادة والمؤشرات" active={pathname === '/admin'} />
              <SidebarLink href="/admin/approvals" icon={FileSearch} label="مركز الموافقات الموحد" active={pathname.startsWith('/admin/approvals')} />
              <SidebarLink href="/admin/users" icon={Users} label="إدارة الحسابات والمستخدمين" active={pathname.startsWith('/admin/users')} />
              <SidebarLink href="/admin/finance" icon={Wallet} label="المالية ودفتر الأستاذ (Ledger)" active={pathname.startsWith('/admin/finance')} />
              <SidebarLink href="/admin/campaigns" icon={Megaphone} label="إدارة الحملات والمهام" active={pathname.startsWith('/admin/campaigns')} />
              <SidebarLink href="/admin/disputes" icon={Scale} label="مركز النزاعات والشكاوى" active={pathname.startsWith('/admin/disputes')} />
              <SidebarLink href="/admin/audit-logs" icon={History} label="سجل التدقيق الأمني (Audit)" active={pathname.startsWith('/admin/audit-logs')} />
              <SidebarLink href="/admin/settings" icon={Settings} label="إعدادات المنصة والرسوم" active={pathname.startsWith('/admin/settings')} />
            </>
          )}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-400 text-center">
        MOHIMTAK Enterprise Engine v1.0
      </div>
    </aside>
    </>
  );
}

function SidebarLink({
  href,
  icon: Icon,
  label,
  active,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
        active
          ? 'bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-brand-800/80 shadow-sm'
          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
      }`}
    >
      <Icon className={`w-4 h-4 ${active ? 'text-brand-600 dark:text-brand-400' : 'text-slate-400'}`} />
      <span>{label}</span>
    </Link>
  );
}
