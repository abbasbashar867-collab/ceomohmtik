'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePlatform } from '@/context/PlatformContext';
import {
  CARD_TIERS,
  ADMIN_WHATSAPP_DISPLAY,
  buildAdminWhatsAppUrl,
  isCardActive,
} from '@/lib/cards';
import {
  CreditCard,
  CheckCircle2,
  Sparkles,
  Crown,
  ShieldCheck,
  MessageCircle,
  Clock,
} from 'lucide-react';
import { CardTier } from '@/types';

export default function CardsPage() {
  const { currentUser, requestCardPurchase, getUserWallet } = usePlatform();
  const [selectedTier, setSelectedTier] = useState<Exclude<CardTier, 'none'> | null>(null);
  const [waUrl, setWaUrl] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  if (!currentUser) {
    return (
      <div className="py-16 text-center space-y-4">
        <h2 className="text-lg font-bold text-slate-800 dark:text-white">
          يرجى تسجيل الدخول لعرض وشراء بطاقات العضوية
        </h2>
        <Link href="/login" className="px-5 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-bold inline-block">
          تسجيل الدخول
        </Link>
      </div>
    );
  }

  const card = currentUser.card;
  const active = isCardActive(card);
  const wallet = getUserWallet(currentUser.id);
  const cardGradient =
    card?.tier === 'gold'
      ? 'from-amber-600 via-yellow-600 to-amber-800'
      : card?.tier === 'platinum'
      ? 'from-slate-700 via-indigo-900 to-slate-900'
      : 'from-slate-900 via-slate-800 to-emerald-950';

  const handleBuyCard = (tier: Exclude<CardTier, 'none'>) => {
    const cfg = CARD_TIERS[tier];
    const res = requestCardPurchase(tier);
    if (res.success) {
      setSelectedTier(tier);
      setStatusMsg(res.message);
      const msg = `مرحباً إدارة منصة مهمتك،\nأرغب بشراء وتفعيل: ${cfg.nameAr}\nالسعر: ${cfg.priceIQD.toLocaleString()} د.ع\nالاسم: ${currentUser.fullName}\nالبريد: ${currentUser.email}\nرقم العضوية: ${card?.membershipNumber || 'جديد'}\nنوع الحساب: ${currentUser.role}`;
      setWaUrl(buildAdminWhatsAppUrl(msg));
    }
  };

  return (
    <div className="py-8 bg-slate-50 dark:bg-slate-950 min-h-[calc(100vh-4rem)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* MOHIMTAK Custom Membership Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6">
            <div
              className={`relative rounded-3xl bg-gradient-to-br ${cardGradient} text-white p-7 sm:p-8 shadow-2xl border border-white/20 overflow-hidden aspect-[1.586/1] flex flex-col justify-between`}
            >
              {/* Top Row: Brand & Chip */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-8 rounded-md bg-gradient-to-tr from-amber-300 to-yellow-100 border border-amber-200/60 opacity-90" />
                  <div>
                    <span className="text-sm font-black tracking-widest uppercase text-white block leading-none">MOHIMTAK</span>
                    <span className="text-[10px] text-white/70 font-bold">بطاقة مهمتك الرسمية</span>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-bold border border-white/20">
                  {active ? CARD_TIERS[card!.tier as Exclude<CardTier, 'none'>]?.nameAr : 'بطاقة غير مفعلة'}
                </span>
              </div>

              {/* Middle: Balance & Card Number */}
              <div className="space-y-2.5">
                <div>
                  <div className="text-xs text-white/75 font-semibold">الرصيد المتاح في البطاقة</div>
                  <div className="text-3xl sm:text-4xl font-black tracking-tight">
                    {wallet.availableBalance.toLocaleString()}{' '}
                    <span className="text-sm font-bold text-amber-300">د.ع</span>
                  </div>
                </div>
                <div className="font-mono text-base sm:text-lg tracking-widest text-white/95 font-bold">
                  {card?.membershipNumber || 'MHM-2026-000000'}
                </div>
              </div>

              {/* Bottom Row: Holder, Expiry, Custom MOHIMTAK Emblem */}
              <div className="flex items-end justify-between">
                <div className="flex items-center gap-6 text-xs">
                  <div>
                    <div className="text-[10px] text-white/60 uppercase">حامل البطاقة</div>
                    <div className="font-bold truncate max-w-[150px]">{currentUser.fullName}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-white/60 uppercase">تاريخ الانتهاء</div>
                    <div className="font-mono font-bold">
                      {card?.expiresAt ? new Date(card.expiresAt).toLocaleDateString('en-GB') : '--/--/----'}
                    </div>
                  </div>
                </div>
                {/* Custom MOHIMTAK Shield/Diamond Emblem */}
                <div className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-xl border border-white/25">
                  <ShieldCheck className="w-5 h-5 text-emerald-300" />
                  <span className="text-xs font-black tracking-wider">MHM</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h1 className="text-xl font-black text-slate-900 dark:text-white">تفاصيل بطاقة العضوية والترقية</h1>
            <p className="text-xs text-slate-500 leading-relaxed">
              تُستخدم بطاقة العضوية لتفعيل حسابك في تنفيذ المهام (للعملاء) أو نشر المهام والحملات (للشركات). اختر الفئة المناسبة وأرسل الطلب عبر واتساب الإدارة للتفعيل الفوري.
            </p>
            <div className="text-xs bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 px-4 py-3 rounded-xl border border-emerald-200 dark:border-emerald-800">
              واتساب الإدارة المعتمد للتفعيل والدفع: <strong className="font-mono">{ADMIN_WHATSAPP_DISPLAY}</strong>
            </div>
          </div>
        </div>

        {/* WhatsApp Redirect Box after selecting a card */}
        {waUrl && selectedTier && (
          <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 space-y-3">
            <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-200 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>{statusMsg}</span>
            </div>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>إرسال تفاصيل الطلب الآن إلى واتساب الإدارة ({ADMIN_WHATSAPP_DISPLAY})</span>
            </a>
          </div>
        )}

        {/* 3 Card Tiers (Hidden once user has an active card) */}
        {!active && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(['standard', 'platinum', 'gold'] as const).map((tierKey) => {
            const tier = CARD_TIERS[tierKey];
            const isGold = tierKey === 'gold';
            const isPlatinum = tierKey === 'platinum';

            return (
              <div
                key={tier.id}
                className={`p-6 rounded-2xl border bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between space-y-6 ${
                  isGold
                    ? 'border-amber-400 ring-2 ring-amber-400/20'
                    : isPlatinum
                    ? 'border-indigo-400'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${tier.badgeColor}`}>
                      {tier.nameAr}
                    </span>
                    {isGold ? (
                      <Crown className="w-6 h-6 text-amber-500" />
                    ) : isPlatinum ? (
                      <Sparkles className="w-6 h-6 text-indigo-500" />
                    ) : (
                      <ShieldCheck className="w-6 h-6 text-slate-500" />
                    )}
                  </div>

                  <div>
                    <div className="text-3xl font-black text-slate-900 dark:text-white">
                      {tier.priceIQD.toLocaleString()}{' '}
                      <span className="text-xs font-bold text-slate-400">د.ع</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
                    {(currentUser.role === 'company' ? tier.companyFeaturesAr : tier.customerFeaturesAr).map((feat, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleBuyCard(tier.id)}
                  className={`w-full py-3 rounded-xl font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2 ${
                    isGold
                      ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                      : isPlatinum
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      : 'bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900'
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>شراء وتفعيل عبر واتساب الإدارة</span>
                </button>
              </div>
            );
          })}
        </div>
        )}
      </div>
    </div>
  );
}
