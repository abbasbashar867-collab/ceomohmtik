export type Language = 'ar' | 'en' | 'ku';

export interface Translations {
  appName: string;
  tagline: string;
  // Nav
  home: string;
  exploreTasks: string;
  campaigns: string;
  aboutUs: string;
  howItWorks: string;
  faq: string;
  contact: string;
  login: string;
  register: string;
  dashboard: string;
  logout: string;
  // Roles
  roleUser: string;
  roleCompany: string;
  roleMarketer: string;
  roleAdmin: string;
  // Statuses
  statusPending: string;
  statusApproved: string;
  statusRejected: string;
  statusSuspended: string;
  statusBanned: string;
  statusUnderReview: string;
  statusCompleted: string;
  // Wallet
  walletTitle: string;
  availableBalance: string;
  pendingBalance: string;
  totalEarnings: string;
  totalWithdrawn: string;
  totalDeposited: string;
  depositFunds: string;
  withdrawFunds: string;
  iqd: string;
  // Actions
  submit: string;
  cancel: string;
  confirm: string;
  details: string;
  filter: string;
  search: string;
  all: string;
  back: string;
  saveChanges: string;
  viewReceipt: string;
}

export const translations: Record<Language, Translations> = {
  ar: {
    appName: 'MOHIMTAK | مهمتك',
    tagline: 'المنصة العراقية الأولى لربط الأعمال والمهام الرقمية والمحافظ المالية',
    home: 'الرئيسية',
    exploreTasks: 'استكشاف المهام',
    campaigns: 'الحملات التسويقية',
    aboutUs: 'من نحن',
    howItWorks: 'كيف تعمل المنصة',
    faq: 'الأسئلة الشائعة',
    contact: 'الدعم والمساعدة',
    login: 'تسجيل الدخول',
    register: 'إنشاء حساب جديد',
    dashboard: 'لوحة التحكم',
    logout: 'تسجيل الخروج',
    roleUser: 'منفذ مهام (مستخدم)',
    roleCompany: 'شركة / صاحب عمل',
    roleMarketer: 'مسوق وشريك',
    roleAdmin: 'الإدارة المركزية',
    statusPending: 'بانتظار الموافقة',
    statusApproved: 'معتمد ونشط',
    statusRejected: 'مرفوض',
    statusSuspended: 'موقوف مؤقتاً',
    statusBanned: 'محظور',
    statusUnderReview: 'قيد المراجعة',
    statusCompleted: 'مكتمل بنجاح',
    walletTitle: 'المحفظة المالية والمدفوعات',
    availableBalance: 'الرصيد المتاح للسحب',
    pendingBalance: 'الأرباح المعلقة',
    totalEarnings: 'إجمالي الأرباح المكتسبة',
    totalWithdrawn: 'إجمالي المسحوبات',
    totalDeposited: 'إجمالي الإيداعات',
    depositFunds: 'شحن المحفظة',
    withdrawFunds: 'طلب سحب أرباح',
    iqd: 'د.ع',
    submit: 'إرسال',
    cancel: 'إلغاء',
    confirm: 'تأكيد العملية',
    details: 'عرض التفاصيل',
    filter: 'تصفية',
    search: 'بحث...',
    all: 'الكل',
    back: 'رجوع',
    saveChanges: 'حفظ التعديلات',
    viewReceipt: 'عرض الإيصال',
  },
  en: {
    appName: 'MOHIMTAK',
    tagline: 'Iraq\'s Leading Unified Platform for Digital Tasks, Business Campaigns & FinTech Wallets',
    home: 'Home',
    exploreTasks: 'Explore Tasks',
    campaigns: 'Campaigns',
    aboutUs: 'About Us',
    howItWorks: 'How It Works',
    faq: 'FAQ',
    contact: 'Support',
    login: 'Sign In',
    register: 'Create Account',
    dashboard: 'Dashboard',
    logout: 'Sign Out',
    roleUser: 'Task Performer',
    roleCompany: 'Company / Business',
    roleMarketer: 'Affiliate Marketer',
    roleAdmin: 'Central Admin',
    statusPending: 'Pending Approval',
    statusApproved: 'Approved & Active',
    statusRejected: 'Rejected',
    statusSuspended: 'Suspended',
    statusBanned: 'Banned',
    statusUnderReview: 'Under Review',
    statusCompleted: 'Completed',
    walletTitle: 'Financial Wallet & Payouts',
    availableBalance: 'Available Balance',
    pendingBalance: 'Pending Rewards',
    totalEarnings: 'Total Earnings',
    totalWithdrawn: 'Total Withdrawn',
    totalDeposited: 'Total Deposited',
    depositFunds: 'Deposit Funds',
    withdrawFunds: 'Withdraw Funds',
    iqd: 'IQD',
    submit: 'Submit',
    cancel: 'Cancel',
    confirm: 'Confirm Operation',
    details: 'View Details',
    filter: 'Filter',
    search: 'Search...',
    all: 'All',
    back: 'Back',
    saveChanges: 'Save Changes',
    viewReceipt: 'View Receipt',
  },
  ku: {
    appName: 'MOHIMTAK | موهیمتەک',
    tagline: 'یەکەم پلاتفۆرمی عێراقی بۆ بەستنەوەی کارە دیجیتاڵییەکان، کەمپینەکان و جزدانە داراییەکان',
    home: 'سەرەکی',
    exploreTasks: 'گەڕان بەدوای ئەرکەکان',
    campaigns: 'کەمپینەکان',
    aboutUs: 'دەربارە',
    howItWorks: 'چۆن کار دەکات',
    faq: 'پرسیارە باوەکان',
    contact: 'پشتیوانی',
    login: 'چوونەژوورەوە',
    register: 'درووستکردنی هەژمار',
    dashboard: 'داشبۆرد',
    logout: 'چوونەدەرەوە',
    roleUser: 'جێبەجێکاری ئەرک (بەکارهێنەر)',
    roleCompany: 'کۆمپانیا / خاوەن کار',
    roleMarketer: 'بازاڕگەڕ و هاوبەش',
    roleAdmin: 'بەڕێوەبەرایەتی ناوەندی',
    statusPending: 'چاوەڕوانی پەسەندکردن',
    statusApproved: 'پەسەندکراو و چالاک',
    statusRejected: 'ڕەتکراوەتەوە',
    statusSuspended: 'ڕاگیراوی کاتی',
    statusBanned: 'بلۆککراو',
    statusUnderReview: 'لەژێر پێداچوونەوەدایە',
    statusCompleted: 'تەواوبوو بە سەرکەوتوویی',
    walletTitle: 'جزدانی دارایی و پارەدان',
    availableBalance: 'باڵانسی بەردەست بۆ ڕاکێشان',
    pendingBalance: 'قازانجی هەڵپەسێردراو',
    totalEarnings: 'کۆی گشتی قازانجەکان',
    totalWithdrawn: 'کۆی گشتی ڕاکێشراو',
    totalDeposited: 'کۆی گشتی داخڵکراو',
    depositFunds: 'پڕکردنەوەی جزدان',
    withdrawFunds: 'داواکاری ڕاکێشانی پارە',
    iqd: 'د.ع',
    submit: 'ناردن',
    cancel: 'هەڵوەشاندنەوە',
    confirm: 'پشتڕاستکردنەوە',
    details: 'بینینی وردەکارییەکان',
    filter: 'فلتەرکردن',
    search: 'گەڕان...',
    all: 'هەموو',
    back: 'گەڕانەوە',
    saveChanges: 'پاشەکەوتکردنی گۆڕانکارییەکان',
    viewReceipt: 'بینینی پسوولە',
  },
};
