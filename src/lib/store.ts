'use client';

import {
  UserProfile,
  CompanyProfile,
  MarketerProfile,
  AdminProfile,
  Campaign,
  Task,
  TaskSubmission,
  Wallet,
  LedgerAccount,
  LedgerTransaction,
  DepositRequest,
  WithdrawalRequest,
  ReferralRecord,
  CommissionTransaction,
  NotificationItem,
  SupportTicket,
  DisputeRecord,
  AuditLogEntry,
  PlatformSettings,
  UserRole,
  CardPurchaseRequest,
} from '@/types';
import { CHART_OF_ACCOUNTS } from './ledger';

export interface PlatformState {
  currentUser: UserProfile | CompanyProfile | MarketerProfile | AdminProfile | null;
  users: UserProfile[];
  companies: CompanyProfile[];
  marketers: MarketerProfile[];
  admins: AdminProfile[];
  wallets: Record<string, Wallet>;
  ledgerAccounts: Record<string, LedgerAccount>;
  ledgerTransactions: LedgerTransaction[];
  campaigns: Campaign[];
  tasks: Task[];
  submissions: TaskSubmission[];
  deposits: DepositRequest[];
  withdrawals: WithdrawalRequest[];
  referrals: ReferralRecord[];
  commissions: CommissionTransaction[];
  notifications: NotificationItem[];
  supportTickets: SupportTicket[];
  disputes: DisputeRecord[];
  auditLogs: AuditLogEntry[];
  cardRequests: CardPurchaseRequest[];
  settings: PlatformSettings;
}

// Initial Admin User (abbasbashar867@gmail.com)
export const ROOT_ADMIN: AdminProfile = {
  id: 'admin_root_abbas',
  email: 'abbasbashar867@gmail.com',
  fullName: 'عباس بشار (المدير التنفيذي)',
  phone: '+964 770 000 0001',
  role: 'admin',
  status: 'approved',
  isVerified: true,
  isRootAdmin: true,
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-01-01T00:00:00Z',
  adminPermissions: {
    canApproveAccounts: true,
    canManageFinances: true,
    canReviewProofs: true,
    canManageCampaigns: true,
    canManageSettings: true,
    canResolveDisputes: true,
  },
};

// Initial Test Users
export const INITIAL_USERS: UserProfile[] = [
  {
    id: 'user_ahmed_1',
    email: 'ahmed@mohimtak.iq',
    fullName: 'أحمد كريم البصري',
    phone: '+964 780 123 4567',
    role: 'user',
    status: 'approved',
    isVerified: true,
    completedTasksCount: 8,
    underReviewTasksCount: 2,
    referralCode: 'IQ-AHMED01',
    referralCodeUsed: 'IQ-ALI99',
    createdAt: '2026-02-10T10:00:00Z',
    updatedAt: '2026-02-15T12:00:00Z',
  },
  {
    id: 'user_sara_2',
    email: 'sara@mohimtak.iq',
    fullName: 'سارة حيدر البغدادي',
    phone: '+964 771 987 6543',
    role: 'user',
    status: 'pending',
    isVerified: false,
    completedTasksCount: 0,
    underReviewTasksCount: 0,
    referralCode: 'IQ-SARA02',
    createdAt: '2026-11-20T08:30:00Z',
    updatedAt: '2026-11-20T08:30:00Z',
  },
];

export const INITIAL_COMPANIES: CompanyProfile[] = [
  {
    id: 'company_rafidain_tech',
    email: 'rafidain_tech@mohimtak.iq',
    fullName: 'المهندس مصطفى الجبوري',
    phone: '+964 770 555 4433',
    role: 'company',
    status: 'approved',
    isVerified: true,
    companyName: 'شركة الرافدين للحلول التقنية ذ.م.م',
    responsiblePerson: 'مصطفى الجبوري',
    commercialRegistrationNumber: 'CR-BAGHDAD-88492',
    taxNumber: 'TAX-IQ-9921',
    address: 'العراق، بغداد، شارع الكرادة داخل، برج الرافدين',
    businessDescription: 'تطوير التطبيقات الرقمية والحلول البرمجية وخدمات الدفع المالي',
    verificationDocuments: ['/docs/commercial_reg.pdf', '/docs/tax_card.pdf'],
    totalCampaignsCreated: 2,
    totalSpentIQD: 350000,
    createdAt: '2026-02-01T09:00:00Z',
    updatedAt: '2026-02-05T11:00:00Z',
  },
  {
    id: 'company_babil_store',
    email: 'babil_store@mohimtak.iq',
    fullName: 'عمر فؤاد التميمي',
    phone: '+964 780 444 3322',
    role: 'company',
    status: 'pending',
    isVerified: false,
    companyName: 'متاجر بابل للإلكترونيات',
    responsiblePerson: 'عمر فؤاد',
    address: 'العراق، بابل، شارع 40',
    businessDescription: 'تجارة الأجهزة الذكية وملحقاتها وتسويق التجزئة',
    verificationDocuments: ['/docs/babil_cert.pdf'],
    totalCampaignsCreated: 0,
    totalSpentIQD: 0,
    createdAt: '2026-11-25T14:20:00Z',
    updatedAt: '2026-11-25T14:20:00Z',
  },
];

