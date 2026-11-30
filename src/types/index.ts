export type UserRole = 'user' | 'company' | 'marketer' | 'admin';

export type CardTier = 'none' | 'standard' | 'platinum' | 'gold';

export type CardStatus =
  | 'none'
  | 'pending_payment'
  | 'pending_admin_approval'
  | 'active'
  | 'rejected'
  | 'expired'
  | 'suspended'
  | 'renewal_pending';

export interface MembershipCard {
  tier: CardTier;
  membershipNumber: string;
  status: CardStatus;
  expiresAt?: string;
  purchasedAt?: string;
}

export interface CardPurchaseRequest {
  id: string;
  accountId: string;
  accountName: string;
  accountRole: UserRole;
  membershipNumber: string;
  tier: Exclude<CardTier, 'none'>;
  priceIQD: number;
  status: CardStatus;
  adminNotes?: string;
  reviewedBy?: string;
  createdAt: string;
  reviewedAt?: string;
}

export type AccountStatus = 
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'suspended'
  | 'banned'
  | 'requires_information';

export interface BaseAccount {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  role: UserRole;
  status: AccountStatus;
  statusReason?: string;
  avatarUrl?: string;
  kycDocuments?: {
    frontIdImage: string;
    residenceCardImage: string;
  };
  card?: MembershipCard;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
  isVerified: boolean;
}

export interface UserProfile extends BaseAccount {
  role: 'user';
  completedTasksCount: number;
  underReviewTasksCount: number;
  referralCodeUsed?: string;
  referralCode: string;
}

export interface CompanyProfile extends BaseAccount {
  role: 'company';
  companyName: string;
  responsiblePerson: string;
  commercialRegistrationNumber?: string;
  taxNumber?: string;
  address: string;
  businessDescription: string;
  verificationDocuments: string[];
  totalCampaignsCreated: number;
  totalSpentIQD: number;
}

export interface MarketerProfile extends BaseAccount {
  role: 'marketer';
  referralCode: string;
  referralLink: string;
  totalReferredCount: number;
  activeReferredCount: number;
  earnedCommissionsIQD: number;
  pendingCommissionsIQD: number;
  paidCommissionsIQD: number;
  commissionRatePercent: number;
}

export interface AdminProfile extends BaseAccount {
  role: 'admin';
  isRootAdmin: boolean;
  adminPermissions: {
    canApproveAccounts: boolean;
    canManageFinances: boolean;
    canReviewProofs: boolean;
    canManageCampaigns: boolean;
    canManageSettings: boolean;
    canResolveDisputes: boolean;
  };
}

// =======================
// FINANCIAL & LEDGER TYPES
// =======================

export type Currency = 'IQD' | 'USD';

export interface Wallet {
  accountId: string;
  accountRole: UserRole;
  availableBalance: number;
  pendingBalance: number;
  totalDeposited: number;
  totalWithdrawn: number;
  currency: Currency;
  updatedAt: string;
}

export type AccountCategory = 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';

export interface LedgerAccount {
  code: string; // e.g., '1000', '2000', '2100', '4000'
  name: string;
  nameAr: string;
  category: AccountCategory;
  balance: number;
  currency: Currency;
}

export type LedgerEntryType = 'debit' | 'credit';

export interface LedgerEntry {
  id: string;
  transactionId: string;
  accountCode: string;
  entryType: LedgerEntryType;
  amount: number;
  currency: Currency;
}

export type FinancialTransactionType = 
  | 'company_deposit'
  | 'user_deposit'
  | 'campaign_escrow_hold'
  | 'task_payout_earned'
  | 'platform_service_fee'
  | 'marketer_commission'
  | 'withdrawal_hold'
  | 'withdrawal_settlement'
  | 'withdrawal_refund'
  | 'campaign_refund'
  | 'manual_admin_adjustment'
  | 'reversal';

export interface LedgerTransaction {
  id: string;
  transactionType: FinancialTransactionType;
  description: string;
  descriptionAr: string;
  referenceType: 'deposit' | 'withdrawal' | 'submission' | 'campaign' | 'adjustment' | 'system';
  referenceId: string;
  initiatorId: string;
  initiatorEmail: string;
  status: 'completed' | 'reversed';
  reversalTransactionId?: string;
  reversalReason?: string;
  entries: LedgerEntry[];
  totalAmount: number;
  currency: Currency;
  timestamp: string;
}

