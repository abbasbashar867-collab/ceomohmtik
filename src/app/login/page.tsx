'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { usePlatform } from '@/context/PlatformContext';
import {
  Layers,
  Lock,
  Mail,
  ArrowRight,
  ShieldAlert,
  Building2,
  UserCheck,
  Share2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { loginAs, state } = usePlatform();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (targetEmail?: string) => {
    const emailToUse = targetEmail || email;
    setError('');

    if (!emailToUse) {
      setError('يرجى إدخال البريد الإلكتروني.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const success = loginAs(emailToUse);
      setLoading(false);

      if (success) {
        const clean = emailToUse.trim().toLowerCase();
        if (clean === 'abbasbashar867@gmail.com') {
          router.push('/admin');
        } else {
          // Check role in state
          const user = state.users.find((u) => u.email.toLowerCase() === clean);
          if (user) {
            router.push('/dashboard/customer');
            return;
          }
          const company = state.companies.find((c) => c.email.toLowerCase() === clean);
          if (company) {
            router.push('/dashboard/company');
            return;
          }
          const marketer = state.marketers.find((m) => m.email.toLowerCase() === clean);
          if (marketer) {
            router.push('/dashboard/marketer');
            return;
          }
          router.push('/dashboard/customer');
        }
      } else {
        setError('البريد الإلكتروني غير مسجل أو البيانات غير مطابقة.');
      }
    }, 400);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-950 py-12">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-brand-700 to-primary-600 flex items-center justify-center text-white mx-auto shadow-md">
            <Layers className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">تسجيل الدخول إلى مهمتك</h2>
          <p className="text-xs text-slate-500">أدخل بيانات اعتماد حسابك للوصول إلى لوحة التحكم</p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 flex items-center gap-2.5 text-xs text-red-700 dark:text-red-300">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              البريد الإلكتروني
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@domain.com"
                className="w-full pl-3 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                كلمة المرور
              </label>
              <Link href="/support" className="text-[11px] text-brand-600 hover:underline">
                نسيت كلمة المرور؟
              </Link>
            </div>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-3 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? 'جارٍ التحقق...' : 'تسجيل الدخول'}
          </button>
        </form>

        {/* Quick Info */}
        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
          ليس لديك حساب بعد؟{' '}
          <Link href="/register" className="text-brand-600 font-bold hover:underline">
            أنشئ حساباً جديداً
          </Link>
        </div>
      </div>
    </div>
  );
}