export const INITIAL_MARKETERS: MarketerProfile[] = [
  {
    id: 'marketer_ali_99',
    email: 'ali_marketing@mohimtak.iq',
    fullName: 'علي المنصور',
    phone: '+964 772 333 2211',
    role: 'marketer',
    status: 'approved',
    isVerified: true,
    referralCode: 'IQ-ALI99',
    referralLink: 'https://mohimtak.iq/register?ref=IQ-ALI99',
    totalReferredCount: 42,
    activeReferredCount: 28,
    earnedCommissionsIQD: 45000,
    pendingCommissionsIQD: 7500,
    paidCommissionsIQD: 25000,
    commissionRatePercent: 5,
    createdAt: '2026-02-05T14:00:00Z',
    updatedAt: '2026-02-20T16:00:00Z',
  },
];

export const INITIAL_WALLETS: Record<string, Wallet> = {
  admin_root_abbas: {
    accountId: 'admin_root_abbas',
    accountRole: 'admin',
    availableBalance: 0,
    pendingBalance: 0,
    totalDeposited: 0,
    totalWithdrawn: 0,
    currency: 'IQD',
    updatedAt: '2026-01-01T00:00:00Z',
  },
  user_ahmed_1: {
    accountId: 'user_ahmed_1',
    accountRole: 'user',
    availableBalance: 24500,
    pendingBalance: 3000,
    totalDeposited: 0,
    totalWithdrawn: 15000,
    currency: 'IQD',
    updatedAt: '2026-11-20T12:00:00Z',
  },
  user_sara_2: {
    accountId: 'user_sara_2',
    accountRole: 'user',
    availableBalance: 0,
    pendingBalance: 0,
    totalDeposited: 0,
    totalWithdrawn: 0,
    currency: 'IQD',
    updatedAt: '2026-11-20T08:30:00Z',
  },
  company_rafidain_tech: {
    accountId: 'company_rafidain_tech',
    accountRole: 'company',
    availableBalance: 420000,
    pendingBalance: 0,
    totalDeposited: 750000,
    totalWithdrawn: 0,
    currency: 'IQD',
    updatedAt: '2026-11-22T10:00:00Z',
  },
  company_babil_store: {
    accountId: 'company_babil_store',
    accountRole: 'company',
    availableBalance: 0,
    pendingBalance: 0,
    totalDeposited: 0,
    totalWithdrawn: 0,
    currency: 'IQD',
    updatedAt: '2026-11-25T14:20:00Z',
  },
  marketer_ali_99: {
    accountId: 'marketer_ali_99',
    accountRole: 'marketer',
    availableBalance: 20000,
    pendingBalance: 7500,
    totalDeposited: 0,
    totalWithdrawn: 25000,
    currency: 'IQD',
    updatedAt: '2026-11-24T18:00:00Z',
  },
};

