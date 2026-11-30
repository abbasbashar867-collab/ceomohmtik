'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { usePlatform } from '@/context/PlatformContext';
import {
  Bell,
  Sun,
  Moon,
  Globe,
  UserCheck,
  Building2,
  ShieldAlert,
  Share2,
  LogOut,
  ChevronDown,
  Layers,
  CheckCircle2,
  Clock,
  Menu,
  X,
  Wallet,
} from 'lucide-react';
import NotificationsModal from './NotificationsModal';

export default function Navbar() {
  const {
    currentUser,
    currentRole,
    isApproved,
    language,
    setLanguage,
    t,
    theme,
    toggleTheme,
    logout,
    getUserWallet,
    state,
  } = usePlatform();

  const pathname = usePathname();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const unreadCount = state.notifications.filter(
    (n) => (!currentUser || n.recipientId === currentUser.id || n.recipientRole === currentRole) && !n.isRead
  ).length;

  const wallet = currentUser ? getUserWallet(currentUser.id) : null;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-700 via-brand-600 to-primary-500 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                MOHIMTAK
                <span className="text-xs px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-900/60 text-brand-700 dark:text-brand-300 font-bold border border-brand-200 dark:border-brand-800">
                  مهمتك
                </span>
              </span>
              <span className="hidden sm:block text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                منصة المهام والأعمال والمحافظ العراقية
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          <Link
            href="/"
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              pathname === '/'
                ? 'bg-slate-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
            }`}
          >
            {t.home}
          </Link>
          <Link
            href="/tasks"
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              pathname.startsWith('/tasks')
                ? 'bg-slate-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
            }`}
          >
            {t.exploreTasks}
          </Link>
          <Link
            href="/campaigns"
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              pathname.startsWith('/campaigns')
                ? 'bg-slate-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
            }`}
          >
            {t.campaigns}
          </Link>
          <Link
            href="/how-it-works"
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              pathname === '/how-it-works'
                ? 'bg-slate-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
            }`}
          >
            {t.howItWorks}
          </Link>
          <Link
            href="/faq"
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              pathname === '/faq'
                ? 'bg-slate-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
            }`}
          >
            {t.faq}
          </Link>
          <Link
            href="/support"
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              pathname === '/support'
                ? 'bg-slate-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
            }`}
          >
            {t.contact}
          </Link>
        </nav>

        {/* Right Action Icons & Profile */}
        <div className="flex items-center gap-2">
          {/* Wallet Balance Tag for Logged In User/Company */}
          {wallet && (
            <Link
              href="/wallet"
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
              title="الرصيد المتاح في المحفظة"
            >
              <Wallet className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
              <span>{wallet.availableBalance.toLocaleString()}</span>
              <span className="text-[10px] text-slate-500">{t.iqd}</span>
            </Link>
          )}

          {/* Notifications Bell */}
          <button
            onClick={() => setShowNotifications(true)}
            className="relative p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="الإشعارات والتنبيهات"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={theme === 'dark' ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الداكن'}
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1 text-xs font-bold"
              title="تغيير اللغة"
            >
              <Globe className="w-4 h-4" />
              <span className="uppercase">{language}</span>
            </button>

            {showLangMenu && (
              <div
                className="absolute left-0 mt-2 w-36 rounded-xl bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 py-1.5 z-50"
                onClick={() => setShowLangMenu(false)}
              >
                <button
                  onClick={() => setLanguage('ar')}
                  className={`w-full text-right px-3 py-1.5 text-xs font-bold ${
                    language === 'ar' ? 'text-brand-600 bg-brand-50 dark:bg-brand-950/40' : 'hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  🇮🇶 العربية (العراق)
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`w-full text-right px-3 py-1.5 text-xs font-bold ${
                    language === 'en' ? 'text-brand-600 bg-brand-50 dark:bg-brand-950/40' : 'hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  🇬🇧 English
                </button>
                <button
                  onClick={() => setLanguage('ku')}
                  className={`w-full text-right px-3 py-1.5 text-xs font-bold ${
                    language === 'ku' ? 'text-brand-600 bg-brand-50 dark:bg-brand-950/40' : 'hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  ☀️ کوردی (سۆرانی)
                </button>
              </div>
            )}
          </div>

          {/* Dashboard Entry / Auth Buttons */}
          {currentUser ? (
            <div className="flex items-center gap-2">
              <Link
                href={
                  currentRole === 'admin'
                    ? '/admin'
                    : currentRole === 'company'
                    ? '/dashboard/company'
                    : currentRole === 'marketer'
                    ? '/dashboard/marketer'
                    : '/dashboard/customer'
                }
                className="px-3.5 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
              >
                {t.dashboard}
              </Link>
              <button
                onClick={logout}
                className="p-2 rounded-lg text-slate-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                title={t.logout}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-3 py-1.5 rounded-lg text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {t.login}
              </Link>
              <Link
                href="/register"
                className="px-3.5 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
              >
                {t.register}
              </Link>
            </div>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 space-y-2">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            {t.home}
          </Link>
          <Link
            href="/tasks"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            {t.exploreTasks}
          </Link>
          <Link
            href="/campaigns"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            {t.campaigns}
          </Link>
          <Link
            href="/how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            {t.howItWorks}
          </Link>
          <Link
            href="/faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            {t.faq}
          </Link>
          <Link
            href="/support"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            {t.contact}
          </Link>
        </div>
      )}

      {/* Notifications Drawer */}
      <NotificationsModal
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />
    </header>
  );
}
