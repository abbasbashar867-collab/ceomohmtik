'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  UserProfile,
  CompanyProfile,
  MarketerProfile,
  AdminProfile,
  UserRole,
  AccountStatus,
  Wallet,
  Campaign,
  Task,
  TaskSubmission,
  DepositRequest,
  WithdrawalRequest,
  LedgerAccount,
  LedgerTransaction,
  NotificationItem,
  SupportTicket,
  DisputeRecord,
  AuditLogEntry,
  PlatformSettings,
  CardTier,
  MembershipCard,
} from '@/types';
import {
  CARD_TIERS,
  generateMembershipNumber,
  isCardActive,
  canExecuteTaskWithCard,
} from '@/lib/cards';
import {
  PlatformState,
  getInitialState,
  saveStateToStorage,
  ROOT_ADMIN,
} from '@/lib/store';
import {
  CHART_OF_ACCOUNTS,
  createDepositApprovalTransaction,
  createCampaignEscrowHoldTransaction,
  createTaskCompletionPayoutTransaction,
  createWithdrawalHoldTransaction,
  createWithdrawalSettlementTransaction,
  createWithdrawalRefundTransaction,
  createReversalTransaction,
} from '@/lib/ledger';
import { Language, translations, Translations } from '@/lib/i18n';
import { syncStateToFirestore, subscribeToFirestoreState } from '@/lib/firestore-sync';

interface PlatformContextType {
  state: PlatformState;
  currentUser: UserProfile | CompanyProfile | MarketerProfile | AdminProfile | null;
  currentRole: UserRole | 'guest';
  isApproved: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  isRTL: boolean;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;

  // Authentication & Session
  loginAs: (email: string) => boolean;
  logout: () => void;
  switchAccountForDemo: (role: UserRole) => void;
  registerAccount: (payload: {
    fullName: string;
    email: string;
    phone: string;
    role: UserRole;
    companyName?: string;
    businessDescription?: string;
    responsiblePerson?: string;
    referralCodeUsed?: string;
    kycDocuments?: {
      frontIdImage: string;
      residenceCardImage: string;
    };
  }) => { success: boolean; message: string };

  // Account Management (Admin)
  approveAccount: (id: string, role: UserRole) => void;
  rejectAccount: (id: string, role: UserRole, reason: string) => void;
  suspendAccount: (id: string, role: UserRole, reason: string) => void;
  banAccount: (id: string, role: UserRole, reason: string) => void;

  // Campaigns & Tasks
  createCampaign: (payload: Partial<Campaign>) => { success: boolean; message: string; campaignId?: string };
  approveCampaign: (campaignId: string) => void;
  rejectCampaign: (campaignId: string, reason: string) => void;
  createTask: (payload: Partial<Task>) => { success: boolean; message: string; taskId?: string };
  approveTask: (taskId: string) => void;
  rejectTask: (taskId: string, reason: string) => void;

  // Task Submissions & Review
  submitTaskProof: (taskId: string, payload: {
    proofText: string;
    proofImageUrl?: string;
    proofLink?: string;
  }) => { success: boolean; message: string };
  reviewSubmission: (submissionId: string, decision: 'approved' | 'rejected', reason?: string) => void;

  // Financial Wallets & Double-Entry Ledger
  getUserWallet: (accountId: string) => Wallet;
  requestDeposit: (amount: number, paymentMethod: string, reference?: string, proofUrl?: string) => { success: boolean; message: string };
  approveDeposit: (depositId: string) => void;
  rejectDeposit: (depositId: string, reason: string) => void;
  requestWithdrawal: (amount: number, payoutMethod: string, recipientNumber: string, recipientName: string) => { success: boolean; message: string };
  settleWithdrawal: (withdrawalId: string, payoutReference: string, receiptUrl?: string) => void;
  rejectWithdrawal: (withdrawalId: string, reason: string) => void;
  reverseTransaction: (transactionId: string, reason: string) => void;

  // Tickets & Disputes
  createSupportTicket: (subject: string, category: SupportTicket['category'], message: string) => void;
  replySupportTicket: (ticketId: string, message: string) => void;
  raiseDispute: (submissionId: string, reason: string, evidenceText: string) => void;
  resolveDispute: (disputeId: string, decision: DisputeRecord['status'], notes: string) => void;

  // Notifications
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;

  // Settings
  updatePlatformSettings: (settings: Partial<PlatformSettings>) => void;

  // Membership Cards & Admin Balance Control
  requestCardPurchase: (tier: Exclude<CardTier, 'none'>) => { success: boolean; message: string; requestId?: string };
  approveCardPurchase: (requestId: string, expiresAt: string) => void;
  rejectCardPurchase: (requestId: string, reason: string) => void;
  adminUpdateCard: (accountId: string, role: UserRole, tier: CardTier, status: MembershipCard['status'], expiresAt?: string) => void;
  adminAdjustWalletBalance: (accountId: string, amount: number, direction: 'credit' | 'debit', reason: string) => { success: boolean; message: string };
}