export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: 'camp_rafidain_pay_2026',
    companyId: 'company_rafidain_tech',
    companyName: 'شركة الرافدين للحلول التقنية',
    title: 'حملة إطلاق وتجربة تطبيق الرافدين باي الرقمي',
    description: 'حملة تسويقية تهدف لزيادة الوعي بتطبيق الدفع الإلكتروني وتحميله وتقييمه في متجر جوجل بلاي وآبل ستور بالعراق',
    targetObjective: 'تحقيق 200 تقييم وتجربة حقيقية من مستخدمين عراقيين معتمدين',
    totalBudgetIQD: 300000,
    spentBudgetIQD: 185000,
    rewardPerParticipantIQD: 1500,
    targetParticipantsCount: 200,
    currentParticipantsCount: 142,
    completedParticipantsCount: 120,
    startDate: '2026-11-01T00:00:00Z',
    endDate: '2026-12-31T23:59:59Z',
    eligibilityConditions: ['حساب عراقي موثق', 'امتلاك هاتف ذكي أندرويد أو iOS', 'تنفيذ المهمة مرة واحدة فقط'],
    status: 'active',
    requiresAdminApproval: true,
    createdAt: '2026-10-28T10:00:00Z',
    updatedAt: '2026-11-20T15:00:00Z',
  },
  {
    id: 'camp_social_media_boost',
    companyId: 'company_rafidain_tech',
    companyName: 'شركة الرافدين للحلول التقنية',
    title: 'حملة الترويج لعروض الشتاء على فيسبوك وتليغرام',
    description: 'مشاركة المنشور الترويجي في الصفحات والمجموعات العراقية الفاعلة مع إثبات لقطة الشاشة',
    targetObjective: '100 مشاركة تفاعلية',
    totalBudgetIQD: 150000,
    spentBudgetIQD: 45000,
    rewardPerParticipantIQD: 1000,
    targetParticipantsCount: 150,
    currentParticipantsCount: 52,
    completedParticipantsCount: 45,
    startDate: '2026-11-15T00:00:00Z',
    endDate: '2026-12-15T23:59:59Z',
    eligibilityConditions: ['حساب فيسبوك شخصي حقيقي'],
    status: 'active',
    requiresAdminApproval: true,
    createdAt: '2026-11-14T09:00:00Z',
    updatedAt: '2026-11-20T12:00:00Z',
  },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 'task_app_review_1',
    campaignId: 'camp_rafidain_pay_2026',
    companyId: 'company_rafidain_tech',
    companyName: 'شركة الرافدين للحلول التقنية',
    title: 'تقييم تطبيق الرافدين باي على متجر جوجل بلاي بـ 5 نجوم',
    description: 'قم بتحميل التطبيق وتجربته وكتابة تعليق إيجابي يوضح سهولة الدفع وتحويل الأموال داخل العراق مع إعطاء 5 نجوم.',
    taskType: 'app_review',
    instructions: [
      'افتح متجر جوجل بلاي وابحث عن "الرافدين باي".',
      'قم بتثبيت التطبيق على هاتفك.',
      'قيّم التطبيق بخمس نجوم واكتب تعليقاً حقيقياً ومفيداً باللغة العربية.',
      'التقط لقطة شاشة واضحة تظهر اسم حسابك وتقييمك على المتجر.',
      'ارفع الصورة في نموذج الإثبات أدناه مع ذكر اسم حسابك في المتجر.',
    ],
    conditions: [
      'يمنع استخدام الحسابات الوهمية أو التعليقات المنسوخة حرفياً.',
      'المشاركة مسموحة لمرة واحدة لكل مستخدم.',
      'يجب بقاء التقييم منشوراً لمدة لا تقل عن 30 يوماً.',
    ],
    rewardIQD: 1500,
    totalSeats: 100,
    availableSeats: 32,
    completedSeats: 68,
    startDate: '2026-11-01T00:00:00Z',
    endDate: '2026-12-31T23:59:59Z',
    proofType: 'screenshot',
    proofInstructions: 'ارفع صورة شاشة واضحة تبين التقييم واسم حسابك في متجر التطبيقات',
    status: 'active',
    requiresAdminApproval: true,
    createdAt: '2026-11-01T10:00:00Z',
    updatedAt: '2026-11-22T14:00:00Z',
  },
  {
    id: 'task_fb_share_2',
    campaignId: 'camp_social_media_boost',
    companyId: 'company_rafidain_tech',
    companyName: 'شركة الرافدين للحلول التقنية',
    title: 'مشاركة منشور عروض الشتاء على حسابك في فيسبوك',
    description: 'شارك المنشور المثبت في صفحتنا الرسمية على صفحتك الشخصية للعامة مع كتابة عبارة "أفضل حلول دفع في العراق".',
    taskType: 'social_share',
    instructions: [
      'زر رابط الصفحة الرسمية المرفق.',
      'قم بمشاركة المنشور مع تحديد الخصوصية "عام (Public)".',
      'انسخ رابط منشورك أو التقط لقطة شاشة تظهر المنشور على حائطك.',
    ],
    conditions: ['يجب أن يكون حساب الفيسبوك نشطاً ويحتوي على أصدقاء حقيقيين'],
    rewardIQD: 1000,
    totalSeats: 150,
    availableSeats: 98,
    completedSeats: 52,
    startDate: '2026-11-15T00:00:00Z',
    endDate: '2026-12-15T23:59:59Z',
    proofType: 'mixed',
    proofInstructions: 'أدخل رابط المنشور على حائطك وارفع لقطة شاشة تؤكد النشر',
    status: 'active',
    requiresAdminApproval: true,
    createdAt: '2026-11-15T12:00:00Z',
    updatedAt: '2026-11-23T11:00:00Z',
  },
  {
    id: 'task_survey_3',
    companyId: 'company_rafidain_tech',
    companyName: 'شركة الرافدين للحلول التقنية',
    title: 'تعبئة استبيان تجربة خدمات الدفع الإلكتروني في المحافظات العراقية',
    description: 'استبيان استطلاعي مكون من 8 أسئلة لدراسة تفضيلات المستهلك العراقي في استخدام البطاقات والمحافظ الإلكترونية.',
    taskType: 'survey',
    instructions: [
      'افتح رابط الاستبيان المرفق.',
      'أجب عن جميع الأسئلة بدقة وواقعية.',
      'عند الوصول لصفحة "تم إرسال ردك بنجاح"، التقط لقطة شاشة وارفعها هنا.',
    ],
    conditions: ['مخصص للمقيمين داخل المحافظات العراقية حصراً'],
    rewardIQD: 2500,
    totalSeats: 50,
    availableSeats: 18,
    completedSeats: 32,
    startDate: '2026-11-18T00:00:00Z',
    endDate: '2026-12-25T23:59:59Z',
    proofType: 'screenshot',
    proofInstructions: 'ارفع صورة شاشة لرسالة إتمام الاستبيان',
    status: 'active',
    requiresAdminApproval: false,
    createdAt: '2026-11-18T10:00:00Z',
    updatedAt: '2026-11-24T16:00:00Z',
  },
];

