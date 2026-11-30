import {
  Currency,
  LedgerAccount,
  LedgerTransaction,
  LedgerEntry,
  FinancialTransactionType,
  Wallet,
  DepositRequest,
  WithdrawalRequest,
  TaskSubmission,
  Campaign,
  MarketerProfile,
} from '@/types';

// Standard Chart of Accounts (COA) for FinTech double-entry
export const CHART_OF_ACCOUNTS: Record<string, LedgerAccount> = {
  '1010': {
    code: '1010',
    name: 'Platform Operating Cash & Gateways',
    nameAr: 'حساب الصندوق وبوابات الدفع المركزية للمنصة',
    category: 'asset',
    balance: 0,
    currency: 'IQD',
  },
  '2010': {
    code: '2010',
    name: 'User Available Wallet Balances',
    nameAr: 'أرصدة محافظ المستخدمين المتاحة للسحب',
    category: 'liability',
    balance: 0,
    currency: 'IQD',
  },
  '2020': {
    code: '2020',
    name: 'User Pending Rewards Under Review',
    nameAr: 'أرباح المستخدمين المعلقة قيد المراجعة',
    category: 'liability',
    balance: 0,
    currency: 'IQD',
  },
  '2030': {
    code: '2030',
    name: 'Pending Withdrawal Escrow',
    nameAr: 'مبالغ طلبات السحب المحجوزة قيد المعالجة',
    category: 'liability',
    balance: 0,
    currency: 'IQD',
  },
  '2110': {
    code: '2110',
    name: 'Company Deposit Wallet Balances',
    nameAr: 'أرصدة محافظ الشركات المتاحة',
    category: 'liability',
    balance: 0,
    currency: 'IQD',
  },
  '2120': {
    code: '2120',
    name: 'Company Campaign Escrow Funds',
    nameAr: 'أموال الحملات والمهام المحجوزة كضمان',
    category: 'liability',
    balance: 0,
    currency: 'IQD',
  },
  '2210': {
    code: '2210',
    name: 'Marketer Accrued Commissions Payable',
    nameAr: 'عمولات المسوقين المستحقة للدفع',
    category: 'liability',
    balance: 0,
    currency: 'IQD',
  },
  '4010': {
    code: '4010',
    name: 'Platform Task & Campaign Service Revenue',
    nameAr: 'إيرادات رسوم خدمة الحملات والمهام',
    category: 'revenue',
    balance: 0,
    currency: 'IQD',
  },
  '4020': {
    code: '4020',
    name: 'Platform Withdrawal Fees Revenue',
    nameAr: 'إيرادات رسوم السحب الإدارية',
    category: 'revenue',
    balance: 0,
    currency: 'IQD',
  },
};

export interface BalanceAssertionResult {
  isValid: boolean;
  totalDebits: number;
  totalCredits: number;
  discrepancy: number;
}

export function assertDoubleEntryBalance(entries: LedgerEntry[]): BalanceAssertionResult {
  const totalDebits = entries
    .filter((e) => e.entryType === 'debit')
    .reduce((sum, e) => sum + e.amount, 0);

  const totalCredits = entries
    .filter((e) => e.entryType === 'credit')
    .reduce((sum, e) => sum + e.amount, 0);

  const discrepancy = Math.abs(totalDebits - totalCredits);
  return {
    isValid: discrepancy < 0.001,
    totalDebits,
    totalCredits,
    discrepancy,
  };
}

export interface AccountingTransactionPayload {
  transactionType: FinancialTransactionType;
  description: string;
  descriptionAr: string;
  referenceType: LedgerTransaction['referenceType'];
  referenceId: string;
  initiatorId: string;
  initiatorEmail: string;
  entries: {
    accountCode: string;
    entryType: 'debit' | 'credit';
    amount: number;
  }[];
}

/**
 * Creates an immutable balanced double-entry transaction
 */