const PlatformContext = createContext<PlatformContextType | undefined>(undefined);

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PlatformState>(getInitialState);
  const [language, setLanguageState] = useState<Language>('ar');
  const [theme, setThemeState] = useState<'light' | 'dark'>('light');

  // Load state and preferences on mount
  useEffect(() => {
    const loadedState = getInitialState();
    setState(loadedState);

    const savedLang = localStorage.getItem('mohimtak_lang') as Language;
    if (savedLang && (savedLang === 'ar' || savedLang === 'en' || savedLang === 'ku')) {
      setLanguageState(savedLang);
    }

    const savedTheme = localStorage.getItem('mohimtak_theme') as 'light' | 'dark';
    if (savedTheme === 'dark' || savedTheme === 'light') {
      setThemeState(savedTheme);
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }

    // Subscribe to real-time Cloud Firestore updates across all devices
    const unsubscribe = subscribeToFirestoreState((remoteState) => {
      setState((prev) => {
        const merged: PlatformState = {
          ...prev,
          ...remoteState,
          currentUser: prev.currentUser,
        };
        saveStateToStorage(merged);
        return merged;
      });
    });

    return () => unsubscribe();
  }, []);

  // Sync state to local storage and Cloud Firestore whenever updated
  const updateAndSaveState = (updater: (prev: PlatformState) => PlatformState) => {
    setState((prev) => {
      const next = updater(prev);
      saveStateToStorage(next);
      syncStateToFirestore(next);
      return next;
    });
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('mohimtak_lang', lang);
  };

  const setTheme = (newTheme: 'light' | 'dark') => {
    setThemeState(newTheme);
    localStorage.setItem('mohimtak_theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const isRTL = language === 'ar' || language === 'ku';
  const t = translations[language];

  const currentUser = state.currentUser;
  const currentRole: UserRole | 'guest' = currentUser ? currentUser.role : 'guest';
  const isApproved = currentUser ? currentUser.status === 'approved' : false;

  const getUserWallet = (accountId: string): Wallet => {
    if (state.wallets[accountId]) {
      return state.wallets[accountId];
    }
    // Return a default zero wallet if not found
    return {
      accountId,
      accountRole: 'user',
      availableBalance: 0,
      pendingBalance: 0,
      totalDeposited: 0,
      totalWithdrawn: 0,
      currency: 'IQD',
      updatedAt: new Date().toISOString(),
    };
  };

  // Helper to append notification
  const addNotification = (
    recipientId: string,
    recipientRole: UserRole,
    type: NotificationItem['type'],
    titleAr: string,
    titleEn: string,
    messageAr: string,
    messageEn: string,
    relatedEntityId?: string
  ) => {
    const notif: NotificationItem = {
      id: `notif_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      recipientId,
      recipientRole,
      title: language === 'en' ? titleEn : titleAr,
      titleAr,
      message: language === 'en' ? messageEn : messageAr,
      messageAr,
      type,
      relatedEntityId,
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    return notif;
  };

  // Helper to record audit log
  const recordAudit = (
    action: string,
    targetCollection: string,
    targetId: string,
    previousSummary: string,
    newSummary: string,
    reason: string
  ): AuditLogEntry => {
    return {
      id: `audit_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      adminId: currentUser?.id || 'admin_root_abbas',
      adminEmail: currentUser?.email || 'abbasbashar867@gmail.com',
      adminName: currentUser?.fullName || 'عباس بشار (المدير)',
      action,
      targetCollection,
      targetId,
      previousValueSummary: previousSummary,
      newValueSummary: newSummary,
      reason,
      timestamp: new Date().toISOString(),
    };
  };

  // Authentication: Login as an existing user / admin
  const loginAs = (email: string): boolean => {
    const cleanEmail = email.trim().toLowerCase();

    // Check Root Admin
    if (cleanEmail === 'abbasbashar867@gmail.com') {
      updateAndSaveState((prev) => ({
        ...prev,
        currentUser: ROOT_ADMIN,
      }));
      return true;
    }

    // Check Users
    const foundUser = state.users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (foundUser) {
      updateAndSaveState((prev) => ({ ...prev, currentUser: foundUser }));
      return true;
    }

    // Check Companies
    const foundCompany = state.companies.find((c) => c.email.toLowerCase() === cleanEmail);
    if (foundCompany) {
      updateAndSaveState((prev) => ({ ...prev, currentUser: foundCompany }));
      return true;
    }

    // Check Marketers
    const foundMarketer = state.marketers.find((m) => m.email.toLowerCase() === cleanEmail);
    if (foundMarketer) {
      updateAndSaveState((prev) => ({ ...prev, currentUser: foundMarketer }));
      return true;
    }

    return false;
  };

  const logout = () => {
    updateAndSaveState((prev) => ({
      ...prev,
      currentUser: null,
    }));
  };

  // Switch account quickly for demonstration and testing of all four roles
  const switchAccountForDemo = (role: UserRole) => {
    if (role === 'admin') {
      loginAs('abbasbashar867@gmail.com');
    } else if (role === 'company') {
      loginAs('rafidain_tech@mohimtak.iq');
    } else if (role === 'marketer') {
      loginAs('ali_marketing@mohimtak.iq');
    } else {
      loginAs('ahmed@mohimtak.iq');
    }
  };

  // Register New Account
  const registerAccount = (payload: {
    fullName: string;
    email: string;
    phone: string;
    role: UserRole;
    companyName?: string;
    businessDescription?: string;
    responsiblePerson?: string;
    referralCodeUsed?: string;
    kycDocuments?: {
      frontIdImage: string;
      residenceCardImage: string;
    };
  }) => {
    const cleanEmail = payload.email.trim().toLowerCase();
    
    // Check if email is admin email
    if (cleanEmail === 'abbasbashar867@gmail.com') {
      return {
        success: false,
        message: 'هذا البريد مخصص للإدارة المركزية ولا يمكن التسجيل به كحساب عام.',
      };
    }

    // Check existing
    const exists =
      state.users.some((u) => u.email.toLowerCase() === cleanEmail) ||
      state.companies.some((c) => c.email.toLowerCase() === cleanEmail) ||
      state.marketers.some((m) => m.email.toLowerCase() === cleanEmail);

    if (exists) {
      return { success: false, message: 'البريد الإلكتروني مسجل مسبقاً في المنصة.' };
    }

    const now = new Date().toISOString();
    const id = `${payload.role}_${Date.now()}`;

    // Create empty wallet
    const newWallet: Wallet = {
      accountId: id,
      accountRole: payload.role,
      availableBalance: 0,
      pendingBalance: 0,
      totalDeposited: 0,
      totalWithdrawn: 0,
      currency: 'IQD',
      updatedAt: now,
    };

    let newAccount: UserProfile | CompanyProfile | MarketerProfile;
    const initialCard: MembershipCard = {
      tier: 'none',
      membershipNumber: generateMembershipNumber(),
      status: 'none',
    };

    if (payload.role === 'company') {
      newAccount = {
        id,
        email: cleanEmail,
        fullName: payload.responsiblePerson || payload.fullName,
        phone: payload.phone,
        role: 'company',
        status: 'pending', // Pending Admin Approval
        isVerified: false,
        companyName: payload.companyName || payload.fullName,
        responsiblePerson: payload.responsiblePerson || payload.fullName,
        address: 'العراق',
        businessDescription: payload.businessDescription || '',
        verificationDocuments: [],
        kycDocuments: payload.kycDocuments,
        card: initialCard,
        totalCampaignsCreated: 0,
        totalSpentIQD: 0,
        createdAt: now,
        updatedAt: now,
      };
    } else if (payload.role === 'marketer') {
      const code = `IQ-MKT${Math.floor(1000 + Math.random() * 9000)}`;
      newAccount = {
        id,
        email: cleanEmail,
        fullName: payload.fullName,
        phone: payload.phone,
        role: 'marketer',
        status: 'pending', // Pending Admin Approval
        isVerified: false,
        referralCode: code,
        referralLink: `https://mohimtak.iq/register?ref=${code}`,
        totalReferredCount: 0,
        activeReferredCount: 0,
        earnedCommissionsIQD: 0,
        pendingCommissionsIQD: 0,
        paidCommissionsIQD: 0,
        commissionRatePercent: state.settings.defaultMarketerCommissionPercent,
        kycDocuments: payload.kycDocuments,
        card: initialCard,
        createdAt: now,
        updatedAt: now,
      };
    } else {
      const code = `IQ-U${Math.floor(1000 + Math.random() * 9000)}`;
      newAccount = {
        id,
        email: cleanEmail,
        fullName: payload.fullName,
        phone: payload.phone,
        role: 'user',
        status: 'pending', // Pending Admin Approval
        isVerified: false,
        completedTasksCount: 0,
        underReviewTasksCount: 0,
        referralCode: code,
        referralCodeUsed: payload.referralCodeUsed,
        kycDocuments: payload.kycDocuments,
        card: initialCard,
        createdAt: now,
        updatedAt: now,
      };
    }

    // Notify Admin
    const adminNotif = addNotification(
      'admin_root_abbas',
      'admin',
      'account_registered',
      `تسجيل حساب جديد (${payload.fullName})`,
      `New account registration (${payload.fullName})`,
      `قام ${payload.fullName} بالتسجيل كـ (${payload.role}) والحساب بانتظار مراجعتكم وتفعيله.`,
      `New registration by ${payload.fullName} as ${payload.role}. Pending admin approval.`,
      id
    );

    updateAndSaveState((prev) => {
      const updatedUsers = payload.role === 'user' ? [...prev.users, newAccount as UserProfile] : prev.users;
      const updatedCompanies = payload.role === 'company' ? [...prev.companies, newAccount as CompanyProfile] : prev.companies;
      const updatedMarketers = payload.role === 'marketer' ? [...prev.marketers, newAccount as MarketerProfile] : prev.marketers;

      return {
        ...prev,
        users: updatedUsers,
        companies: updatedCompanies,
        marketers: updatedMarketers,
        wallets: { ...prev.wallets, [id]: newWallet },
        currentUser: newAccount, // logged in with pending status
        notifications: [adminNotif, ...prev.notifications],
      };
    });

    return {
      success: true,
      message: 'تم إنشاء الحساب بنجاح! حسابك حالياً قيد المراجعة الإدارية وسوف يتم تفعيله قريباً.',
    };
  };

  // Admin Account Approval
  const approveAccount = (id: string, role: UserRole) => {
    updateAndSaveState((prev) => {
      let updatedUser = prev.currentUser;
      const now = new Date().toISOString();

      const audit = recordAudit(
        'الموافقة على الحساب وتفعيله',
        role === 'company' ? 'companies' : role === 'marketer' ? 'marketers' : 'users',
        id,
        'status: pending',
        'status: approved, isVerified: true',
        'تم تدقيق البيانات والموافقة من الإدارة'
      );

      const notif = addNotification(
        id,
        role,
        'account_approved',
        'تمت الموافقة على حسابك بنجاح!',
        'Account approved successfully!',
        'مرحباً بك في مهمتك! تمت مراجعة حسابك وتفعيله بالكامل، يمكنك الآن الاستفادة من جميع الميزات.',
        'Welcome to MOHIMTAK! Your account has been reviewed and approved.'
      );

      const updatedUsers = prev.users.map((u) => (u.id === id ? { ...u, status: 'approved' as const, isVerified: true, updatedAt: now } : u));
      const updatedCompanies = prev.companies.map((c) => (c.id === id ? { ...c, status: 'approved' as const, isVerified: true, updatedAt: now } : c));
      const updatedMarketers = prev.marketers.map((m) => (m.id === id ? { ...m, status: 'approved' as const, isVerified: true, updatedAt: now } : m));

      if (updatedUser?.id === id) {
        updatedUser = { ...updatedUser, status: 'approved', isVerified: true };
      }

      return {
        ...prev,
        currentUser: updatedUser,
        users: updatedUsers,
        companies: updatedCompanies,
        marketers: updatedMarketers,
        auditLogs: [audit, ...prev.auditLogs],
        notifications: [notif, ...prev.notifications],
      };
    });
  };

  const rejectAccount = (id: string, role: UserRole, reason: string) => {
    updateAndSaveState((prev) => {
      const now = new Date().toISOString();
      const audit = recordAudit('رفض الحساب', role, id, 'status: pending', `status: rejected`, reason);
      const notif = addNotification(
        id,
        role,
        'account_rejected',
        'تم رفض طلب الحساب',
        'Account Application Rejected',
        `نعتذر، تم رفض طلب تفعيل الحساب للسبب التالي: ${reason}`,
        `Your account application was rejected. Reason: ${reason}`
      );

      return {
        ...prev,
        users: prev.users.map((u) => (u.id === id ? { ...u, status: 'rejected' as const, statusReason: reason, updatedAt: now } : u)),
        companies: prev.companies.map((c) => (c.id === id ? { ...c, status: 'rejected' as const, statusReason: reason, updatedAt: now } : c)),
        marketers: prev.marketers.map((m) => (m.id === id ? { ...m, status: 'rejected' as const, statusReason: reason, updatedAt: now } : m)),
        auditLogs: [audit, ...prev.auditLogs],
        notifications: [notif, ...prev.notifications],
      };
    });
  };

  const suspendAccount = (id: string, role: UserRole, reason: string) => {
    updateAndSaveState((prev) => {
      const now = new Date().toISOString();
      const audit = recordAudit('تعليق الحساب مؤقتاً', role, id, 'status: approved', 'status: suspended', reason);
      return {
        ...prev,
        users: prev.users.map((u) => (u.id === id ? { ...u, status: 'suspended' as const, statusReason: reason, updatedAt: now } : u)),
        companies: prev.companies.map((c) => (c.id === id ? { ...c, status: 'suspended' as const, statusReason: reason, updatedAt: now } : c)),
        marketers: prev.marketers.map((m) => (m.id === id ? { ...m, status: 'suspended' as const, statusReason: reason, updatedAt: now } : m)),
        auditLogs: [audit, ...prev.auditLogs],
      };
    });
  };

  const banAccount = (id: string, role: UserRole, reason: string) => {
    updateAndSaveState((prev) => {
      const now = new Date().toISOString();
      const audit = recordAudit('حظر الحساب نهائياً', role, id, 'status: active', 'status: banned', reason);
      return {
        ...prev,
        users: prev.users.map((u) => (u.id === id ? { ...u, status: 'banned' as const, statusReason: reason, updatedAt: now } : u)),
        companies: prev.companies.map((c) => (c.id === id ? { ...c, status: 'banned' as const, statusReason: reason, updatedAt: now } : c)),
        marketers: prev.marketers.map((m) => (m.id === id ? { ...m, status: 'banned' as const, statusReason: reason, updatedAt: now } : m)),
        auditLogs: [audit, ...prev.auditLogs],
      };
    });
  };

  // Campaigns
  const createCampaign = (payload: Partial<Campaign>) => {
    if (!currentUser || currentUser.role !== 'company') {
      return { success: false, message: 'إنشاء الحملات مخصص للشركات المعتمدة فقط.' };
    }

    if (currentUser.status !== 'approved') {
      return { success: false, message: 'حساب شركتكم بانتظار الموافقة الإدارية قبل بدء الحملات.' };
    }

    if (!isCardActive(currentUser.card)) {
      return { success: false, message: 'لا يمكن للشركة إطلاق حملة بدون بطاقة عضوية فعالة. يرجى شراء وتفعيل بطاقة من قسم البطاقات.' };
    }

    const companyWallet = getUserWallet(currentUser.id);
    const totalBudget = payload.totalBudgetIQD || 0;

    if (companyWallet.availableBalance < totalBudget) {
      return {
        success: false,
        message: `رصيد المحفظة غير كافٍ. الميزانية المطلوبة: ${totalBudget.toLocaleString()} د.ع، الرصيد المتاح: ${companyWallet.availableBalance.toLocaleString()} د.ع. يرجى شحن المحفظة أولاً.`,
      };
    }

    const campaignId = `camp_${Date.now()}`;
    const now = new Date().toISOString();

    const newCampaign: Campaign = {
      id: campaignId,
      companyId: currentUser.id,
      companyName: (currentUser as CompanyProfile).companyName || currentUser.fullName,
      title: payload.title || 'حملة جديدة',
      description: payload.description || '',
      targetObjective: payload.targetObjective || '',
      totalBudgetIQD: totalBudget,
      spentBudgetIQD: 0,
      rewardPerParticipantIQD: payload.rewardPerParticipantIQD || 1000,
      targetParticipantsCount: payload.targetParticipantsCount || Math.floor(totalBudget / (payload.rewardPerParticipantIQD || 1000)),
      currentParticipantsCount: 0,
      completedParticipantsCount: 0,
      startDate: payload.startDate || now,
      endDate: payload.endDate || now,
      eligibilityConditions: payload.eligibilityConditions || [],
      status: 'active', // or pending_approval based on rules
      requiresAdminApproval: false,
      createdAt: now,
      updatedAt: now,
    };

    // Execute double-entry escrow hold
    const holdTx = createCampaignEscrowHoldTransaction(newCampaign, companyWallet);

    updateAndSaveState((prev) => {
      const updatedWallet: Wallet = {
        ...companyWallet,
        availableBalance: companyWallet.availableBalance - totalBudget,
        updatedAt: now,
      };

      return {
        ...prev,
        campaigns: [newCampaign, ...prev.campaigns],
        wallets: { ...prev.wallets, [currentUser.id]: updatedWallet },
        ledgerTransactions: [holdTx, ...prev.ledgerTransactions],
      };
    });

    return {
      success: true,
      message: 'تم إنشاء الحملة بنجاح وحجز ميزانيتها في الضمان المالي!',
      campaignId,
    };
  };

  const approveCampaign = (campaignId: string) => {
    updateAndSaveState((prev) => ({
      ...prev,
      campaigns: prev.campaigns.map((c) => (c.id === campaignId ? { ...c, status: 'active' as const } : c)),
    }));
  };

  const rejectCampaign = (campaignId: string, reason: string) => {
    updateAndSaveState((prev) => ({
      ...prev,
      campaigns: prev.campaigns.map((c) => (c.id === campaignId ? { ...c, status: 'rejected' as const, adminReviewNote: reason } : c)),
    }));
  };

  // Tasks
  const createTask = (payload: Partial<Task>) => {
    if (!currentUser || currentUser.role !== 'company') {
      return { success: false, message: 'إنشاء المهام مخصص للشركات المعتمدة فقط.' };
    }

    if (!isCardActive(currentUser.card)) {
      return { success: false, message: 'لا يمكن للشركة نشر مهمة بدون بطاقة عضوية فعالة. يرجى شراء بطاقة من قسم البطاقات.' };
    }

    const taskId = `task_${Date.now()}`;
    const now = new Date().toISOString();

    const newTask: Task = {
      id: taskId,
      campaignId: payload.campaignId,
      companyId: currentUser.id,
      companyName: (currentUser as CompanyProfile).companyName || currentUser.fullName,
      title: payload.title || 'مهمة جديدة',
      description: payload.description || '',
      taskType: payload.taskType || 'custom',
      instructions: payload.instructions || [],
      conditions: payload.conditions || [],
      rewardIQD: payload.rewardIQD || 1000,
      totalSeats: payload.totalSeats || 50,
      availableSeats: payload.totalSeats || 50,
      completedSeats: 0,
      startDate: payload.startDate || now,
      endDate: payload.endDate || now,
      proofType: payload.proofType || 'screenshot',
      proofInstructions: payload.proofInstructions || 'ارفع لقطة شاشة لإثبات التنفيذ',
      status: 'active',
      requiredCardTier: payload.requiredCardTier || currentUser.card?.tier || 'standard',
      requiresAdminApproval: false,
      createdAt: now,
      updatedAt: now,
    };

    updateAndSaveState((prev) => ({
      ...prev,
      tasks: [newTask, ...prev.tasks],
    }));

    return { success: true, message: 'تم نشر المهمة بنجاح وأصبحت متاحة للمستخدمين!', taskId };
  };

  const approveTask = (taskId: string) => {
    updateAndSaveState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, status: 'active' as const } : t)),
    }));
  };

  const rejectTask = (taskId: string, reason: string) => {
    updateAndSaveState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, status: 'rejected' as const, adminReviewNote: reason } : t)),
    }));
  };

  // Submit Task Proof
  const submitTaskProof = (taskId: string, payload: {
    proofText: string;
    proofImageUrl?: string;
    proofLink?: string;
  }) => {
    if (!currentUser || currentUser.role !== 'user') {
      return { success: false, message: 'تنفيذ المهام متاح لحسابات المستخدمين المعتمدين فقط.' };
    }

    if (currentUser.status !== 'approved') {
      return { success: false, message: 'حسابك بانتظار الموافقة الإدارية قبل الاشتراك في المهام.' };
    }

    const task = state.tasks.find((t) => t.id === taskId);
    if (!task) {
      return { success: false, message: 'المهمة غير موجودة.' };
    }

    const cardCheck = canExecuteTaskWithCard(currentUser.card, task.requiredCardTier || 'standard');
    if (!cardCheck.allowed) {
      return { success: false, message: cardCheck.reason || 'يتطلب تنفيذ هذه المهمة بطاقة عضوية مناسبة.' };
    }

    if (task.availableSeats <= 0) {
      return { success: false, message: 'عذراً، اكتمل عدد المقاعد المتاحة لهذه المهمة.' };
    }

    // Check if user already submitted for this task
    const existing = state.submissions.find(
      (s) => s.taskId === taskId && s.userId === currentUser.id && s.status !== 'rejected'
    );
    if (existing) {
      return { success: false, message: 'لقد قمت بإرسال إثبات لهذه المهمة مسبقاً.' };
    }

    const submissionId = `sub_${Date.now()}`;
    const now = new Date().toISOString();

    const submission: TaskSubmission = {
      id: submissionId,
      taskId: task.id,
      taskTitle: task.title,
      campaignId: task.campaignId,
      companyId: task.companyId,
      companyName: task.companyName,
      userId: currentUser.id,
      userName: currentUser.fullName,
      userEmail: currentUser.email,
      rewardIQD: task.rewardIQD,
      proofImageUrl: payload.proofImageUrl,
      proofLink: payload.proofLink,
      proofText: payload.proofText,
      status: 'under_review',
      resubmissionAttemptsLeft: 3,
      createdAt: now,
      updatedAt: now,
    };

    // Notify Company & Admin
    const companyNotif = addNotification(
      task.companyId,
      'company',
      'submission_received',
      `إثبات جديد للمهمة: ${task.title}`,
      `New submission for task: ${task.title}`,
      `قام المستخدم ${currentUser.fullName} برفع إثبات تنفيذ للمهمة وهو بانتظار مراجعتكم.`,
      `User ${currentUser.fullName} submitted proof for task ${task.title}.`,
      submissionId
    );

    updateAndSaveState((prev) => {
      // Decrement available seat
      const updatedTasks = prev.tasks.map((t) =>
        t.id === taskId ? { ...t, availableSeats: Math.max(0, t.availableSeats - 1) } : t
      );

      // Increment user under review count and pending balance in wallet
      const userWallet = prev.wallets[currentUser.id] || {
        accountId: currentUser.id,
        accountRole: 'user',
        availableBalance: 0,
        pendingBalance: 0,
        totalDeposited: 0,
        totalWithdrawn: 0,
        currency: 'IQD',
        updatedAt: now,
      };

      const updatedUserWallet: Wallet = {
        ...userWallet,
        pendingBalance: userWallet.pendingBalance + task.rewardIQD,
        updatedAt: now,
      };

      const updatedUsers = prev.users.map((u) =>
        u.id === currentUser.id ? { ...u, underReviewTasksCount: u.underReviewTasksCount + 1 } : u
      );

      return {
        ...prev,
        submissions: [submission, ...prev.submissions],
        tasks: updatedTasks,
        users: updatedUsers,
        wallets: { ...prev.wallets, [currentUser.id]: updatedUserWallet },
        notifications: [companyNotif, ...prev.notifications],
      };
    });

    return {
      success: true,
      message: 'تم إرسال إثبات التنفيذ بنجاح! سيتم فحص الإثبات وقبول المكافأة فور الاعتماد.',
    };
  };

  // Review Submission (Approve / Reject)
  const reviewSubmission = (submissionId: string, decision: 'approved' | 'rejected', reason?: string) => {
    const submission = state.submissions.find((s) => s.id === submissionId);
    if (!submission) return;

    const now = new Date().toISOString();
    const reviewerId = currentUser?.id || 'admin_root';
    const reviewerEmail = currentUser?.email || 'admin@mohimtak.iq';

    if (decision === 'approved') {
      // Execute double-entry payout transaction
      const { transaction, userReward, marketerCommission } = createTaskCompletionPayoutTransaction(
        submission,
        state.settings.defaultMarketerCommissionPercent,
        reviewerId,
        reviewerEmail
      );

      // Customer receives full 100% of userReward (platform fee is charged to company)
      const finalUserCredit = userReward;

      // User Wallet
      const userWallet = state.wallets[submission.userId] || {
        accountId: submission.userId,
        accountRole: 'user',
        availableBalance: 0,
        pendingBalance: 0,
        totalDeposited: 0,
        totalWithdrawn: 0,
        currency: 'IQD',
        updatedAt: now,
      };

      const updatedUserWallet: Wallet = {
        ...userWallet,
        availableBalance: userWallet.availableBalance + finalUserCredit,
        pendingBalance: Math.max(0, userWallet.pendingBalance - userReward),
        updatedAt: now,
      };

      // Smart automatic deduction from Company wallet
      const companyWallet = state.wallets[submission.companyId];
      const updatedCompanyWallet: Wallet | undefined = companyWallet
        ? {
            ...companyWallet,
            availableBalance: Math.max(0, companyWallet.availableBalance - userReward),
            updatedAt: now,
          }
        : undefined;

      // Notify User
      const userNotif = addNotification(
        submission.userId,
        'user',
        'submission_approved',
        `تم قبول إثبات المهمة وإيداع ${userReward.toLocaleString()} د.ع!`,
        `Task submission approved! +${userReward.toLocaleString()} IQD credited`,
        `تهانينا، تمت الموافقة على إنجازك للمهمة "${submission.taskTitle}" وإضافة المكافأة لمحفظتك.`,
        `Congratulations, your submission for task "${submission.taskTitle}" was approved and funds credited.`,
        submission.id
      );

      updateAndSaveState((prev) => {
        const updatedSubmissions = prev.submissions.map((s) =>
          s.id === submissionId
            ? {
                ...s,
                status: 'approved' as const,
                reviewedBy: reviewerId,
                reviewedAt: now,
                ledgerTransactionId: transaction.id,
                updatedAt: now,
              }
            : s
        );

        const updatedUsers = prev.users.map((u) =>
          u.id === submission.userId
            ? {
                ...u,
                completedTasksCount: u.completedTasksCount + 1,
                underReviewTasksCount: Math.max(0, u.underReviewTasksCount - 1),
              }
            : u
        );

        return {
          ...prev,
          submissions: updatedSubmissions,
          users: updatedUsers,
          wallets: {
            ...prev.wallets,
            [submission.userId]: updatedUserWallet,
            ...(updatedCompanyWallet ? { [submission.companyId]: updatedCompanyWallet } : {}),
          },
          ledgerTransactions: [transaction, ...prev.ledgerTransactions],
          notifications: [userNotif, ...prev.notifications],
        };
      });
    } else {
      // Rejection
      const rejectionNote = reason || 'الإثبات غير مكتمل أو لا يطابق تعليمات المهمة';
      const userNotif = addNotification(
        submission.userId,
        'user',
        'submission_rejected',
        `تم رفض إثبات المهمة: ${submission.taskTitle}`,
        `Task submission rejected: ${submission.taskTitle}`,
        `نعتذر، تم رفض الإثبات للسبب التالي: ${rejectionNote}. يمكنك المحاولة وإعادة الرفع إن كانت الفرص متاحة.`,
        `Submission rejected for reason: ${rejectionNote}.`,
        submission.id
      );

      updateAndSaveState((prev) => {
        const userWallet = prev.wallets[submission.userId];
        let updatedWallets = prev.wallets;
        if (userWallet) {
          updatedWallets = {
            ...prev.wallets,
            [submission.userId]: {
              ...userWallet,
              pendingBalance: Math.max(0, userWallet.pendingBalance - submission.rewardIQD),
              updatedAt: now,
            },
          };
        }

        const updatedSubmissions = prev.submissions.map((s) =>
          s.id === submissionId
            ? {
                ...s,
                status: 'rejected' as const,
                rejectionReason: rejectionNote,
                reviewedBy: reviewerId,
                reviewedAt: now,
                updatedAt: now,
              }
            : s
        );

        const updatedUsers = prev.users.map((u) =>
          u.id === submission.userId
            ? { ...u, underReviewTasksCount: Math.max(0, u.underReviewTasksCount - 1) }
            : u
        );

        return {
          ...prev,
          submissions: updatedSubmissions,
          users: updatedUsers,
          wallets: updatedWallets,
          notifications: [userNotif, ...prev.notifications],
        };
      });
    }
  };

  // Deposit Request (Companies & Admin only)
  const requestDeposit = (amount: number, paymentMethod: string, reference?: string, proofUrl?: string) => {
    if (!currentUser) return { success: false, message: 'يجب تسجيل الدخول أولاً' };
    if (currentUser.role === 'user' || currentUser.role === 'marketer') {
      return { success: false, message: 'الإيداع غير متاح لحسابات العملاء والمسوقين. استخدم قسم البطاقات للاشتراك.' };
    }
    if (amount <= 0) return { success: false, message: 'يجب أن يكون المبلغ أكبر من صفر' };

    const depositId = `dep_${Date.now()}`;
    const now = new Date().toISOString();

    const deposit: DepositRequest = {
      id: depositId,
      accountId: currentUser.id,
      accountRole: currentUser.role,
      accountName: currentUser.fullName,
      amount,
      currency: 'IQD',
      paymentMethod,
      transferReferenceNumber: reference,
      proofDocumentUrl: proofUrl || 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop',
      status: 'pending',
      createdAt: now,
    };

    // Notify Admin
    const adminNotif = addNotification(
      'admin_root_abbas',
      'admin',
      'deposit_submitted',
      `طلب شحن جديد بمبلغ ${amount.toLocaleString()} د.ع`,
      `New deposit request: ${amount.toLocaleString()} IQD`,
      `أرسل ${currentUser.fullName} طلب شحن محفظة عبر ${paymentMethod} وهو بانتظار التدقيق.`,
      `Deposit request from ${currentUser.fullName} via ${paymentMethod}.`,
      depositId
    );

    updateAndSaveState((prev) => ({
      ...prev,
      deposits: [deposit, ...prev.deposits],
      notifications: [adminNotif, ...prev.notifications],
    }));

    return { success: true, message: 'تم إرسال طلب شحن المحفظة بنجاح، وستتم إضافة الرصيد فور مطابقة الحوالة!' };
  };

  // Approve Deposit (Admin)
  const approveDeposit = (depositId: string) => {
    const deposit = state.deposits.find((d) => d.id === depositId);
    if (!deposit || deposit.status === 'approved') return;

    const now = new Date().toISOString();
    const adminId = currentUser?.id || 'admin_root_abbas';
    const adminEmail = currentUser?.email || 'abbasbashar867@gmail.com';

    // Execute double-entry deposit transaction
    const { transaction } = createDepositApprovalTransaction(deposit, adminId, adminEmail);

    const wallet = state.wallets[deposit.accountId] || {
      accountId: deposit.accountId,
      accountRole: deposit.accountRole,
      availableBalance: 0,
      pendingBalance: 0,
      totalDeposited: 0,
      totalWithdrawn: 0,
      currency: 'IQD',
      updatedAt: now,
    };

    const updatedWallet: Wallet = {
      ...wallet,
      availableBalance: wallet.availableBalance + deposit.amount,
      totalDeposited: wallet.totalDeposited + deposit.amount,
      updatedAt: now,
    };

    const userNotif = addNotification(
      deposit.accountId,
      deposit.accountRole,
      'deposit_approved',
      `تم شحن محفظتك بمبلغ ${deposit.amount.toLocaleString()} د.ع!`,
      `Wallet deposited with ${deposit.amount.toLocaleString()} IQD!`,
      `تمت مراجعة حوالتك واعتماد شحن الرصيد المتاح بنجاح.`,
      `Your deposit was verified and credited to your wallet.`
    );

    const audit = recordAudit(
      'الموافقة على شحن رصيد المحفظة',
      'deposits',
      depositId,
      'status: pending',
      `status: approved, amount: ${deposit.amount}`,
      'تم التأكيد ومطابقة الحوالة في الحساب المصرفي'
    );

    updateAndSaveState((prev) => ({
      ...prev,
      deposits: prev.deposits.map((d) =>
        d.id === depositId
          ? { ...d, status: 'approved' as const, reviewedBy: adminId, reviewedAt: now, ledgerTransactionId: transaction.id }
          : d
      ),
      wallets: { ...prev.wallets, [deposit.accountId]: updatedWallet },
      ledgerTransactions: [transaction, ...prev.ledgerTransactions],
      auditLogs: [audit, ...prev.auditLogs],
      notifications: [userNotif, ...prev.notifications],
    }));
  };

  const rejectDeposit = (depositId: string, reason: string) => {
    const deposit = state.deposits.find((d) => d.id === depositId);
    if (!deposit) return;

    const now = new Date().toISOString();
    const adminId = currentUser?.id || 'admin_root';
    const audit = recordAudit('رفض طلب شحن محفظة', 'deposits', depositId, 'status: pending', 'status: rejected', reason);

    const userNotif = addNotification(
      deposit.accountId,
      deposit.accountRole,
      'deposit_rejected',
      'تم رفض طلب شحن المحفظة',
      'Deposit Request Rejected',
      `نعتذر، لم نتمكن من تأكيد الحوالة للسبب التالي: ${reason}`,
      `Deposit rejected: ${reason}`
    );

    updateAndSaveState((prev) => ({
      ...prev,
      deposits: prev.deposits.map((d) =>
        d.id === depositId ? { ...d, status: 'rejected' as const, adminNotes: reason, reviewedBy: adminId, reviewedAt: now } : d
      ),
      auditLogs: [audit, ...prev.auditLogs],
      notifications: [userNotif, ...prev.notifications],
    }));
  };

  // Request Withdrawal
  const requestWithdrawal = (amount: number, payoutMethod: string, recipientNumber: string, recipientName: string) => {
    if (!currentUser) return { success: false, message: 'يجب تسجيل الدخول أولاً' };

    const minAmount = state.settings.minWithdrawalAmountIQD;
    if (amount < minAmount) {
      return {
        success: false,
        message: `الحد الأدنى لطلب السحب هو ${minAmount.toLocaleString()} د.ع.`,
      };
    }

    const wallet = getUserWallet(currentUser.id);
    if (wallet.availableBalance < amount) {
      return {
        success: false,
        message: `الرصيد المتاح غير كافٍ. المطلوب: ${amount.toLocaleString()} د.ع، المتوفر: ${wallet.availableBalance.toLocaleString()} د.ع.`,
      };
    }

    const feePercent = state.settings.withdrawalFeePercent;
    const feeAmount = Math.round((amount * (feePercent / 100)) * 100) / 100;
    const netPayoutAmount = amount - feeAmount;

    const withdrawalId = `wth_${Date.now()}`;
    const now = new Date().toISOString();

    const withdrawal: WithdrawalRequest = {
      id: withdrawalId,
      accountId: currentUser.id,
      accountRole: currentUser.role,
      accountName: currentUser.fullName,
      amount,
      feeAmount,
      netPayoutAmount,
      currency: 'IQD',
      payoutMethod,
      recipientAccountNumber: recipientNumber,
      recipientAccountName: recipientName,
      status: 'pending',
      createdAt: now,
    };

    // Execute double-entry hold transaction (holds funds from available balance into escrow)
    const holdTx = createWithdrawalHoldTransaction(withdrawal, wallet);

    // Atomically decrease available balance
    const updatedWallet: Wallet = {
      ...wallet,
      availableBalance: wallet.availableBalance - amount,
      updatedAt: now,
    };

    // Notify Admin
    const adminNotif = addNotification(
      'admin_root_abbas',
      'admin',
      'withdrawal_requested',
      `طلب سحب جديد بقيمة ${amount.toLocaleString()} د.ع`,
      `New withdrawal request: ${amount.toLocaleString()} IQD`,
      `طلب ${currentUser.fullName} سحب أرباح عبر ${payoutMethod} إلى الرقم ${recipientNumber}.`,
      `Withdrawal request from ${currentUser.fullName} via ${payoutMethod}.`,
      withdrawalId
    );

    updateAndSaveState((prev) => ({
      ...prev,
      withdrawals: [withdrawal, ...prev.withdrawals],
      wallets: { ...prev.wallets, [currentUser.id]: updatedWallet },
      ledgerTransactions: [holdTx, ...prev.ledgerTransactions],
      notifications: [adminNotif, ...prev.notifications],
    }));

    return {
      success: true,
      message: 'تم حجز المبلغ وإرسال طلب السحب بنجاح! سيتم تحويل الأموال وتزويدك برقم العملية قريباً.',
    };
  };

  // Settle Withdrawal (Admin executes payout)
  const settleWithdrawal = (withdrawalId: string, payoutReference: string, receiptUrl?: string) => {
    const withdrawal = state.withdrawals.find((w) => w.id === withdrawalId);
    if (!withdrawal || withdrawal.status === 'paid') return;

    const now = new Date().toISOString();
    const adminId = currentUser?.id || 'admin_root_abbas';
    const adminEmail = currentUser?.email || 'abbasbashar867@gmail.com';

    // Execute double-entry settlement transaction
    const settlementTx = createWithdrawalSettlementTransaction(withdrawal, adminId, adminEmail);

    const wallet = state.wallets[withdrawal.accountId];
    let updatedWallets = state.wallets;
    if (wallet) {
      updatedWallets = {
        ...state.wallets,
        [withdrawal.accountId]: {
          ...wallet,
          totalWithdrawn: wallet.totalWithdrawn + withdrawal.amount,
          updatedAt: now,
        },
      };
    }

    const userNotif = addNotification(
      withdrawal.accountId,
      withdrawal.accountRole,
      'withdrawal_paid',
      `تم تحويل مبلغ السحب بنجاح (${withdrawal.netPayoutAmount.toLocaleString()} د.ع)!`,
      `Withdrawal paid successfully!`,
      `تم إرسال الحوالة إلى ${withdrawal.recipientAccountNumber} عبر ${withdrawal.payoutMethod}. رقم العملية: ${payoutReference}`,
      `Transfer completed to ${withdrawal.recipientAccountNumber}. Ref: ${payoutReference}`
    );

    const audit = recordAudit(
      'تنفيذ وصرف طلب السحب للمستخدم',
      'withdrawals',
      withdrawalId,
      'status: pending',
      `status: paid, ref: ${payoutReference}`,
      'تم إرسال الحوالة المالية عبر بوابة الدفع المعتمدة'
    );

    updateAndSaveState((prev) => ({
      ...prev,
      withdrawals: prev.withdrawals.map((w) =>
        w.id === withdrawalId
          ? {
              ...w,
              status: 'paid' as const,
              payoutTransferReference: payoutReference,
              payoutTransferReceiptUrl: receiptUrl || 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop',
              paidAt: now,
              reviewedBy: adminId,
              settlementTransactionId: settlementTx.id,
            }
          : w
      ),
      wallets: updatedWallets,
      ledgerTransactions: [settlementTx, ...prev.ledgerTransactions],
      auditLogs: [audit, ...prev.auditLogs],
      notifications: [userNotif, ...prev.notifications],
    }));
  };

  // Reject Withdrawal (Refunds held balance back to user)
  const rejectWithdrawal = (withdrawalId: string, reason: string) => {
    const withdrawal = state.withdrawals.find((w) => w.id === withdrawalId);
    if (!withdrawal || withdrawal.status === 'rejected' || withdrawal.status === 'paid') return;

    const now = new Date().toISOString();
    const adminId = currentUser?.id || 'admin_root';
    const adminEmail = currentUser?.email || 'admin@mohimtak.iq';

    // Execute double-entry refund transaction
    const refundTx = createWithdrawalRefundTransaction(withdrawal, reason, adminId, adminEmail);

    const wallet = state.wallets[withdrawal.accountId];
    let updatedWallets = state.wallets;
    if (wallet) {
      updatedWallets = {
        ...state.wallets,
        [withdrawal.accountId]: {
          ...wallet,
          availableBalance: wallet.availableBalance + withdrawal.amount,
          updatedAt: now,
        },
      };
    }

    const userNotif = addNotification(
      withdrawal.accountId,
      withdrawal.accountRole,
      'system_announcement',
      'تم رفض طلب السحب وإرجاع المبلغ لمحفظتك',
      'Withdrawal rejected and refunded',
      `تم رفض طلب السحب وإعادة ${withdrawal.amount.toLocaleString()} د.ع إلى رصيدك المتاح. السبب: ${reason}`,
      `Withdrawal rejected and refunded. Reason: ${reason}`
    );

    const audit = recordAudit('رفض طلب السحب وإرجاع المبلغ المحجوز', 'withdrawals', withdrawalId, 'status: pending', 'status: rejected', reason);

    updateAndSaveState((prev) => ({
      ...prev,
      withdrawals: prev.withdrawals.map((w) =>
        w.id === withdrawalId ? { ...w, status: 'rejected' as const, adminNotes: reason, reviewedBy: adminId } : w
      ),
      wallets: updatedWallets,
      ledgerTransactions: [refundTx, ...prev.ledgerTransactions],
      auditLogs: [audit, ...prev.auditLogs],
      notifications: [userNotif, ...prev.notifications],
    }));
  };

  // Reversal of an existing transaction
  const reverseTransaction = (transactionId: string, reason: string) => {
    const originalTx = state.ledgerTransactions.find((tx) => tx.id === transactionId);
    if (!originalTx) return;

    const adminId = currentUser?.id || 'admin_root';
    const adminEmail = currentUser?.email || 'admin@mohimtak.iq';

    const reversalTx = createReversalTransaction(originalTx, reason, adminId, adminEmail);
    const audit = recordAudit('عكس قيد محاسبي', 'ledger_transactions', transactionId, 'status: completed', 'status: reversed', reason);

    updateAndSaveState((prev) => ({
      ...prev,
      ledgerTransactions: [
        reversalTx,
        ...prev.ledgerTransactions.map((tx) =>
          tx.id === transactionId ? { ...tx, status: 'reversed' as const, reversalTransactionId: reversalTx.id, reversalReason: reason } : tx
        ),
      ],
      auditLogs: [audit, ...prev.auditLogs],
    }));
  };

  // Tickets
  const createSupportTicket = (subject: string, category: SupportTicket['category'], message: string) => {
    if (!currentUser) return;
    const now = new Date().toISOString();
    const ticketId = `ticket_${Date.now()}`;

    const newTicket: SupportTicket = {
      id: ticketId,
      creatorId: currentUser.id,
      creatorName: currentUser.fullName,
      creatorRole: currentUser.role,
      subject,
      category,
      priority: 'medium',
      status: 'open',
      messages: [
        {
          id: `msg_${Date.now()}`,
          senderId: currentUser.id,
          senderName: currentUser.fullName,
          senderRole: currentUser.role,
          message,
          timestamp: now,
        },
      ],
      createdAt: now,
      updatedAt: now,
    };

    updateAndSaveState((prev) => ({
      ...prev,
      supportTickets: [newTicket, ...prev.supportTickets],
    }));
  };

  const replySupportTicket = (ticketId: string, message: string) => {
    if (!currentUser) return;
    const now = new Date().toISOString();

    updateAndSaveState((prev) => ({
      ...prev,
      supportTickets: prev.supportTickets.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              status: currentUser.role === 'admin' ? ('waiting_for_user' as const) : ('in_progress' as const),
              messages: [
                ...t.messages,
                {
                  id: `msg_${Date.now()}`,
                  senderId: currentUser.id,
                  senderName: currentUser.fullName,
                  senderRole: currentUser.role,
                  message,
                  timestamp: now,
                },
              ],
              updatedAt: now,
            }
          : t
      ),
    }));
  };

  // Disputes
  const raiseDispute = (submissionId: string, reason: string, evidenceText: string) => {
    if (!currentUser) return;
    const sub = state.submissions.find((s) => s.id === submissionId);
    if (!sub) return;

    const disputeId = `disp_${Date.now()}`;
    const now = new Date().toISOString();

    const dispute: DisputeRecord = {
      id: disputeId,
      submissionId,
      taskId: sub.taskId,
      userId: sub.userId,
      userName: sub.userName,
      companyId: sub.companyId,
      companyName: sub.companyName,
      reason,
      evidenceText,
      status: 'open',
      createdAt: now,
    };

    updateAndSaveState((prev) => ({
      ...prev,
      disputes: [dispute, ...prev.disputes],
    }));
  };

  const resolveDispute = (disputeId: string, decision: DisputeRecord['status'], notes: string) => {
    const now = new Date().toISOString();
    const adminId = currentUser?.id || 'admin_root';

    updateAndSaveState((prev) => ({
      ...prev,
      disputes: prev.disputes.map((d) =>
        d.id === disputeId
          ? {
              ...d,
              status: decision,
              adminDecisionNotes: notes,
              resolvedByAdminId: adminId,
              resolvedAt: now,
            }
          : d
      ),
    }));
  };

  // Notifications
  const markNotificationRead = (notificationId: string) => {
    updateAndSaveState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    updateAndSaveState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, isRead: true })),
    }));
  };

  // Settings
  const updatePlatformSettings = (newSettings: Partial<PlatformSettings>) => {
    const now = new Date().toISOString();
    const adminId = currentUser?.id || 'admin_root_abbas';

    const audit = recordAudit(
      'تعديل إعدادات المنصة المركزية',
      'platform_settings',
      'global',
      'الإعدادات السابقة',
      JSON.stringify(newSettings),
      'تحديث معايير المنصة والرسوم'
    );

    updateAndSaveState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...newSettings, updatedAt: now, updatedBy: adminId },
      auditLogs: [audit, ...prev.auditLogs],
    }));
  };

  // Membership Cards & Admin Balance Control
  const requestCardPurchase = (tier: Exclude<CardTier, 'none'>) => {
    if (!currentUser) return { success: false, message: 'يجب تسجيل الدخول أولاً' };
    const tierCfg = CARD_TIERS[tier];
    const reqId = `card_req_${Date.now()}`;
    const now = new Date().toISOString();
    const membershipNumber = currentUser.card?.membershipNumber || generateMembershipNumber();

    const newReq = {
      id: reqId,
      accountId: currentUser.id,
      accountName: currentUser.fullName,
      accountRole: currentUser.role,
      membershipNumber,
      tier,
      priceIQD: tierCfg.priceIQD,
      status: 'pending_admin_approval' as const,
      createdAt: now,
    };

    const adminNotif = addNotification(
      'admin_root_abbas',
      'admin',
      'system_announcement',
      `طلب شراء ${tierCfg.nameAr} (${tierCfg.priceIQD.toLocaleString()} د.ع)`,
      `Card purchase request: ${tier}`,
      `طلب ${currentUser.fullName} (عضوية: ${membershipNumber}) شراء ${tierCfg.nameAr}.`,
      `Card purchase request from ${currentUser.fullName}.`,
      reqId
    );

    updateAndSaveState((prev) => ({
      ...prev,
      cardRequests: [newReq, ...(prev.cardRequests || [])],
      notifications: [adminNotif, ...prev.notifications],
    }));

    return {
      success: true,
      message: `تم تسجيل طلب شراء ${tierCfg.nameAr} بنجاح! يرجى إرسال الطلب عبر واتساب الإدارة (07826849259) لتفعيل البطاقة.`,
      requestId: reqId,
    };
  };

  const approveCardPurchase = (requestId: string, expiresAt: string) => {
    const req = (state.cardRequests || []).find((r) => r.id === requestId);
    if (!req) return;
    adminUpdateCard(req.accountId, req.accountRole, req.tier, 'active', expiresAt);

    // Credit Marketer commission ONLY when referred Customer or Company activates a card
    const account =
      state.users.find((u) => u.id === req.accountId) ||
      state.companies.find((c) => c.id === req.accountId);
    const refCode = (account as any)?.referralCodeUsed;
    const marketer = refCode ? state.marketers.find((m) => m.referralCode === refCode) : undefined;
    const commissionAmount = marketer
      ? Math.round((req.priceIQD * ((marketer.commissionRatePercent || state.settings.defaultMarketerCommissionPercent) / 100)) * 100) / 100
      : 0;

    updateAndSaveState((prev) => {
      let updatedWallets = prev.wallets;
      let updatedMarketers = prev.marketers;

      if (marketer && commissionAmount > 0) {
        const mWallet = prev.wallets[marketer.id] || {
          accountId: marketer.id,
          accountRole: 'marketer' as const,
          availableBalance: 0,
          pendingBalance: 0,
          totalDeposited: 0,
          totalWithdrawn: 0,
          currency: 'IQD' as const,
          updatedAt: new Date().toISOString(),
        };
        updatedWallets = {
          ...prev.wallets,
          [marketer.id]: {
            ...mWallet,
            availableBalance: mWallet.availableBalance + commissionAmount,
            updatedAt: new Date().toISOString(),
          },
        };
        updatedMarketers = prev.marketers.map((m) =>
          m.id === marketer.id
            ? {
                ...m,
                activeReferredCount: m.activeReferredCount + 1,
                earnedCommissionsIQD: m.earnedCommissionsIQD + commissionAmount,
              }
            : m
        );
      }

      return {
        ...prev,
        wallets: updatedWallets,
        marketers: updatedMarketers,
        cardRequests: (prev.cardRequests || []).map((r) =>
          r.id === requestId ? { ...r, status: 'active' as const, reviewedAt: new Date().toISOString() } : r
        ),
      };
    });
  };

  const rejectCardPurchase = (requestId: string, reason: string) => {
    updateAndSaveState((prev) => ({
      ...prev,
      cardRequests: (prev.cardRequests || []).map((r) =>
        r.id === requestId ? { ...r, status: 'rejected' as const, adminNotes: reason, reviewedAt: new Date().toISOString() } : r
      ),
    }));
  };

  const adminUpdateCard = (
    accountId: string,
    role: UserRole,
    tier: CardTier,
    status: MembershipCard['status'],
    expiresAt?: string
  ) => {
    const now = new Date().toISOString();
    const defaultExpiry = new Date(Date.now() + 365 * 86400000).toISOString();
    const finalExpiry = expiresAt || defaultExpiry;

    const audit = recordAudit(
      'تحديث بطاقة العضوية وتاريخ الانتهاء',
      role,
      accountId,
      'card updated',
      `tier: ${tier}, status: ${status}, expiresAt: ${finalExpiry}`,
      'تعديل إداري لبطاقة العضوية'
    );

    updateAndSaveState((prev) => {
      const patchCard = (acc: any) =>
        acc.id === accountId
          ? {
              ...acc,
              card: {
                tier,
                membershipNumber: acc.card?.membershipNumber || generateMembershipNumber(),
                status,
                expiresAt: finalExpiry,
                purchasedAt: acc.card?.purchasedAt || now,
              },
              updatedAt: now,
            }
          : acc;

      return {
        ...prev,
        users: prev.users.map(patchCard),
        companies: prev.companies.map(patchCard),
        marketers: prev.marketers.map(patchCard),
        currentUser: prev.currentUser?.id === accountId ? patchCard(prev.currentUser) : prev.currentUser,
        auditLogs: [audit, ...prev.auditLogs],
      };
    });
  };

  const adminAdjustWalletBalance = (
    accountId: string,
    amount: number,
    direction: 'credit' | 'debit',
    reason: string
  ) => {
    if (amount <= 0) return { success: false, message: 'يجب أن يكون المبلغ أكبر من صفر' };
    const wallet = getUserWallet(accountId);
    if (direction === 'debit' && wallet.availableBalance < amount) {
      return { success: false, message: 'لا يمكن خصم مبلغ أكبر من الرصيد المتاح.' };
    }

    const now = new Date().toISOString();
    const newBalance = direction === 'credit' ? wallet.availableBalance + amount : wallet.availableBalance - amount;
    const audit = recordAudit(
      direction === 'credit' ? 'إضافة رصيد إداري للمحفظة' : 'خصم رصيد إداري من المحفظة',
      'wallets',
      accountId,
      `balance: ${wallet.availableBalance}`,
      `balance: ${newBalance}`,
      reason
    );

    updateAndSaveState((prev) => ({
      ...prev,
      wallets: {
        ...prev.wallets,
        [accountId]: {
          ...wallet,
          availableBalance: newBalance,
          totalDeposited: direction === 'credit' ? wallet.totalDeposited + amount : wallet.totalDeposited,
          updatedAt: now,
        },
      },
      auditLogs: [audit, ...prev.auditLogs],
    }));

    return { success: true, message: 'تم تعديل الرصيد وتوثيق العملية في سجل التدقيق بنجاح.' };
  };

  return (
    <PlatformContext.Provider
      value={{
        state,
        currentUser,
        currentRole,
        isApproved,
        language,
        setLanguage,
        t,
        isRTL,
        theme,
        setTheme,
        toggleTheme,
        loginAs,
        logout,
        switchAccountForDemo,
        registerAccount,
        approveAccount,
        rejectAccount,
        suspendAccount,
        banAccount,
        createCampaign,
        approveCampaign,
        rejectCampaign,
        createTask,
        approveTask,
        rejectTask,
        submitTaskProof,
        reviewSubmission,
        getUserWallet,
        requestDeposit,
        approveDeposit,
        rejectDeposit,
        requestWithdrawal,
        settleWithdrawal,
        rejectWithdrawal,
        reverseTransaction,
        createSupportTicket,
        replySupportTicket,
        raiseDispute,
        resolveDispute,
        markNotificationRead,
        markAllNotificationsRead,
        updatePlatformSettings,
        requestCardPurchase,
        approveCardPurchase,
        rejectCardPurchase,
        adminUpdateCard,
        adminAdjustWalletBalance,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
};

export const usePlatform = () => {
  const context = useContext(PlatformContext);
  if (!context) {
    throw new Error('usePlatform must be used within a PlatformProvider');
  }
  return context;
};