export type DepositStatus = 'pending' | 'under_review' | 'approved' | 'rejected' | 'cancelled';

export interface DepositRequest {
  id: string;
  accountId: string;
  accountRole: UserRole;
  accountName: string;
  amount: number;
  currency: Currency;
  paymentMethod: string;
  senderPhoneOrAccount?: string;
  transferReferenceNumber?: string;
  proofDocumentUrl?: string;
  status: DepositStatus;
  adminNotes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  ledgerTransactionId?: string;
  createdAt: string;
}

export type WithdrawalStatus = 'pending' | 'processing' | 'approved' | 'paid' | 'rejected' | 'cancelled';

export interface WithdrawalRequest {
  id: string;
  accountId: string;
  accountRole: UserRole;
  accountName: string;
  amount: number;
  feeAmount: number;
  netPayoutAmount: number;
  currency: Currency;
  payoutMethod: string; // 'ZainCash' | 'QiCard' | 'AsiaHawala' | 'BankTransfer'
  recipientAccountNumber: string;
  recipientAccountName: string;
  status: WithdrawalStatus;
  payoutTransferReceiptUrl?: string;
  payoutTransferReference?: string;
  adminNotes?: string;
  reviewedBy?: string;
  paidAt?: string;
  holdTransactionId?: string;
  settlementTransactionId?: string;
  createdAt: string;
}

// =======================
// CAMPAIGNS & TASKS
// =======================

export type CampaignStatus = 
  | 'draft'
  | 'pending_approval'
  | 'active'
  | 'paused'
  | 'completed'
  | 'rejected'
  | 'cancelled';

export interface Campaign {
  id: string;
  companyId: string;
  companyName: string;
  title: string;
  description: string;
  targetObjective: string;
  totalBudgetIQD: number;
  spentBudgetIQD: number;
  rewardPerParticipantIQD: number;
  targetParticipantsCount: number;
  currentParticipantsCount: number;
  completedParticipantsCount: number;
  startDate: string;
  endDate: string;
  eligibilityConditions: string[];
  status: CampaignStatus;
  requiresAdminApproval: boolean;
  adminReviewNote?: string;
  createdAt: string;
  updatedAt: string;
}

export type TaskStatus = 
  | 'draft'
  | 'pending_approval'
  | 'published'
  | 'active'
  | 'paused'
  | 'completed'
  | 'rejected'
  | 'cancelled'
  | 'expired';

export type ProofType = 'screenshot' | 'link' | 'text' | 'document' | 'mixed';

export interface Task {
  id: string;
  campaignId?: string;
  companyId: string;
  companyName: string;
  title: string;
  description: string;
  coverImageUrl?: string;
  taskType: 'app_review' | 'social_share' | 'survey' | 'content_creation' | 'signup' | 'other' | 'custom';
  customTaskType?: string;
  instructions: string[];
  conditions: string[];
  rewardIQD: number;
  totalSeats: number;
  availableSeats: number;
  completedSeats: number;
  startDate: string;
  endDate: string;
  proofType: ProofType;
  proofInstructions: string;
  status: TaskStatus;
  requiredCardTier?: CardTier;
  requiresAdminApproval: boolean;
  adminReviewNote?: string;
  createdAt: string;
  updatedAt: string;
}

export type SubmissionStatus = 
  | 'under_review'
  | 'approved'
  | 'rejected'
  | 'resubmission_requested';

export interface TaskSubmission {
  id: string;
  taskId: string;
  taskTitle: string;
  campaignId?: string;
  companyId: string;
  companyName: string;
  userId: string;
  userName: string;
  userEmail: string;
  rewardIQD: number;
  proofImageUrl?: string;
  proofDocumentUrl?: string;
  proofLink?: string;
  proofText: string;
  status: SubmissionStatus;
  rejectionReason?: string;
  resubmissionAttemptsLeft: number;
  reviewedBy?: string;
  reviewedAt?: string;
  ledgerTransactionId?: string;
  createdAt: string;
  updatedAt: string;
}

// =======================
// REFERRALS & COMMISSIONS
// =======================

export interface ReferralRecord {
  id: string;
  marketerId: string;
  marketerName: string;
  referredUserId: string;
  referredUserName: string;
  referredUserRole: UserRole;
  status: 'active' | 'pending' | 'suspended';
  totalCommissionGeneratedIQD: number;
  createdAt: string;
}