export const INITIAL_SUBMISSIONS: TaskSubmission[] = [
  {
    id: 'sub_proof_101',
    taskId: 'task_app_review_1',
    taskTitle: 'تقييم تطبيق الرافدين باي على متجر جوجل بلاي بـ 5 نجوم',
    campaignId: 'camp_rafidain_pay_2026',
    companyId: 'company_rafidain_tech',
    companyName: 'شركة الرافدين للحلول التقنية',
    userId: 'user_ahmed_1',
    userName: 'أحمد كريم البصري',
    userEmail: 'ahmed@mohimtak.iq',
    rewardIQD: 1500,
    proofImageUrl: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?w=600&auto=format&fit=crop',
    proofText: 'تم التقييم بـ 5 نجوم باسم Ahmed Basra والتعليق: تطبيق رائع وممتاز للدفع السريع في البصرة.',
    status: 'approved',
    resubmissionAttemptsLeft: 2,
    reviewedBy: 'company_rafidain_tech',
    reviewedAt: '2026-11-10T14:30:00Z',
    ledgerTransactionId: 'tx_init_payout_1',
    createdAt: '2026-11-10T12:00:00Z',
    updatedAt: '2026-11-10T14:30:00Z',
  },
  {
    id: 'sub_proof_102',
    taskId: 'task_survey_3',
    taskTitle: 'تعبئة استبيان تجربة خدمات الدفع الإلكتروني في المحافظات العراقية',
    companyId: 'company_rafidain_tech',
    companyName: 'شركة الرافدين للحلول التقنية',
    userId: 'user_ahmed_1',
    userName: 'أحمد كريم البصري',
    userEmail: 'ahmed@mohimtak.iq',
    rewardIQD: 2500,
    proofImageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop',
    proofText: 'أكملت الاستبيان بالكامل من محافظة البصرة وأرفقت صورة شاشة التأكيد.',
    status: 'under_review',
    resubmissionAttemptsLeft: 3,
    createdAt: '2026-11-26T09:15:00Z',
    updatedAt: '2026-11-26T09:15:00Z',
  },
];

