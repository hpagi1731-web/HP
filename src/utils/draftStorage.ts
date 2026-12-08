import {
  computeBusinessProgress,
  createEmptyBusinessFormData,
} from '../data/businessSampleData';
import {
  computeCashSalaryProgress,
  createEmptyCashSalaryFormData,
} from '../data/cashSalarySampleData';
import { computeProgress, createEmptyFormData } from '../data/sampleData';
import type { BusinessPDFormData } from '../types/businessPdForm';
import type { CashSalaryFormData } from '../types/cashSalaryForm';
import type { ActiveDraftMap, PDTab, SavedDraft } from '../types/drafts';
import type { PDFormData } from '../types/pdForm';

export const DRAFTS_STORAGE_KEY = 'pd_saved_drafts_v1';
export const ACTIVE_DRAFT_IDS_KEY = 'pd_active_draft_ids_v1';
export const ACTIVE_TAB_KEY = 'pd_active_tab_v1';

const LEGACY_SALARIED_KEY = 'pd_salaried_form_draft_v2';
const LEGACY_BUSINESS_KEY = 'pd_business_form_draft_v1';
const LEGACY_CASH_SALARY_KEY = 'pd_cash_salary_draft_v1';

export function createDraftId(): string {
  return `draft_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function sanitizeSalariedData(raw: Partial<PDFormData>): PDFormData {
  const base = createEmptyFormData();
  return {
    ...base,
    ...raw,
    coApplicants: Array.isArray(raw.coApplicants)
      ? raw.coApplicants
      : base.coApplicants,
    priorWork: Array.isArray(raw.priorWork) ? raw.priorWork : base.priorWork,
    otherIncome: Array.isArray(raw.otherIncome)
      ? raw.otherIncome
      : base.otherIncome,
    bankingDetails: Array.isArray(raw.bankingDetails)
      ? raw.bankingDetails
      : base.bankingDetails,
    otherLoans: Array.isArray(raw.otherLoans)
      ? raw.otherLoans
      : base.otherLoans,
    assetsAndInvestments: Array.isArray(raw.assetsAndInvestments)
      ? raw.assetsAndInvestments
      : base.assetsAndInvestments,
    ocrSources: Array.isArray(raw.ocrSources)
      ? raw.ocrSources
      : base.ocrSources,
    references: Array.isArray(raw.references)
      ? raw.references
      : base.references,
  };
}

export function sanitizeBusinessData(
  raw: Partial<BusinessPDFormData>,
): BusinessPDFormData {
  const base = createEmptyBusinessFormData();
  return {
    ...base,
    ...raw,
    registrations: Array.isArray(raw.registrations)
      ? raw.registrations
      : base.registrations,
    documentsVerified: Array.isArray(raw.documentsVerified)
      ? raw.documentsVerified
      : base.documentsVerified,
    businessIncomes: Array.isArray(raw.businessIncomes)
      ? raw.businessIncomes
      : base.businessIncomes,
    businessExpenses: Array.isArray(raw.businessExpenses)
      ? raw.businessExpenses
      : base.businessExpenses,
    additionalIncomes: Array.isArray(raw.additionalIncomes)
      ? raw.additionalIncomes
      : base.additionalIncomes,
    coAppClubbedIncomes: Array.isArray(raw.coAppClubbedIncomes)
      ? raw.coAppClubbedIncomes
      : base.coAppClubbedIncomes,
    householdExpenses: Array.isArray(raw.householdExpenses)
      ? raw.householdExpenses
      : base.householdExpenses,
    existingLoans: Array.isArray(raw.existingLoans)
      ? raw.existingLoans
      : base.existingLoans,
    personalAssets: Array.isArray(raw.personalAssets)
      ? raw.personalAssets
      : base.personalAssets,
    businessReferences: Array.isArray(raw.businessReferences)
      ? raw.businessReferences
      : base.businessReferences,
    tpcChecks: Array.isArray(raw.tpcChecks) ? raw.tpcChecks : base.tpcChecks,
  };
}

export function sanitizeCashSalaryData(
  raw: Partial<CashSalaryFormData>,
): CashSalaryFormData {
  const base = createEmptyCashSalaryFormData();
  return {
    ...base,
    ...raw,
    salaryRecordFormats: Array.isArray(raw.salaryRecordFormats)
      ? raw.salaryRecordFormats
      : base.salaryRecordFormats,
  };
}

export function createNewDraft(
  tab: 'salaried',
  initialData?: PDFormData,
): Extract<SavedDraft, { tab: 'salaried' }>;
export function createNewDraft(
  tab: 'business',
  initialData?: BusinessPDFormData,
): Extract<SavedDraft, { tab: 'business' }>;
export function createNewDraft(
  tab: 'cash_salary',
  initialData?: CashSalaryFormData,
): Extract<SavedDraft, { tab: 'cash_salary' }>;
export function createNewDraft(
  tab: PDTab,
  initialData?: PDFormData | BusinessPDFormData | CashSalaryFormData,
): SavedDraft;
export function createNewDraft(
  tab: PDTab,
  initialData?: PDFormData | BusinessPDFormData | CashSalaryFormData,
): SavedDraft {
  const now = new Date().toISOString();
  const id = createDraftId();
  if (tab === 'salaried') {
    return {
      id,
      tab: 'salaried',
      createdAt: now,
      updatedAt: now,
      data: initialData
        ? sanitizeSalariedData(initialData as Partial<PDFormData>)
        : createEmptyFormData(),
    };
  }
  if (tab === 'business') {
    return {
      id,
      tab: 'business',
      createdAt: now,
      updatedAt: now,
      data: initialData
        ? sanitizeBusinessData(initialData as Partial<BusinessPDFormData>)
        : createEmptyBusinessFormData(),
    };
  }
  return {
    id,
    tab: 'cash_salary',
    createdAt: now,
    updatedAt: now,
    data: initialData
      ? sanitizeCashSalaryData(initialData as Partial<CashSalaryFormData>)
      : createEmptyCashSalaryFormData(),
  };
}

export function cloneDraft(source: SavedDraft): SavedDraft {
  const copiedData = JSON.parse(JSON.stringify(source.data));
  return createNewDraft(source.tab, copiedData);
}

export function getTabLabel(tab: PDTab): string {
  if (tab === 'salaried') return 'Bank Credited Salaried';
  if (tab === 'business') return 'Business PD';
  return 'Cash Salary Verification';
}

export function getTabShortLabel(tab: PDTab): string {
  if (tab === 'salaried') return 'Salaried PD';
  if (tab === 'business') return 'Business PD';
  return 'Cash Salary';
}

export interface DraftSummaryMeta {
  title: string;
  appNo: string;
  applicantName: string;
  tabLabel: string;
  tabShortLabel: string;
  percent: number;
  filled: number;
  total: number;
}

export function getDraftSummaryMeta(draft: SavedDraft): DraftSummaryMeta {
  let filled = 0;
  let total = 0;
  let percent = 0;
  let applicantName = '';
  let appNo = '';

  if (draft.tab === 'salaried') {
    const p = computeProgress(draft.data);
    filled = p.totalFilled;
    total = p.totalFields;
    percent = p.overallPercent;
    applicantName = draft.data.applicantName.trim();
    appNo = draft.data.appNo.trim();
  } else if (draft.tab === 'business') {
    const p = computeBusinessProgress(draft.data);
    filled = p.totalFilled;
    total = p.totalFields;
    percent = p.overallPercent;
    applicantName = draft.data.applicantName.trim();
    appNo = draft.data.appNo.trim();
  } else {
    const p = computeCashSalaryProgress(draft.data);
    filled = p.totalFilled;
    total = p.totalFields;
    percent = p.overallPercent;
    applicantName = draft.data.applicantName.trim();
    appNo = draft.data.appNo.trim();
  }

  const title =
    applicantName || (appNo ? `Application ${appNo}` : 'Untitled Draft');

  return {
    title,
    appNo,
    applicantName,
    tabLabel: getTabLabel(draft.tab),
    tabShortLabel: getTabShortLabel(draft.tab),
    percent,
    filled,
    total,
  };
}

export function formatDraftTimestamp(iso: string): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    const now = new Date();
    const isSameDay =
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth() &&
      date.getDate() === now.getDate();

    const timePart = date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    if (isSameDay) {
      return `Today, ${timePart}`;
    }

    const datePart = date.toLocaleDateString([], {
      day: '2-digit',
      month: 'short',
    });
    return `${datePart}, ${timePart}`;
  } catch {
    return '';
  }
}

export function loadInitialTab(): PDTab {
  try {
    const saved = localStorage.getItem(ACTIVE_TAB_KEY);
    if (
      saved === 'business' ||
      saved === 'salaried' ||
      saved === 'cash_salary'
    ) {
      return saved;
    }
  } catch {
    // ignore
  }
  return 'salaried';
}

function sanitizeStoredDraft(item: unknown): SavedDraft | null {
  if (!item || typeof item !== 'object') return null;
  const candidate = item as Record<string, unknown>;
  const id = typeof candidate.id === 'string' && candidate.id ? candidate.id : createDraftId();
  const createdAt =
    typeof candidate.createdAt === 'string'
      ? candidate.createdAt
      : new Date().toISOString();
  const updatedAt =
    typeof candidate.updatedAt === 'string' ? candidate.updatedAt : createdAt;
  const rawData =
    candidate.data && typeof candidate.data === 'object' ? candidate.data : {};

  if (candidate.tab === 'salaried') {
    return {
      id,
      tab: 'salaried',
      createdAt,
      updatedAt,
      data: sanitizeSalariedData(rawData as Partial<PDFormData>),
    };
  }
  if (candidate.tab === 'business') {
    return {
      id,
      tab: 'business',
      createdAt,
      updatedAt,
      data: sanitizeBusinessData(rawData as Partial<BusinessPDFormData>),
    };
  }
  if (candidate.tab === 'cash_salary') {
    return {
      id,
      tab: 'cash_salary',
      createdAt,
      updatedAt,
      data: sanitizeCashSalaryData(rawData as Partial<CashSalaryFormData>),
    };
  }
  return null;
}

export function loadInitialDraftStore(initialTab: PDTab): {
  drafts: SavedDraft[];
  activeDraftIds: ActiveDraftMap;
} {
  try {
    const rawList = localStorage.getItem(DRAFTS_STORAGE_KEY);
    if (rawList) {
      const parsedList = JSON.parse(rawList);
      if (Array.isArray(parsedList)) {
        const drafts = parsedList
          .map(sanitizeStoredDraft)
          .filter((d): d is SavedDraft => d !== null);

        let activeDraftIds: ActiveDraftMap = {};
        try {
          const rawActive = localStorage.getItem(ACTIVE_DRAFT_IDS_KEY);
          if (rawActive) {
            const parsedActive = JSON.parse(rawActive) as ActiveDraftMap;
            if (parsedActive && typeof parsedActive === 'object') {
              activeDraftIds = parsedActive;
            }
          }
        } catch {
          // ignore
        }

        // Ensure valid active draft exists for initialTab
        const currentTabDrafts = drafts.filter((d) => d.tab === initialTab);
        const activeIdForTab = activeDraftIds[initialTab];
        const hasValidActive =
          activeIdForTab && currentTabDrafts.some((d) => d.id === activeIdForTab);

        if (!hasValidActive) {
          if (currentTabDrafts.length > 0) {
            activeDraftIds[initialTab] = currentTabDrafts[0].id;
          } else {
            const fresh = createNewDraft(initialTab);
            drafts.unshift(fresh);
            activeDraftIds[initialTab] = fresh.id;
          }
        }

        return { drafts, activeDraftIds };
      }
    }
  } catch {
    // fall through to migration
  }

  // First-time migration from legacy single-draft keys
  const migrated: SavedDraft[] = [];
  const activeDraftIds: ActiveDraftMap = {};

  const tryMigrate = (
    key: string,
    tab: PDTab,
    isPopulated: (draft: SavedDraft) => boolean,
  ) => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return;
      const draft = createNewDraft(tab, parsed);
      if (isPopulated(draft)) {
        migrated.push(draft);
        activeDraftIds[tab] = draft.id;
      }
    } catch {
      // ignore
    }
  };

  tryMigrate(
    LEGACY_SALARIED_KEY,
    'salaried',
    (d) => getDraftSummaryMeta(d).filled > 0,
  );
  tryMigrate(
    LEGACY_BUSINESS_KEY,
    'business',
    (d) => getDraftSummaryMeta(d).filled > 0,
  );
  tryMigrate(
    LEGACY_CASH_SALARY_KEY,
    'cash_salary',
    (d) => getDraftSummaryMeta(d).filled > 0,
  );

  if (!activeDraftIds[initialTab]) {
    const fresh = createNewDraft(initialTab);
    migrated.unshift(fresh);
    activeDraftIds[initialTab] = fresh.id;
  }

  return { drafts: migrated, activeDraftIds };
}