export interface CommissionTransaction {
  id: string;
  marketerId: string;
  referredUserId: string;
  sourceType: 'task_completed' | 'campaign_launched';
  sourceReferenceId: string;
  baseAmountIQD: number;
  commissionRatePercent: number;
  commissionEarnedIQD: number;
  status: 'pending' | 'credited' | 'cancelled';
  ledgerTransactionId?: string;
  createdAt: string;
}

// =======================
// NOTIFICATIONS & TICKETS
// =======================

export type NotificationType = 
  | 'account_registered'
  | 'account_approved'
  | 'account_rejected'
  | 'account_suspended'
  | 'task_created'
  | 'task_approved'
  | 'campaign_published'
  | 'submission_received'
  | 'submission_approved'
  | 'submission_rejected'
  | 'earnings_credited'
  | 'deposit_submitted'
  | 'deposit_approved'
  | 'deposit_rejected'
  | 'withdrawal_requested'
  | 'withdrawal_paid'
  | 'commission_earned'
  | 'dispute_update'
  | 'system_announcement';

export interface NotificationItem {
  id: string;
  recipientId: string;
  recipientRole?: UserRole;
  title: string;
  titleAr: string;
  message: string;
  messageAr: string;
  type: NotificationType;
  relatedEntityId?: string;
  relatedEntityType?: string;
  actionUrl?: string;
  isRead: boolean;
  createdAt: string;
}

export type TicketStatus = 'open' | 'in_progress' | 'waiting_for_user' | 'resolved' | 'closed';
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface SupportTicketMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  message: string;
  attachmentUrl?: string;
  timestamp: string;
}

export interface SupportTicket {
  id: string;
  creatorId: string;
  creatorName: string;
  creatorRole: UserRole;
  subject: string;
  category: 'account' | 'payment' | 'task_issue' | 'dispute' | 'technical' | 'other';
  priority: TicketPriority;
  status: TicketStatus;
  assignedAdminId?: string;
  messages: SupportTicketMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface DisputeRecord {
  id: string;
  submissionId: string;
  taskId: string;
  userId: string;
  userName: string;
  companyId: string;
  companyName: string;
  reason: string;
  evidenceText: string;
  evidenceAttachmentUrl?: string;
  companyResponse?: string;
  status: 'open' | 'under_investigation' | 'resolved_user' | 'resolved_company' | 'dismissed';
  adminDecisionNotes?: string;
  resolvedByAdminId?: string;
  resolvedAt?: string;
  createdAt: string;
}

// =======================
// AUDIT LOG & SETTINGS
// =======================

export interface AuditLogEntry {
  id: string;
  adminId: string;
  adminEmail: string;
  adminName: string;
  action: string;
  targetCollection: string;
  targetId: string;
  previousValueSummary?: string;
  newValueSummary?: string;
  reason?: string;
  ipAddress?: string;
  timestamp: string;
}

export interface PaymentMethodConfig {
  id: string;
  name: string;
  nameAr: string;
  provider: 'zain_cash' | 'qi_card' | 'asia_hawala' | 'fast_pay' | 'bank_transfer' | 'cash';
  accountNumber: string;
  accountHolderName: string;
  isActive: boolean;
  minAmountIQD: number;
  maxAmountIQD: number;
  feePercent: number;
  instructionsAr: string;
}

export interface PlatformSettings {
  platformNameAr: string;
  platformNameEn: string;
  platformDescriptionAr: string;
  primaryCurrency: Currency;
  secondaryCurrency?: Currency;
  exchangeRateUsdToIqd: number;
  
  // Financial rules
  minWithdrawalAmountIQD: number;
  withdrawalFeePercent: number;
  depositFeePercent: number;
  defaultMarketerCommissionPercent: number;
  platformCampaignFeePercent: number;
  
  // Operational toggles
  maintenanceMode: boolean;
  registrationPaused: boolean;
  campaignCreationPaused: boolean;
  autoApproveVerifiedCompanyTasks: boolean;
  
  // Contacts & payment methods
  contactEmail: string;
  contactPhone: string;
  paymentMethods: PaymentMethodConfig[];
  
  updatedAt: string;
  updatedBy: string;
}