export const INITIAL_DEPOSITS: DepositRequest[] = [
  {
    id: 'dep_req_01',
    accountId: 'company_rafidain_tech',
    accountRole: 'company',
    accountName: 'شركة الرافدين للحلول التقنية',
    amount: 500000,
    currency: 'IQD',
    paymentMethod: 'زين كاش (ZainCash)',
    senderPhoneOrAccount: '07801122334',
    transferReferenceNumber: 'ZC-20261101-9982',
    proofDocumentUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop',
    status: 'approved',
    adminNotes: 'تم التحقق من مطابقة الحوالة وإيداع الرصيد بنجاح',
    reviewedBy: 'admin_root_abbas',
    reviewedAt: '2026-11-01T11:00:00Z',
    ledgerTransactionId: 'tx_init_dep_1',
    createdAt: '2026-11-01T10:15:00Z',
  },
  {
    id: 'dep_req_02',
    accountId: 'company_rafidain_tech',
    accountRole: 'company',
    accountName: 'شركة الرافدين للحلول التقنية',
    amount: 250000,
    currency: 'IQD',
    paymentMethod: 'مصرف الرافدين / بطاقة كي كارد (Qi Card)',
    senderPhoneOrAccount: 'QiCard-****-9821',
    transferReferenceNumber: 'QI-TX-448102',
    proofDocumentUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop',
    status: 'approved',
    adminNotes: 'تم التأكيد مع الحساب المصرفي',
    reviewedBy: 'admin_root_abbas',
    reviewedAt: '2026-11-15T15:20:00Z',
    ledgerTransactionId: 'tx_init_dep_2',
    createdAt: '2026-11-15T14:40:00Z',
  },
];

export const INITIAL_WITHDRAWALS: WithdrawalRequest[] = [
  {
    id: 'wth_req_01',
    accountId: 'user_ahmed_1',
    accountRole: 'user',
    accountName: 'أحمد كريم البصري',
    amount: 15000,
    feeAmount: 300,
    netPayoutAmount: 14700,
    currency: 'IQD',
    payoutMethod: 'زين كاش (ZainCash)',
    recipientAccountNumber: '07801234567',
    recipientAccountName: 'أحمد كريم كاظم',
    status: 'paid',
    payoutTransferReceiptUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop',
    payoutTransferReference: 'ZC-PAYOUT-778192',
    adminNotes: 'تم تحويل المبلغ عبر محفظة زين كاش المركزية',
    reviewedBy: 'admin_root_abbas',
    paidAt: '2026-11-21T13:00:00Z',
    createdAt: '2026-11-20T11:00:00Z',
  },
  {
    id: 'wth_req_02',
    accountId: 'marketer_ali_99',
    accountRole: 'marketer',
    accountName: 'علي المنصور',
    amount: 25000,
    feeAmount: 500,
    netPayoutAmount: 24500,
    currency: 'IQD',
    payoutMethod: 'آسيا حوالة (AsiaHawala)',
    recipientAccountNumber: '07723332211',
    recipientAccountName: 'علي المنصور محمد',
    status: 'paid',
    payoutTransferReceiptUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop',
    payoutTransferReference: 'AH-TX-99014',
    adminNotes: 'عمولة التسويق لشهر تشرين الثاني',
    reviewedBy: 'admin_root_abbas',
    paidAt: '2026-11-23T16:00:00Z',
    createdAt: '2026-11-22T10:00:00Z',
  },
];

