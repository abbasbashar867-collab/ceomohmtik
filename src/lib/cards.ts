import { CardTier, CardStatus, MembershipCard } from '@/types';

export const ADMIN_WHATSAPP_DISPLAY = '07826849259';
export const ADMIN_WHATSAPP_INTL = '9647826849259';

export interface CardTierConfig {
  id: Exclude<CardTier, 'none'>;
  nameAr: string;
  priceIQD: number;
  rank: number;
  badgeColor: string;
  customerFeaturesAr: string[];
  companyFeaturesAr: string[];
}

export const CARD_TIERS: Record<Exclude<CardTier, 'none'>, CardTierConfig> = {
  standard: {
    id: 'standard',
    nameAr: 'البطاقة العادية',
    priceIQD: 25000,
    rank: 1,
    badgeColor: 'bg-slate-100 text-slate-800 border-slate-300',
    customerFeaturesAr: [
      'تنفيذ المهام المتاحة لحاملي البطاقة العادية',
      'استلام كامل مكافأة المهمة في المحفظة',
      'سحب الأرباح عبر زين كاش وكي كارد',
    ],
    companyFeaturesAr: [
      'مع هذه العضوية يمكنك نشر المهام للعملاء المؤهلين حسب خطتك',
      'إدارة ومراجعة إثباتات التنفيذ',
      'تقارير المصروفات والرصيد المحجوز',
    ],
  },
  platinum: {
    id: 'platinum',
    nameAr: 'البطاقة البلاتينيوم',
    priceIQD: 75000,
    rank: 2,
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    customerFeaturesAr: [
      'الوصول إلى مهام الشركات العادية والبلاتينيوم حسب التوافق',
      'استلام كامل مكافأة المهمة بدون أي خصم',
      'أولوية في مراجعة الإثباتات وطلبات السحب',
    ],
    companyFeaturesAr: [
      'نشر المهام لشريحة أوسع من العملاء المؤهلين (العادية والبلاتينيوم)',
      'أولوية ظهور المهام في قائمة الاستكشاف',
      'تقارير أداء متقدمة وإدارة متكاملة',
    ],
  },
  gold: {
    id: 'gold',
    nameAr: 'البطاقة الذهبية',
    priceIQD: 100000,
    rank: 3,
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-400',
    customerFeaturesAr: [
      'وصول شامل لجميع المهام المؤهلة في المنصة (العادية، البلاتينيوم، الذهبية)',
      'استلام كامل المكافآت في المحفظة وسحبها بسهولة',
      'دعم فني مخصص وأولوية قصوى',
    ],
    companyFeaturesAr: [
      'نشر المهام لجميع مستويات العملاء المؤهلين حسب إعدادات الإدارة',
      'صلاحيات نشر موسعة وميزات إدارة متكاملة',
      'دعم مباشر وتقارير مالية تفصيلية',
    ],
  },
};

export const CARD_STATUS_LABELS: Record<CardStatus, { labelAr: string; colorClass: string }> = {
  none: { labelAr: 'بدون بطاقة', colorClass: 'bg-slate-100 text-slate-700' },
  pending_payment: { labelAr: 'بانتظار الدفع', colorClass: 'bg-amber-100 text-amber-800' },
  pending_admin_approval: { labelAr: 'بانتظار موافقة الإدارة', colorClass: 'bg-blue-100 text-blue-800' },
  active: { labelAr: 'نشطة ومفعلة', colorClass: 'bg-emerald-100 text-emerald-800' },
  rejected: { labelAr: 'مرفوضة', colorClass: 'bg-red-100 text-red-800' },
  expired: { labelAr: 'منتهية الصلاحية', colorClass: 'bg-slate-200 text-slate-700' },
  suspended: { labelAr: 'موقوفة مؤقتاً', colorClass: 'bg-orange-100 text-orange-800' },
  renewal_pending: { labelAr: 'بانتظار التجديد', colorClass: 'bg-purple-100 text-purple-800' },
};

export function generateMembershipNumber(): string {
  const random = Math.floor(100000 + Math.random() * 900000);
  return `MHM-2026-${random}`;
}

export function getCardRank(tier?: CardTier): number {
  if (!tier || tier === 'none') return 0;
  return CARD_TIERS[tier]?.rank ?? 0;
}

export function isCardActive(card?: MembershipCard): boolean {
  if (!card || card.status !== 'active' || card.tier === 'none') return false;
  if (card.expiresAt && new Date(card.expiresAt).getTime() < Date.now()) return false;
  return true;
}

export function canExecuteTaskWithCard(
  userCard: MembershipCard | undefined,
  requiredTier: CardTier = 'standard'
): { allowed: boolean; reason?: string } {
  if (!isCardActive(userCard)) {
    return {
      allowed: false,
      reason: 'لا يمكنك تنفيذ المهام بدون بطاقة عضوية فعالة. يرجى شراء وتفعيل بطاقة من قسم البطاقات.',
    };
  }
  const userRank = getCardRank(userCard?.tier);
  const reqRank = getCardRank(requiredTier === 'none' ? 'standard' : requiredTier);
  if (userRank < reqRank) {
    const reqName = requiredTier !== 'none' ? CARD_TIERS[requiredTier].nameAr : 'البطاقة العادية';
    return {
      allowed: false,
      reason: `هذه المهمة مخصصة لحاملي (${reqName}) فأعلى. يمكنك مشاهدتها فقط ولا يمكنك تنفيذها ببطاقتك الحالية.`,
    };
  }
  return { allowed: true };
}

export function buildAdminWhatsAppUrl(message: string): string {
  return `https://wa.me/${ADMIN_WHATSAPP_INTL}?text=${encodeURIComponent(message)}`;
}