export function createBalancedTransaction(
  payload: AccountingTransactionPayload
): LedgerTransaction {
  if (payload.entries.length < 2) {
    throw new Error('A double-entry transaction must have at least 2 entries (debit & credit).');
  }

  const transactionId = `tx_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  const now = new Date().toISOString();

  const formattedEntries: LedgerEntry[] = payload.entries.map((entry, index) => {
    if (entry.amount <= 0) {
      throw new Error(`Entry amount must be greater than zero. Received: ${entry.amount}`);
    }
    return {
      id: `entry_${transactionId}_${index + 1}`,
      transactionId,
      accountCode: entry.accountCode,
      entryType: entry.entryType,
      amount: Math.round(entry.amount * 100) / 100,
      currency: 'IQD',
    };
  });

  const balanceCheck = assertDoubleEntryBalance(formattedEntries);
  if (!balanceCheck.isValid) {
    throw new Error(
      `Double-entry imbalance detected! Debits: ${balanceCheck.totalDebits} IQD != Credits: ${balanceCheck.totalCredits} IQD (Diff: ${balanceCheck.discrepancy})`
    );
  }

  const totalAmount = balanceCheck.totalDebits;

  return {
    id: transactionId,
    transactionType: payload.transactionType,
    description: payload.description,
    descriptionAr: payload.descriptionAr,
    referenceType: payload.referenceType,
    referenceId: payload.referenceId,
    initiatorId: payload.initiatorId,
    initiatorEmail: payload.initiatorEmail,
    status: 'completed',
    entries: formattedEntries,
    totalAmount,
    currency: 'IQD',
    timestamp: now,
  };
}

/**
 * 1. Process Deposit Approval:
 * Dr Platform Cash (1010)
 * Cr Company / User Wallet (2110 or 2010)
 */
export function createDepositApprovalTransaction(
  deposit: DepositRequest,
  adminId: string,
  adminEmail: string
): { transaction: LedgerTransaction; updatedWalletBalance: number } {
  const targetAccountCode = deposit.accountRole === 'company' ? '2110' : '2010';
  const roleNameAr = deposit.accountRole === 'company' ? 'الشركة' : 'المستخدم';

  const transaction = createBalancedTransaction({
    transactionType: deposit.accountRole === 'company' ? 'company_deposit' : 'user_deposit',
    description: `Approved deposit of ${deposit.amount.toLocaleString()} IQD via ${deposit.paymentMethod}`,
    descriptionAr: `اعتماد إيداع بقيمة ${deposit.amount.toLocaleString()} د.ع عبر ${deposit.paymentMethod} لحساب ${roleNameAr}: ${deposit.accountName}`,
    referenceType: 'deposit',
    referenceId: deposit.id,
    initiatorId: adminId,
    initiatorEmail: adminEmail,
    entries: [
      { accountCode: '1010', entryType: 'debit', amount: deposit.amount },
      { accountCode: targetAccountCode, entryType: 'credit', amount: deposit.amount },
    ],
  });

  return {
    transaction,
    updatedWalletBalance: deposit.amount,
  };
}

/**
 * 2. Campaign Escrow Hold:
 * Reserves company wallet balance into campaign escrow
 * Dr Company Wallet (2110)
 * Cr Campaign Escrow (2120)
 */
export function createCampaignEscrowHoldTransaction(
  campaign: Campaign,
  companyWallet: Wallet
): LedgerTransaction {
  if (companyWallet.availableBalance < campaign.totalBudgetIQD) {
    throw new Error(
      `رصيد المحفظة غير كافٍ. المطلوب: ${campaign.totalBudgetIQD.toLocaleString()} د.ع، المتوفر: ${companyWallet.availableBalance.toLocaleString()} د.ع`
    );
  }

  return createBalancedTransaction({
    transactionType: 'campaign_escrow_hold',
    description: `Escrow hold for campaign: ${campaign.title} (${campaign.totalBudgetIQD} IQD)`,
    descriptionAr: `حجز ضمان ميزانية الحملة: "${campaign.title}" بمبلغ ${campaign.totalBudgetIQD.toLocaleString()} د.ع في الضمان`,
    referenceType: 'campaign',
    referenceId: campaign.id,
    initiatorId: campaign.companyId,
    initiatorEmail: companyWallet.accountId,
    entries: [
      { accountCode: '2110', entryType: 'debit', amount: campaign.totalBudgetIQD },
      { accountCode: '2120', entryType: 'credit', amount: campaign.totalBudgetIQD },
    ],
  });
}

/**
 * 3. Task Completion Approval:
 * Releases reward from Campaign Escrow (2120) into User Available Wallet (2010),
 * and handles Marketer commission if applicable.
 */
export function createTaskCompletionPayoutTransaction(
  submission: TaskSubmission,
  marketerBonusPercent = 0,
  reviewerId: string,
  reviewerEmail: string
): { transaction: LedgerTransaction; userReward: number; marketerCommission: number } {
  const userReward = submission.rewardIQD;
  const marketerCommission = marketerBonusPercent > 0 
    ? Math.round((userReward * (marketerBonusPercent / 100)) * 100) / 100 
    : 0;

  const entries: { accountCode: string; entryType: 'debit' | 'credit'; amount: number }[] = [];

  // Dr Campaign Escrow for user reward
  entries.push({ accountCode: '2120', entryType: 'debit', amount: userReward });
  // Cr User Available Wallet
  entries.push({ accountCode: '2010', entryType: 'credit', amount: userReward });

  // If there's an affiliate commission funded from platform/campaign
  if (marketerCommission > 0) {
    // Dr Escrow/Service Fee
    entries.push({ accountCode: '2120', entryType: 'debit', amount: marketerCommission });
    // Cr Marketer Commission Payable
    entries.push({ accountCode: '2210', entryType: 'credit', amount: marketerCommission });
  }

  const transaction = createBalancedTransaction({
    transactionType: 'task_payout_earned',
    description: `Reward credited for task: ${submission.taskTitle} to user ${submission.userName}`,
    descriptionAr: `صرف مكافأة إنجاز المهمة "${submission.taskTitle}" للمستخدم ${submission.userName} بمبلغ ${userReward.toLocaleString()} د.ع`,
    referenceType: 'submission',
    referenceId: submission.id,
    initiatorId: reviewerId,
    initiatorEmail: reviewerEmail,
    entries,
  });

  return {
    transaction,
    userReward,
    marketerCommission,
  };
}

/**
 * 4. Withdrawal Hold:
 * Places user available balance into pending withdrawal escrow
 * Dr User Wallet (2010)
 * Cr Pending Withdrawal Escrow (2030)
 */
export function createWithdrawalHoldTransaction(
  withdrawal: WithdrawalRequest,
  wallet: Wallet
): LedgerTransaction {
  if (wallet.availableBalance < withdrawal.amount) {
    throw new Error(
      `الرصيد المتاح غير كافٍ للسحب. المطلوب: ${withdrawal.amount.toLocaleString()} د.ع، المتوفر: ${wallet.availableBalance.toLocaleString()} د.ع`
    );
  }

  return createBalancedTransaction({
    transactionType: 'withdrawal_hold',
    description: `Hold ${withdrawal.amount} IQD for withdrawal request ${withdrawal.id}`,
    descriptionAr: `حجز مبلغ ${withdrawal.amount.toLocaleString()} د.ع لطلب السحب رقم ${withdrawal.id}`,
    referenceType: 'withdrawal',
    referenceId: withdrawal.id,
    initiatorId: withdrawal.accountId,
    initiatorEmail: withdrawal.accountName,
    entries: [
      { accountCode: '2010', entryType: 'debit', amount: withdrawal.amount },
      { accountCode: '2030', entryType: 'credit', amount: withdrawal.amount },
    ],
  });
}

/**
 * 5. Withdrawal Settlement (Payment Executed by Admin):
 * Dr Pending Withdrawal Escrow (2030)
 * Cr Platform Cash (1010) for net payout
 * Cr Platform Fee Revenue (4020) if fee applies
 */
export function createWithdrawalSettlementTransaction(
  withdrawal: WithdrawalRequest,
  adminId: string,
  adminEmail: string
): LedgerTransaction {
  const entries: { accountCode: string; entryType: 'debit' | 'credit'; amount: number }[] = [
    { accountCode: '2030', entryType: 'debit', amount: withdrawal.amount },
    { accountCode: '1010', entryType: 'credit', amount: withdrawal.netPayoutAmount },
  ];

  if (withdrawal.feeAmount > 0) {
    entries.push({ accountCode: '4020', entryType: 'credit', amount: withdrawal.feeAmount });
  }

  return createBalancedTransaction({
    transactionType: 'withdrawal_settlement',
    description: `Settled withdrawal ${withdrawal.id} (${withdrawal.netPayoutAmount} IQD sent to ${withdrawal.recipientAccountNumber})`,
    descriptionAr: `تنفيذ تسوية وصرف السحب ${withdrawal.id} بمبلغ صافي ${withdrawal.netPayoutAmount.toLocaleString()} د.ع إلى ${withdrawal.recipientAccountNumber}`,
    referenceType: 'withdrawal',
    referenceId: withdrawal.id,
    initiatorId: adminId,
    initiatorEmail: adminEmail,
    entries,
  });
}

/**
 * 6. Withdrawal Rejection Refund:
 * Returns held funds from escrow back to User Wallet
 * Dr Pending Withdrawal Escrow (2030)
 * Cr User Wallet (2010)
 */
export function createWithdrawalRefundTransaction(
  withdrawal: WithdrawalRequest,
  reason: string,
  adminId: string,
  adminEmail: string
): LedgerTransaction {
  return createBalancedTransaction({
    transactionType: 'withdrawal_refund',
    description: `Refunded rejected withdrawal ${withdrawal.id}. Reason: ${reason}`,
    descriptionAr: `إرجاع مبلغ السحب المرفوض ${withdrawal.id} إلى المحفظة المتاحة. السبب: ${reason}`,
    referenceType: 'withdrawal',
    referenceId: withdrawal.id,
    initiatorId: adminId,
    initiatorEmail: adminEmail,
    entries: [
      { accountCode: '2030', entryType: 'debit', amount: withdrawal.amount },
      { accountCode: '2010', entryType: 'credit', amount: withdrawal.amount },
    ],
  });
}

/**
 * 7. Transaction Reversal:
 * Creates exact inverted entries for an existing transaction
 */
export function createReversalTransaction(
  originalTx: LedgerTransaction,
  reason: string,
  adminId: string,
  adminEmail: string
): LedgerTransaction {
  if (originalTx.status === 'reversed') {
    throw new Error(`هذه المعاملة تم عكسها مسبقاً برقم: ${originalTx.reversalTransactionId}`);
  }

  // Reverse entries: debit becomes credit, credit becomes debit
  const reversedEntries = originalTx.entries.map((entry) => ({
    accountCode: entry.accountCode,
    entryType: entry.entryType === 'debit' ? ('credit' as const) : ('debit' as const),
    amount: entry.amount,
  }));

  const reversalTx = createBalancedTransaction({
    transactionType: 'reversal',
    description: `Reversal of transaction #${originalTx.id}. Reason: ${reason}`,
    descriptionAr: `قيد عكسي للمعاملة رقم #${originalTx.id}. سبب العكس: ${reason}`,
    referenceType: originalTx.referenceType,
    referenceId: originalTx.referenceId,
    initiatorId: adminId,
    initiatorEmail: adminEmail,
    entries: reversedEntries,
  });

  reversalTx.reversalTransactionId = originalTx.id;
  reversalTx.reversalReason = reason;

  return reversalTx;
}