export const INITIAL_SETTINGS: PlatformSettings = {
  platformNameAr: 'مهمتك - MOHIMTAK',
  platformNameEn: 'MOHIMTAK',
  platformDescriptionAr: 'المنصة الرقمية العراقية المتكاملة لربط الشركات وأصحاب الأعمال بالمنفذين والمسوقين عبر محافظ إلكترونية ونظام مهام آمن.',
  primaryCurrency: 'IQD',
  secondaryCurrency: 'USD',
  exchangeRateUsdToIqd: 1530,
  minWithdrawalAmountIQD: 10000,
  withdrawalFeePercent: 2.0,
  depositFeePercent: 0.0,
  defaultMarketerCommissionPercent: 5.0,
  platformCampaignFeePercent: 3.0,
  maintenanceMode: false,
  registrationPaused: false,
  campaignCreationPaused: false,
  autoApproveVerifiedCompanyTasks: false,
  contactEmail: 'support@mohimtak.iq',
  contactPhone: '+964 770 000 0001',
  paymentMethods: [
    {
      id: 'pm_zain_cash',
      name: 'ZainCash',
      nameAr: 'زين كاش (ZainCash)',
      provider: 'zain_cash',
      accountNumber: 'يُحدد عبر واتساب الإدارة (07826849259)',
      accountHolderName: 'شركة مهمتك لتقنية المعلومات',
      isActive: true,
      minAmountIQD: 5000,
      maxAmountIQD: 5000000,
      feePercent: 0,
      instructionsAr: 'حول المبلغ إلى محفظة زين كاش أعلاه، ثم اكتب رقم العملية ورقم هاتفك المحول منه وأرفق صورة الإشعار.',
    },
    {
      id: 'pm_qi_card',
      name: 'Qi Card / Rafidain Bank',
      nameAr: 'مصرف الرافدين / ماستر كارد كي كارد (Qi Card)',
      provider: 'qi_card',
      accountNumber: 'يُحدد عبر واتساب الإدارة (07826849259)',
      accountHolderName: 'منصة مهمتك للأعمال ذ.م.م',
      isActive: true,
      minAmountIQD: 10000,
      maxAmountIQD: 10000000,
      feePercent: 0,
      instructionsAr: 'التحويل المباشر عبر تطبيق خدمات كي أو إيداع مصرفي لحسابنا في مصرف الرافدين.',
    },
    {
      id: 'pm_asia_hawala',
      name: 'AsiaHawala',
      nameAr: 'آسيا حوالة (AsiaHawala)',
      provider: 'asia_hawala',
      accountNumber: 'يُحدد عبر واتساب الإدارة (07826849259)',
      accountHolderName: 'محفظة مهمتك المركزية',
      isActive: true,
      minAmountIQD: 5000,
      maxAmountIQD: 3000000,
      feePercent: 0,
      instructionsAr: 'حول المبلغ عبر آسيا حوالة وأرفق صورة الرسالة النصية أو إشعار الإيداع.',
    },
    {
      id: 'pm_fast_pay',
      name: 'FastPay',
      nameAr: 'فاست باي (FastPay)',
      provider: 'fast_pay',
      accountNumber: 'يُحدد عبر واتساب الإدارة (07826849259)',
      accountHolderName: 'MOHIMTAK IRAQ',
      isActive: true,
      minAmountIQD: 5000,
      maxAmountIQD: 5000000,
      feePercent: 0,
      instructionsAr: 'إرسال سريع عبر حساب فاست باي.',
    },
  ],
  updatedAt: '2026-11-28T12:00:00Z',
  updatedBy: 'admin_root_abbas',
};

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_1',
    recipientId: 'user_ahmed_1',
    recipientRole: 'user',
    title: 'تهانينا! تمت الموافقة على إنجاز المهمة',
    titleAr: 'تهانينا! تمت الموافقة على إنجاز المهمة',
    message: 'تمت مراجعة وقبول إثبات مهمة "تقييم تطبيق الرافدين باي" وإضافة 1,500 د.ع إلى محفظتك المتاحة.',
    messageAr: 'تمت مراجعة وقبول إثبات مهمة "تقييم تطبيق الرافدين باي" وإضافة 1,500 د.ع إلى محفظتك المتاحة.',
    type: 'submission_approved',
    relatedEntityId: 'sub_proof_101',
    isRead: false,
    createdAt: '2026-11-10T14:30:00Z',
  },
  {
    id: 'notif_2',
    recipientId: 'company_rafidain_tech',
    recipientRole: 'company',
    title: 'تم اعتماد إيداع رصيد المحفظة',
    titleAr: 'تم اعتماد إيداع رصيد المحفظة',
    message: 'وافقت الإدارة على طلب الإيداع بمبلغ 500,000 د.ع وأصبح الرصيد جاهزاً لتمويل الحملات.',
    messageAr: 'وافقت الإدارة على طلب الإيداع بمبلغ 500,000 د.ع وأصبح الرصيد جاهزاً لتمويل الحملات.',
    type: 'deposit_approved',
    relatedEntityId: 'dep_req_01',
    isRead: true,
    createdAt: '2026-11-01T11:00:00Z',
  },
  {
    id: 'notif_3',
    recipientId: 'admin_root_abbas',
    recipientRole: 'admin',
    title: 'طلب توثيق شركة جديدة بانتظار المراجعة',
    titleAr: 'طلب توثيق شركة جديدة بانتظار المراجعة',
    message: 'قامت "متاجر بابل للإلكترونيات" برفع مستندات التحقق وتطلب الموافقة الإدارية.',
    messageAr: 'قامت "متاجر بابل للإلكترونيات" برفع مستندات التحقق وتطلب الموافقة الإدارية.',
    type: 'account_registered',
    relatedEntityId: 'company_babil_store',
    isRead: false,
    createdAt: '2026-11-25T14:20:00Z',
  },
];

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'ticket_101',
    creatorId: 'user_ahmed_1',
    creatorName: 'أحمد كريم البصري',
    creatorRole: 'user',
    subject: 'استفسار حول مدة وصول الحوالة عبر زين كاش',
    category: 'payment',
    priority: 'medium',
    status: 'resolved',
    messages: [
      {
        id: 'msg_1',
        senderId: 'user_ahmed_1',
        senderName: 'أحمد كريم البصري',
        senderRole: 'user',
        message: 'مرحباً، أرسلت طلب سحب أرباح منذ ساعتين، متى تصل الحوالة إلى رقم زين كاش الخاص بي؟',
        timestamp: '2026-11-20T11:30:00Z',
      },
      {
        id: 'msg_2',
        senderId: 'admin_root_abbas',
        senderName: 'فريق الدعم المالي - مهمتك',
        senderRole: 'admin',
        message: 'أهلاً بك أخي أحمد. تتم معالجة طلبات السحب خلال ساعات الدوام الرسمية (من 9 صباحاً حتى 6 مساءً). تم تدقيق طلبك وإرسال الحوالة بنجاح.',
        timestamp: '2026-11-20T13:05:00Z',
      },
    ],
    createdAt: '2026-11-20T11:30:00Z',
    updatedAt: '2026-11-20T13:05:00Z',
  },
];

export const INITIAL_DISPUTES: DisputeRecord[] = [];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'audit_01',
    adminId: 'admin_root_abbas',
    adminEmail: 'abbasbashar867@gmail.com',
    adminName: 'عباس بشار',
    action: 'تفعيل حساب شركة والتحقق من المستندات',
    targetCollection: 'companies',
    targetId: 'company_rafidain_tech',
    previousValueSummary: 'status: pending, isVerified: false',
    newValueSummary: 'status: approved, isVerified: true',
    reason: 'تم التحقق من صحة السجل التجاري والشهادة الضريبية',
    timestamp: '2026-02-01T10:00:00Z',
  },
  {
    id: 'audit_02',
    adminId: 'admin_root_abbas',
    adminEmail: 'abbasbashar867@gmail.com',
    adminName: 'عباس بشار',
    action: 'اعتماد شحن محفظة مالية',
    targetCollection: 'deposits',
    targetId: 'dep_req_01',
    previousValueSummary: 'status: pending',
    newValueSummary: 'status: approved (500,000 IQD)',
    reason: 'مطابقة إشعار زين كاش المركزي',
    timestamp: '2026-11-01T11:00:00Z',
  },
];

// Helper to load or initialize clean production state (no demo data)
const STORAGE_KEY = 'mohimtak_platform_state_prod_v1';

export function getInitialState(): PlatformState {
  const cleanState: PlatformState = {
    currentUser: null,
    users: [],
    companies: [],
    marketers: [],
    admins: [ROOT_ADMIN],
    wallets: {
      admin_root_abbas: {
        accountId: 'admin_root_abbas',
        accountRole: 'admin',
        availableBalance: 0,
        pendingBalance: 0,
        totalDeposited: 0,
        totalWithdrawn: 0,
        currency: 'IQD',
        updatedAt: new Date().toISOString(),
      },
    },
    ledgerAccounts: CHART_OF_ACCOUNTS,
    ledgerTransactions: [],
    campaigns: [],
    tasks: [],
    submissions: [],
    deposits: [],
    withdrawals: [],
    referrals: [],
    commissions: [],
    notifications: [],
    supportTickets: [],
    disputes: [],
    auditLogs: [],
    cardRequests: [],
    settings: INITIAL_SETTINGS,
  };

  if (typeof window === 'undefined') {
    return cleanState;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Failed to parse stored platform state:', err);
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanState));
  } catch (e) {
    // ignore
  }

  return cleanState;
}

export function saveStateToStorage(state: PlatformState) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to persist state:', err);
  }
}
