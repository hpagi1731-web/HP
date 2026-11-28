import {
  Banknote,
  Briefcase,
  Building2,
  CheckCircle2,
  Download,
  FileDown,
  FileUp,
  Printer,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BusinessPDForm,
  type BusinessScalarKey,
  type BusinessTableKey,
} from './components/BusinessPDForm';
import {
  CashSalaryForm,
  type CashSalaryScalarKey,
} from './components/CashSalaryForm';
import { DynamicTable, type TableColumn } from './components/DynamicTable';
import {
  ConfirmDialog,
  Field,
  SectionCard,
  SelectInput,
  SubSection,
  TextAreaInput,
  TextInput,
} from './components/FormPrimitives';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import {
  BUSINESS_SECTIONS,
  computeBusinessFinancials,
  computeBusinessProgress,
  createEmptyAdditionalIncome,
  createEmptyBusinessExistingLoan,
  createEmptyBusinessExpense,
  createEmptyBusinessFormData,
  createEmptyBusinessIncome,
  createEmptyBusinessReference,
  createEmptyCoAppClubbedIncome,
  createEmptyDocVerified,
  createEmptyHouseholdExpense,
  createEmptyPersonalAsset,
  createEmptyRegistration,
  createEmptyTpcCheck,
  createSampleBusinessFormData,
} from './data/businessSampleData';
import {
  CASH_SALARY_SECTIONS,
  computeCashSalaryProgress,
  computeCashSalarySummary,
  createEmptyCashSalaryFormData,
  createSampleCashSalaryFormData,
} from './data/cashSalarySampleData';
import {
  SECTIONS,
  computeFinancialSummary,
  computeProgress,
  createEmptyAssetInvestment,
  createEmptyBankingDetail,
  createEmptyCoApplicant,
  createEmptyFormData,
  createEmptyOcrSource,
  createEmptyOtherIncome,
  createEmptyOtherLoan,
  createEmptyPriorWork,
  createEmptyReference,
  createSampleFormData,
  formatINR,
} from './data/sampleData';
import type { BusinessPDFormData } from './types/businessPdForm';
import type {
  CashSalaryFormData,
  SalaryRecordFormat,
} from './types/cashSalaryForm';
import type {
  AssetInvestmentRow,
  BankingDetailRow,
  CoApplicantRow,
  OcrSourceRow,
  OtherIncomeRow,
  OtherLoanRow,
  PDFormData,
  PriorWorkRow,
  ReferenceRow,
} from './types/pdForm';
import { exportBusinessPDReportPdf } from './utils/businessPdfGenerator';
import { exportCashSalaryReportPdf } from './utils/cashSalaryPdfGenerator';
import { exportPDReportPdf } from './utils/pdfGenerator';

type PDTab = 'salaried' | 'business' | 'cash_salary';

const SALARIED_STORAGE_KEY = 'pd_salaried_form_draft_v2';
const BUSINESS_STORAGE_KEY = 'pd_business_form_draft_v1';
const CASH_SALARY_STORAGE_KEY = 'pd_cash_salary_draft_v1';
const ACTIVE_TAB_KEY = 'pd_active_tab_v1';

type TableFieldKey =
  | 'coApplicants'
  | 'priorWork'
  | 'otherIncome'
  | 'bankingDetails'
  | 'otherLoans'
  | 'assetsAndInvestments'
  | 'ocrSources'
  | 'references';

type ScalarFieldKey = Exclude<keyof PDFormData, TableFieldKey>;

function loadInitialTab(): PDTab {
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

function getDefaultSectionForTab(tab: PDTab): string {
  if (tab === 'business') return 'bsec-overview';
  if (tab === 'cash_salary') return 'csec-overview';
  return 'sec-header';
}

function loadInitialSalariedData(): PDFormData {
  try {
    const raw = localStorage.getItem(SALARIED_STORAGE_KEY);
    if (!raw) return createEmptyFormData();
    const parsed = JSON.parse(raw) as Partial<PDFormData>;
    const base = createEmptyFormData();
    return {
      ...base,
      ...parsed,
      coApplicants: Array.isArray(parsed.coApplicants)
        ? parsed.coApplicants
        : base.coApplicants,
      priorWork: Array.isArray(parsed.priorWork) ? parsed.priorWork : base.priorWork,
      otherIncome: Array.isArray(parsed.otherIncome)
        ? parsed.otherIncome
        : base.otherIncome,
      bankingDetails: Array.isArray(parsed.bankingDetails)
        ? parsed.bankingDetails
        : base.bankingDetails,
      otherLoans: Array.isArray(parsed.otherLoans)
        ? parsed.otherLoans
        : base.otherLoans,
      assetsAndInvestments: Array.isArray(parsed.assetsAndInvestments)
        ? parsed.assetsAndInvestments
        : base.assetsAndInvestments,
      ocrSources: Array.isArray(parsed.ocrSources)
        ? parsed.ocrSources
        : base.ocrSources,
      references: Array.isArray(parsed.references)
        ? parsed.references
        : base.references,
    };
  } catch {
    return createEmptyFormData();
  }
}

function loadInitialBusinessData(): BusinessPDFormData {
  try {
    const raw = localStorage.getItem(BUSINESS_STORAGE_KEY);
    if (!raw) return createEmptyBusinessFormData();
    const parsed = JSON.parse(raw) as Partial<BusinessPDFormData>;
    const base = createEmptyBusinessFormData();
    return {
      ...base,
      ...parsed,
      registrations: Array.isArray(parsed.registrations)
        ? parsed.registrations
        : base.registrations,
      documentsVerified: Array.isArray(parsed.documentsVerified)
        ? parsed.documentsVerified
        : base.documentsVerified,
      businessIncomes: Array.isArray(parsed.businessIncomes)
        ? parsed.businessIncomes
        : base.businessIncomes,
      businessExpenses: Array.isArray(parsed.businessExpenses)
        ? parsed.businessExpenses
        : base.businessExpenses,
      additionalIncomes: Array.isArray(parsed.additionalIncomes)
        ? parsed.additionalIncomes
        : base.additionalIncomes,
      coAppClubbedIncomes: Array.isArray(parsed.coAppClubbedIncomes)
        ? parsed.coAppClubbedIncomes
        : base.coAppClubbedIncomes,
      householdExpenses: Array.isArray(parsed.householdExpenses)
        ? parsed.householdExpenses
        : base.householdExpenses,
      existingLoans: Array.isArray(parsed.existingLoans)
        ? parsed.existingLoans
        : base.existingLoans,
      personalAssets: Array.isArray(parsed.personalAssets)
        ? parsed.personalAssets
        : base.personalAssets,
      businessReferences: Array.isArray(parsed.businessReferences)
        ? parsed.businessReferences
        : base.businessReferences,
      tpcChecks: Array.isArray(parsed.tpcChecks) ? parsed.tpcChecks : base.tpcChecks,
    };
  } catch {
    return createEmptyBusinessFormData();
  }
}

function loadInitialCashSalaryData(): CashSalaryFormData {
  try {
    const raw = localStorage.getItem(CASH_SALARY_STORAGE_KEY);
    if (!raw) return createEmptyCashSalaryFormData();
    const parsed = JSON.parse(raw) as Partial<CashSalaryFormData>;
    const base = createEmptyCashSalaryFormData();
    return {
      ...base,
      ...parsed,
      salaryRecordFormats: Array.isArray(parsed.salaryRecordFormats)
        ? parsed.salaryRecordFormats
        : base.salaryRecordFormats,
    };
  } catch {
    return createEmptyCashSalaryFormData();
  }
}

const CO_APPLICANT_COLUMNS: TableColumn<CoApplicantRow>[] = [
  { key: 'name', label: 'Name', placeholder: 'Co-applicant name' },
  {
    key: 'relation',
    label: 'Relation with App',
    placeholder: 'e.g., Spouse / Father / Mother',
  },
  {
    key: 'propertyOwner',
    label: 'Property Owner (Yes/No)',
    type: 'select',
    options: ['Yes', 'No'],
    widthClass: 'w-44',
  },
];

const PRIOR_WORK_COLUMNS: TableColumn<PriorWorkRow>[] = [
  { key: 'employerName', label: 'Employer Name', placeholder: 'Previous employer' },
  {
    key: 'periodOfEmployment',
    label: 'Period of Employment',
    placeholder: 'e.g., Jul 2020 – Mar 2022',
    widthClass: 'w-44',
  },
  { key: 'designation', label: 'Designation', placeholder: 'Role held' },
  { key: 'remarks', label: 'Remarks', placeholder: 'Remarks' },
];

const OTHER_INCOME_COLUMNS: TableColumn<OtherIncomeRow>[] = [
  { key: 'incomeType', label: 'Income Type', placeholder: 'e.g., Bonus / Rental' },
  { key: 'source', label: 'Source', placeholder: 'Source of income' },
  {
    key: 'amount',
    label: 'Amount',
    placeholder: 'e.g., 2,40,000',
    mono: true,
    widthClass: 'w-40',
  },
  { key: 'remarks', label: 'Remarks', placeholder: 'Remarks' },
];

const BANKING_DETAILS_COLUMNS: TableColumn<BankingDetailRow>[] = [
  { key: 'bankName', label: 'Name of Bank', placeholder: 'Bank & branch name' },
  {
    key: 'accountNumber',
    label: 'Account Number',
    placeholder: 'Account no.',
    mono: true,
    widthClass: 'w-40',
  },
  {
    key: 'accountType',
    label: 'Type of Account',
    placeholder: 'Salary / Savings',
    widthClass: 'w-36',
  },
  {
    key: 'repaymentBank',
    label: 'Repayment Bank',
    type: 'select',
    options: ['Yes', 'No'],
    widthClass: 'w-32',
  },
  { key: 'clarification', label: 'Clarification', placeholder: 'Observations / remarks' },
];

const OTHER_LOAN_COLUMNS: TableColumn<OtherLoanRow>[] = [
  { key: 'loanType', label: 'Loan Type', placeholder: 'Loan type', widthClass: 'w-32' },
  { key: 'financier', label: 'Financier', placeholder: 'Bank / NBFC', widthClass: 'w-32' },
  {
    key: 'amount',
    label: 'Amount',
    placeholder: 'Loan amt',
    mono: true,
    alignRight: true,
    widthClass: 'w-28',
  },
  {
    key: 'tenureYears',
    label: 'Tenure in years',
    placeholder: 'e.g., 3',
    mono: true,
    widthClass: 'w-24',
  },
  {
    key: 'monthlyEmi',
    label: 'Monthly EMI',
    placeholder: 'EMI',
    mono: true,
    alignRight: true,
    widthClass: 'w-28',
  },
  {
    key: 'emiBounces',
    label: 'No of EMI bounces',
    placeholder: '0',
    mono: true,
    widthClass: 'w-24',
  },
  {
    key: 'bounceReason',
    label: 'Reason for EMI bounces',
    placeholder: 'Reason / N/A',
  },
];

const ASSET_INVESTMENT_COLUMNS: TableColumn<AssetInvestmentRow>[] = [
  { key: 'assetName', label: 'Asset Name', placeholder: 'e.g., FD / Mutual Funds / Gold' },
  {
    key: 'approxValue',
    label: 'Approx. Value',
    placeholder: 'e.g., 8,50,000',
    mono: true,
    alignRight: true,
    widthClass: 'w-40',
  },
  { key: 'remarks', label: 'Remarks', placeholder: 'Remarks / proof' },
];

const OCR_SOURCE_COLUMNS: TableColumn<OcrSourceRow>[] = [
  { key: 'source', label: 'Source of OCR', placeholder: 'e.g., Savings / FD / Paid to Builder' },
  {
    key: 'amount',
    label: 'Amount',
    placeholder: 'e.g., 8,50,000',
    mono: true,
    alignRight: true,
    widthClass: 'w-44',
  },
];

const REFERENCE_COLUMNS: TableColumn<ReferenceRow>[] = [
  { key: 'name', label: 'Name', placeholder: 'Reference full name' },
  { key: 'relation', label: 'Relation', placeholder: 'Colleague / Relative / Friend', widthClass: 'w-44' },
  {
    key: 'mobileNo',
    label: 'Mobile No.',
    type: 'tel',
    placeholder: '10-digit mobile',
    mono: true,
    widthClass: 'w-40',
  },
  {
    key: 'refCheckStatus',
    label: 'Ref. Check Status',
    placeholder: 'Positive / Negative / Pending',
  },
];

const SALARIED_TOP_NAV = [
  { id: 'sec-header', label: 'Overview' },
  { id: 'sec-applicant', label: 'Applicant' },
  { id: 'sec-personal', label: 'Personal' },
  { id: 'sec-financial', label: 'Financial' },
  { id: 'sec-property', label: 'Property' },
  { id: 'sec-status', label: 'Final Status' },
];

const BUSINESS_TOP_NAV = [
  { id: 'bsec-overview', label: 'Overview' },
  { id: 'bsec-business', label: 'Business' },
  { id: 'bsec-other', label: 'Other & Docs' },
  { id: 'bsec-financial', label: 'Financial' },
  { id: 'bsec-property', label: 'Property' },
  { id: 'bsec-status', label: 'Final Status' },
];

const CASH_SALARY_TOP_NAV = [
  { id: 'csec-overview', label: 'Overview' },
  { id: 'csec-employer', label: 'Employer' },
  { id: 'csec-official', label: 'Official' },
  { id: 'csec-employee', label: 'Employee' },
  { id: 'csec-outcome', label: 'Verification' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<PDTab>(loadInitialTab);
  const [formData, setFormData] = useState<PDFormData>(loadInitialSalariedData);
  const [businessData, setBusinessData] = useState<BusinessPDFormData>(
    loadInitialBusinessData,
  );
  const [cashSalaryData, setCashSalaryData] = useState<CashSalaryFormData>(
    loadInitialCashSalaryData,
  );
  const [activeSection, setActiveSection] = useState<string>(() =>
    getDefaultSectionForTab(loadInitialTab()),
  );
  const [clearModalOpen, setClearModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [lastSavedTime, setLastSavedTime] = useState<string>('');
  const importInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(ACTIVE_TAB_KEY, activeTab);
    } catch {
      // ignore
    }
  }, [activeTab]);

  useEffect(() => {
    try {
      localStorage.setItem(SALARIED_STORAGE_KEY, JSON.stringify(formData));
      setLastSavedTime(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      );
    } catch {
      // ignore
    }
  }, [formData]);

  useEffect(() => {
    try {
      localStorage.setItem(BUSINESS_STORAGE_KEY, JSON.stringify(businessData));
      setLastSavedTime(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      );
    } catch {
      // ignore
    }
  }, [businessData]);

  useEffect(() => {
    try {
      localStorage.setItem(
        CASH_SALARY_STORAGE_KEY,
        JSON.stringify(cashSalaryData),
      );
      setLastSavedTime(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      );
    } catch {
      // ignore
    }
  }, [cashSalaryData]);

  const currentSections =
    activeTab === 'salaried'
      ? SECTIONS
      : activeTab === 'business'
        ? BUSINESS_SECTIONS
        : CASH_SALARY_SECTIONS;
  const topNavLinks =
    activeTab === 'salaried'
      ? SALARIED_TOP_NAV
      : activeTab === 'business'
        ? BUSINESS_TOP_NAV
        : CASH_SALARY_TOP_NAV;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-96px 0px -55% 0px', threshold: 0.05 },
    );

    currentSections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeTab, currentSections]);

  const salariedProgress = useMemo(() => computeProgress(formData), [formData]);
  const salariedFinancials = useMemo(
    () => computeFinancialSummary(formData),
    [formData],
  );
  const businessProgress = useMemo(
    () => computeBusinessProgress(businessData),
    [businessData],
  );
  const businessFinancials = useMemo(
    () => computeBusinessFinancials(businessData),
    [businessData],
  );
  const cashSalaryProgress = useMemo(
    () => computeCashSalaryProgress(cashSalaryData),
    [cashSalaryData],
  );
  const cashSalarySummary = useMemo(
    () => computeCashSalarySummary(cashSalaryData),
    [cashSalaryData],
  );

  const activeOverallPercent =
    activeTab === 'salaried'
      ? salariedProgress.overallPercent
      : activeTab === 'business'
        ? businessProgress.overallPercent
        : cashSalaryProgress.overallPercent;
  const activeTotalFilled =
    activeTab === 'salaried'
      ? salariedProgress.totalFilled
      : activeTab === 'business'
        ? businessProgress.totalFilled
        : cashSalaryProgress.totalFilled;
  const activeTotalFields =
    activeTab === 'salaried'
      ? salariedProgress.totalFields
      : activeTab === 'business'
        ? businessProgress.totalFields
        : cashSalaryProgress.totalFields;

  // Salaried form handlers
  const updateField = useCallback((key: ScalarFieldKey, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  }, []);

  const updateTableRow = useCallback(
    <K extends TableFieldKey>(
      tableKey: K,
      rowId: string,
      field: keyof PDFormData[K][number],
      value: string,
    ) => {
      setFormData((prev) => ({
        ...prev,
        [tableKey]: (prev[tableKey] as Array<{ id: string }>).map((row) =>
          row.id === rowId ? { ...row, [field]: value } : row,
        ),
      }));
    },
    [],
  );

  const addTableRow = useCallback((tableKey: TableFieldKey) => {
    setFormData((prev) => {
      switch (tableKey) {
        case 'coApplicants':
          return {
            ...prev,
            coApplicants: [...prev.coApplicants, createEmptyCoApplicant()],
          };
        case 'priorWork':
          return { ...prev, priorWork: [...prev.priorWork, createEmptyPriorWork()] };
        case 'otherIncome':
          return {
            ...prev,
            otherIncome: [...prev.otherIncome, createEmptyOtherIncome()],
          };
        case 'bankingDetails':
          return {
            ...prev,
            bankingDetails: [...prev.bankingDetails, createEmptyBankingDetail()],
          };
        case 'otherLoans':
          return {
            ...prev,
            otherLoans: [...prev.otherLoans, createEmptyOtherLoan()],
          };
        case 'assetsAndInvestments':
          return {
            ...prev,
            assetsAndInvestments: [
              ...prev.assetsAndInvestments,
              createEmptyAssetInvestment(),
            ],
          };
        case 'ocrSources':
          return {
            ...prev,
            ocrSources: [...prev.ocrSources, createEmptyOcrSource()],
          };
        case 'references':
          return {
            ...prev,
            references: [...prev.references, createEmptyReference()],
          };
      }
    });
  }, []);

  const removeTableRow = useCallback((tableKey: TableFieldKey, rowId: string) => {
    setFormData((prev) => ({
      ...prev,
      [tableKey]: (prev[tableKey] as Array<{ id: string }>).filter(
        (row) => row.id !== rowId,
      ),
    }));
  }, []);

  // Business form handlers
  const updateBusinessField = useCallback(
    (key: BusinessScalarKey, value: string) => {
      setBusinessData((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const updateBusinessRow = useCallback(
    <K extends BusinessTableKey>(
      tableKey: K,
      rowId: string,
      field: keyof BusinessPDFormData[K][number],
      value: string,
    ) => {
      setBusinessData((prev) => ({
        ...prev,
        [tableKey]: (prev[tableKey] as Array<{ id: string }>).map((row) =>
          row.id === rowId ? { ...row, [field]: value } : row,
        ),
      }));
    },
    [],
  );

  const addBusinessRow = useCallback((tableKey: BusinessTableKey) => {
    setBusinessData((prev) => {
      switch (tableKey) {
        case 'registrations':
          return {
            ...prev,
            registrations: [...prev.registrations, createEmptyRegistration()],
          };
        case 'documentsVerified':
          return {
            ...prev,
            documentsVerified: [...prev.documentsVerified, createEmptyDocVerified()],
          };
        case 'businessIncomes':
          return {
            ...prev,
            businessIncomes: [...prev.businessIncomes, createEmptyBusinessIncome()],
          };
        case 'businessExpenses':
          return {
            ...prev,
            businessExpenses: [...prev.businessExpenses, createEmptyBusinessExpense()],
          };
        case 'additionalIncomes':
          return {
            ...prev,
            additionalIncomes: [
              ...prev.additionalIncomes,
              createEmptyAdditionalIncome(),
            ],
          };
        case 'coAppClubbedIncomes':
          return {
            ...prev,
            coAppClubbedIncomes: [
              ...prev.coAppClubbedIncomes,
              createEmptyCoAppClubbedIncome(),
            ],
          };
        case 'householdExpenses':
          return {
            ...prev,
            householdExpenses: [
              ...prev.householdExpenses,
              createEmptyHouseholdExpense(),
            ],
          };
        case 'existingLoans':
          return {
            ...prev,
            existingLoans: [
              ...prev.existingLoans,
              createEmptyBusinessExistingLoan(),
            ],
          };
        case 'personalAssets':
          return {
            ...prev,
            personalAssets: [...prev.personalAssets, createEmptyPersonalAsset()],
          };
        case 'businessReferences':
          return {
            ...prev,
            businessReferences: [
              ...prev.businessReferences,
              createEmptyBusinessReference(),
            ],
          };
        case 'tpcChecks':
          return {
            ...prev,
            tpcChecks: [...prev.tpcChecks, createEmptyTpcCheck()],
          };
      }
    });
  }, []);

  const removeBusinessRow = useCallback(
    (tableKey: BusinessTableKey, rowId: string) => {
      setBusinessData((prev) => ({
        ...prev,
        [tableKey]: (prev[tableKey] as Array<{ id: string }>).filter(
          (row) => row.id !== rowId,
        ),
      }));
    },
    [],
  );

  // Cash Salary Verification form handlers
  const updateCashSalaryField = useCallback(
    (key: CashSalaryScalarKey, value: string) => {
      setCashSalaryData((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const toggleCashSalaryFormat = useCallback((format: SalaryRecordFormat) => {
    setCashSalaryData((prev) => {
      const exists = prev.salaryRecordFormats.includes(format);
      return {
        ...prev,
        salaryRecordFormats: exists
          ? prev.salaryRecordFormats.filter((item) => item !== format)
          : [...prev.salaryRecordFormats, format],
      };
    });
  }, []);

  const handleSwitchTab = useCallback((tab: PDTab) => {
    setActiveTab(tab);
    setActiveSection(getDefaultSectionForTab(tab));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLoadSample = useCallback(() => {
    if (activeTab === 'salaried') {
      setFormData(createSampleFormData());
      showToast('Salaried PD sample data loaded.');
    } else if (activeTab === 'business') {
      setBusinessData(createSampleBusinessFormData());
      showToast('Business PD sample data loaded.');
    } else {
      setCashSalaryData(createSampleCashSalaryFormData());
      showToast('Cash Salary Verification sample data loaded.');
    }
  }, [activeTab, showToast]);

  const handleConfirmClear = useCallback(() => {
    if (activeTab === 'salaried') {
      setFormData(createEmptyFormData());
      showToast('Salaried PD form cleared.');
    } else if (activeTab === 'business') {
      setBusinessData(createEmptyBusinessFormData());
      showToast('Business PD form cleared.');
    } else {
      setCashSalaryData(createEmptyCashSalaryFormData());
      showToast('Cash Salary Verification form cleared.');
    }
    setClearModalOpen(false);
  }, [activeTab, showToast]);

  const handleDownloadPdf = useCallback(() => {
    try {
      const filename =
        activeTab === 'salaried'
          ? exportPDReportPdf(formData)
          : activeTab === 'business'
            ? exportBusinessPDReportPdf(businessData)
            : exportCashSalaryReportPdf(cashSalaryData);
      showToast(`Exported ${filename}`);
    } catch {
      showToast('Could not generate PDF. Please check your entries and try again.');
    }
  }, [activeTab, formData, businessData, cashSalaryData, showToast]);

  const handleExportJson = useCallback(() => {
    const payload =
      activeTab === 'salaried'
        ? formData
        : activeTab === 'business'
          ? businessData
          : cashSalaryData;
    const prefix =
      activeTab === 'salaried'
        ? 'Salaried_PD'
        : activeTab === 'business'
          ? 'Business_PD'
          : 'Cash_Salary_Verification';
    const label =
      activeTab === 'salaried'
        ? 'Salaried PD'
        : activeTab === 'business'
          ? 'Business PD'
          : 'Cash Salary Verification';
    const appNo = payload.appNo || 'Draft';
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${prefix}_Draft_${appNo.replace(/[^a-zA-Z0-9_-]+/g, '_')}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Saved ${label} draft JSON.`);
  }, [activeTab, formData, businessData, cashSalaryData, showToast]);

  const handleImportJson = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result)) as Record<string, unknown>;
          if (activeTab === 'salaried') {
            const base = createEmptyFormData();
            const p = parsed as Partial<PDFormData>;
            setFormData({
              ...base,
              ...p,
              coApplicants: Array.isArray(p.coApplicants)
                ? p.coApplicants
                : base.coApplicants,
              priorWork: Array.isArray(p.priorWork) ? p.priorWork : base.priorWork,
              otherIncome: Array.isArray(p.otherIncome)
                ? p.otherIncome
                : base.otherIncome,
              bankingDetails: Array.isArray(p.bankingDetails)
                ? p.bankingDetails
                : base.bankingDetails,
              otherLoans: Array.isArray(p.otherLoans) ? p.otherLoans : base.otherLoans,
              assetsAndInvestments: Array.isArray(p.assetsAndInvestments)
                ? p.assetsAndInvestments
                : base.assetsAndInvestments,
              ocrSources: Array.isArray(p.ocrSources) ? p.ocrSources : base.ocrSources,
              references: Array.isArray(p.references) ? p.references : base.references,
            });
          } else if (activeTab === 'business') {
            const base = createEmptyBusinessFormData();
            const p = parsed as Partial<BusinessPDFormData>;
            setBusinessData({
              ...base,
              ...p,
              registrations: Array.isArray(p.registrations)
                ? p.registrations
                : base.registrations,
              documentsVerified: Array.isArray(p.documentsVerified)
                ? p.documentsVerified
                : base.documentsVerified,
              businessIncomes: Array.isArray(p.businessIncomes)
                ? p.businessIncomes
                : base.businessIncomes,
              businessExpenses: Array.isArray(p.businessExpenses)
                ? p.businessExpenses
                : base.businessExpenses,
              additionalIncomes: Array.isArray(p.additionalIncomes)
                ? p.additionalIncomes
                : base.additionalIncomes,
              coAppClubbedIncomes: Array.isArray(p.coAppClubbedIncomes)
                ? p.coAppClubbedIncomes
                : base.coAppClubbedIncomes,
              householdExpenses: Array.isArray(p.householdExpenses)
                ? p.householdExpenses
                : base.householdExpenses,
              existingLoans: Array.isArray(p.existingLoans)
                ? p.existingLoans
                : base.existingLoans,
              personalAssets: Array.isArray(p.personalAssets)
                ? p.personalAssets
                : base.personalAssets,
              businessReferences: Array.isArray(p.businessReferences)
                ? p.businessReferences
                : base.businessReferences,
              tpcChecks: Array.isArray(p.tpcChecks) ? p.tpcChecks : base.tpcChecks,
            });
          } else {
            const base = createEmptyCashSalaryFormData();
            const p = parsed as Partial<CashSalaryFormData>;
            setCashSalaryData({
              ...base,
              ...p,
              salaryRecordFormats: Array.isArray(p.salaryRecordFormats)
                ? p.salaryRecordFormats
                : base.salaryRecordFormats,
            });
          }
          showToast(`Imported draft from ${file.name}`);
        } catch {
          showToast('Invalid JSON file. Please select a valid draft export.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    },
    [activeTab, showToast],
  );

  const handleJumpToSection = useCallback((id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar — 3-Zone Contract */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href={`#${getDefaultSectionForTab(activeTab)}`}
            onClick={(e) => {
              e.preventDefault();
              handleJumpToSection(getDefaultSectionForTab(activeTab));
            }}
            className="flex min-w-0 shrink-0 flex-col leading-tight"
          >
            <span className="truncate whitespace-nowrap text-sm font-bold tracking-tight text-slate-900 sm:text-base">
              Hiteshkumar Pagi
            </span>
            <span className="whitespace-nowrap text-[11px] font-medium text-slate-500">
              Personal Discussion
            </span>
          </a>

          <nav
            aria-label="Primary form sections"
            className="hidden items-center gap-5 md:flex"
          >
            {topNavLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleJumpToSection(item.id);
                  }}
                  className={`shrink-0 whitespace-nowrap text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-blue-700 underline decoration-blue-700/60 underline-offset-8'
                      : 'text-slate-600 hover:text-slate-900 hover:underline hover:underline-offset-8'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Desktop SaaS Workspace */}
      <div className="print-full-width mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-8 lg:px-8 lg:py-8">
        {/* Left Sticky Sidebar (Desktop) */}
        <aside className="no-print sticky top-20 hidden flex-col gap-6 lg:flex">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-semibold text-slate-700">
                {activeTab === 'salaried'
                  ? 'Salaried PD Progress'
                  : activeTab === 'business'
                    ? 'Business PD Progress'
                    : 'Verification Progress'}
              </span>
              <span className="font-mono text-sm font-bold text-blue-700 tabular-nums">
                {activeOverallPercent}%
              </span>
            </div>
            <div
              className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
              role="progressbar"
              aria-valuenow={activeOverallPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full origin-left bg-blue-700 transition-transform duration-200"
                style={{ transform: `scaleX(${activeOverallPercent / 100})` }}
              />
            </div>
            <p className="mt-2 font-mono text-xs text-slate-500 tabular-nums">
              {activeTotalFilled} of {activeTotalFields} fields populated
            </p>
          </div>

          <nav
            aria-label="Form section checklist"
            className="rounded-xl border border-slate-200 bg-white p-2"
          >
            <p className="px-2.5 py-2 text-xs font-semibold text-slate-500">
              Report Sections
            </p>
            <ul className="space-y-0.5">
              {currentSections.map((sec) => {
                const isActive = activeSection === sec.id;
                const counts =
                  activeTab === 'salaried'
                    ? salariedProgress.bySection[sec.id as keyof typeof salariedProgress.bySection]
                    : activeTab === 'business'
                      ? businessProgress.bySection[sec.id as keyof typeof businessProgress.bySection]
                      : cashSalaryProgress.bySection[sec.id as keyof typeof cashSalaryProgress.bySection];
                const isComplete = counts && counts.filled >= counts.total && counts.total > 0;
                return (
                  <li key={sec.id}>
                    <button
                      type="button"
                      onClick={() => handleJumpToSection(sec.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                        isActive
                          ? 'bg-blue-50 font-semibold text-blue-800'
                          : 'font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                          {sec.index}
                        </span>
                        <span className="truncate">{sec.shortLabel}</span>
                      </span>
                      {counts && (
                        <span
                          className={`shrink-0 font-mono text-[11px] tabular-nums ${
                            isComplete
                              ? 'font-semibold text-emerald-700'
                              : 'text-slate-400'
                          }`}
                        >
                          {counts.filled}/{counts.total}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Computed Summary strictly from active tab fields */}
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-700">
              {activeTab === 'salaried'
                ? 'Cost & Loan Summary'
                : activeTab === 'business'
                  ? 'Business PD Summary'
                  : 'Verification Summary'}
            </p>
            {activeTab === 'salaried' ? (
              <dl className="mt-3 space-y-2.5 text-xs">
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">Total Property Cost</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatINR(salariedFinancials.totalPropertyCost)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">Loan Applied</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatINR(
                      salariedFinancials.loanApplied || salariedFinancials.loanRequested,
                    )}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">OCR to be Paid</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatINR(salariedFinancials.ocrToBePaid)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">OCR Sources Total</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatINR(salariedFinancials.ocrSourcesTotal)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-slate-500">Est. LTV</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {salariedFinancials.ltvPercent !== null
                      ? `${salariedFinancials.ltvPercent}%`
                      : '—'}
                  </dd>
                </div>
              </dl>
            ) : activeTab === 'business' ? (
              <dl className="mt-3 space-y-2.5 text-xs">
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">Monthly Income</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatINR(businessFinancials.monthlyBusinessIncome)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">Monthly Expenses</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatINR(businessFinancials.monthlyBusinessExpense)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">Net Bus. Surplus</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {businessFinancials.monthlyBusinessIncome > 0
                      ? formatINR(businessFinancials.netMonthlyBusinessSurplus)
                      : '—'}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">Loan Applied</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatINR(businessFinancials.loanApplied)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-slate-500">OCR Total</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatINR(businessFinancials.ocrTotal)}
                  </dd>
                </div>
              </dl>
            ) : (
              <dl className="mt-3 space-y-2.5 text-xs">
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">Salary Drawn</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatINR(cashSalarySummary.salaryDrawn)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">Verified Salary</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatINR(cashSalarySummary.verifiedSalary)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">Employees Sighted</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {cashSalarySummary.employeesSighted}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">Activity Level</dt>
                  <dd className="font-semibold text-slate-900">
                    {cashSalarySummary.activityLevel}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-slate-500">Verification</dt>
                  <dd
                    className={`font-semibold ${
                      cashSalarySummary.verificationStatus === 'Satisfied'
                        ? 'text-emerald-700'
                        : cashSalarySummary.verificationStatus === 'Not-Satisfied'
                          ? 'text-rose-700'
                          : 'text-slate-900'
                    }`}
                  >
                    {cashSalarySummary.verificationStatus}
                  </dd>
                </div>
              </dl>
            )}
          </div>
        </aside>

        {/* Main Content Viewport */}
        <main className="min-w-0 space-y-6 pb-20">
          {/* PD Type Tab Switcher */}
          <div
            role="tablist"
            aria-label="Personal Discussion Type"
            className="no-print inline-flex w-full flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'salaried'}
              onClick={() => handleSwitchTab('salaried')}
              className={`inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:flex-initial ${
                activeTab === 'salaried'
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Bank Credited Salaried</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'business'}
              onClick={() => handleSwitchTab('business')}
              className={`inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:flex-initial ${
                activeTab === 'business'
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Business PD</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'cash_salary'}
              onClick={() => handleSwitchTab('cash_salary')}
              className={`inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:flex-initial ${
                activeTab === 'cash_salary'
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Banknote className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cash Salary Verification</span>
            </button>
          </div>

          {/* Document Header & Workspace Actions */}
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>
                  {activeTab === 'salaried'
                    ? 'Bank Credited Salaried'
                    : activeTab === 'business'
                      ? 'Business Personal Discussion'
                      : 'Cash Salary Employment Verification'}
                </span>
                {lastSavedTime && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="no-print font-mono tabular-nums">
                      Draft saved {lastSavedTime}
                    </span>
                  </>
                )}
              </div>
              <h1
                className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
                style={{ textWrap: 'balance' }}
              >
                {activeTab === 'salaried'
                  ? 'Personal Discussion – Bank Credited Salaried'
                  : activeTab === 'business'
                    ? 'Personal Discussion – Business PD'
                    : 'Cash Salary Verification'}
              </h1>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2">
              <PWAInstallButton />
              <button
                type="button"
                onClick={handleLoadSample}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <Sparkles className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                <span>Sample Data</span>
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save JSON</span>
              </button>
              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Load JSON</span>
              </button>
              <input
                ref={importInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportJson}
                className="hidden"
                aria-label="Import saved JSON draft"
              />
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={() => setClearModalOpen(true)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          {/* Mobile Section Jump Strip */}
          <div className="no-print flex items-center justify-between gap-3 overflow-x-auto pb-1 lg:hidden">
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {currentSections.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => handleJumpToSection(sec.id)}
                    className={`shrink-0 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sec.index}. {sec.shortLabel}
                  </button>
                );
              })}
            </div>
            <span className="shrink-0 font-mono text-xs font-semibold text-blue-700 tabular-nums">
              {activeOverallPercent}%
            </span>
          </div>

          <form
            id="pdForm"
            className="space-y-6"
            autoComplete="off"
            onSubmit={(e) => {
              e.preventDefault();
              handleDownloadPdf();
            }}
          >
            {activeTab === 'business' ? (
              <BusinessPDForm
                data={businessData}
                progress={businessProgress}
                financials={businessFinancials}
                onUpdateField={updateBusinessField}
                onAddRow={addBusinessRow}
                onRemoveRow={removeBusinessRow}
                onUpdateRow={updateBusinessRow}
              />
            ) : activeTab === 'cash_salary' ? (
              <CashSalaryForm
                data={cashSalaryData}
                progress={cashSalaryProgress}
                onUpdateField={updateCashSalaryField}
                onToggleSalaryFormat={toggleCashSalaryFormat}
              />
            ) : (
              <>
                {/* Section 0: Overview */}
                <SectionCard
                  id="sec-header"
                  index="00"
                  title="Application Overview"
                  subtitle="Application number, login date, applicant contact, and property address"
                  filledCount={salariedProgress.bySection['sec-header'].filled}
                  totalCount={salariedProgress.bySection['sec-header'].total}
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <Field id="appNo" label="Application No.">
                      <TextInput
                        id="appNo"
                        value={formData.appNo}
                        onChange={(v) => updateField('appNo', v)}
                        placeholder="e.g., HL-2026-004812"
                        mono
                      />
                    </Field>
                    <Field id="loginDate" label="Login Date">
                      <TextInput
                        id="loginDate"
                        type="date"
                        value={formData.loginDate}
                        onChange={(v) => updateField('loginDate', v)}
                        mono
                      />
                    </Field>
                    <Field id="applicantName" label="Applicant Name">
                      <TextInput
                        id="applicantName"
                        value={formData.applicantName}
                        onChange={(v) => updateField('applicantName', v)}
                        placeholder="Full legal name"
                      />
                    </Field>
                    <Field id="mobileNo" label="Mobile No Applicant">
                      <TextInput
                        id="mobileNo"
                        type="tel"
                        value={formData.mobileNo}
                        onChange={(v) => updateField('mobileNo', v)}
                        placeholder="10-digit mobile number"
                        mono
                      />
                    </Field>
                    <Field id="emailId" label="Email ID">
                      <TextInput
                        id="emailId"
                        type="email"
                        value={formData.emailId}
                        onChange={(v) => updateField('emailId', v)}
                        placeholder="applicant@example.com"
                      />
                    </Field>
                    <Field id="altMobileNo" label="Alternate Mobile No (if any)">
                      <TextInput
                        id="altMobileNo"
                        type="tel"
                        value={formData.altMobileNo}
                        onChange={(v) => updateField('altMobileNo', v)}
                        placeholder="Optional alternate number"
                        mono
                      />
                    </Field>
                    <Field
                      id="headerPropertyAddress"
                      label="Property Address (if already finalised)"
                      spanClass="sm:col-span-2 lg:col-span-3"
                    >
                      <TextAreaInput
                        id="headerPropertyAddress"
                        value={formData.headerPropertyAddress}
                        onChange={(v) => updateField('headerPropertyAddress', v)}
                        placeholder="Complete property address if already finalised"
                        rows={2}
                      />
                    </Field>
                  </div>
                </SectionCard>

                {/* Section 1: Applicant Details */}
                <SectionCard
                  id="sec-applicant"
                  index="01"
                  title="Applicant Details"
                  subtitle="Loan request parameters and co-applicant details"
                  filledCount={salariedProgress.bySection['sec-applicant'].filled}
                  totalCount={salariedProgress.bySection['sec-applicant'].total}
                >
                  <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <Field id="loanAmountRequested" label="Loan Amount Requested">
                      <TextInput
                        id="loanAmountRequested"
                        value={formData.loanAmountRequested}
                        onChange={(v) => updateField('loanAmountRequested', v)}
                        placeholder="e.g., 68,00,000"
                        mono
                      />
                    </Field>
                    <Field id="loanTenureRequested" label="Loan Tenure Requested">
                      <TextInput
                        id="loanTenureRequested"
                        value={formData.loanTenureRequested}
                        onChange={(v) => updateField('loanTenureRequested', v)}
                        placeholder="e.g., 20 Years"
                      />
                    </Field>
                    <Field id="loanPurpose" label="Loan Purpose">
                      <TextInput
                        id="loanPurpose"
                        value={formData.loanPurpose}
                        onChange={(v) => updateField('loanPurpose', v)}
                        placeholder="e.g., Home Purchase / Resale / Construction"
                      />
                    </Field>
                  </div>

                  <div className="border-t border-slate-100 pt-5">
                    <DynamicTable
                      title="Co-Applicant Details"
                      addLabel="Add Co-Applicant"
                      emptyMessage="No co-applicants added."
                      indexHeader="Co-app"
                      formatIndex={(idx) => `Co-app ${idx + 1}`}
                      columns={CO_APPLICANT_COLUMNS}
                      rows={formData.coApplicants}
                      minTableWidthClass="min-w-[540px]"
                      onAddRow={() => addTableRow('coApplicants')}
                      onRemoveRow={(id) => removeTableRow('coApplicants', id)}
                      onUpdateRow={(id, key, val) =>
                        updateTableRow('coApplicants', id, key, val)
                      }
                    />
                  </div>
                </SectionCard>

                {/* Section 2: PERSONAL DETAILS */}
                <SectionCard
                  id="sec-personal"
                  index="02"
                  title="Personal Details"
                  subtitle="Basic, employment, work experience, other income, and personal questions"
                  filledCount={salariedProgress.bySection['sec-personal'].filled}
                  totalCount={salariedProgress.bySection['sec-personal'].total}
                >
                  <div className="space-y-6">
                    <SubSection title="Basic Details" bordered={false}>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <Field
                          id="currentResidenceAddress"
                          label="Current Residence Address"
                          spanClass="sm:col-span-2 lg:col-span-3"
                        >
                          <TextAreaInput
                            id="currentResidenceAddress"
                            value={formData.currentResidenceAddress}
                            onChange={(v) => updateField('currentResidenceAddress', v)}
                            placeholder="Full current residential address"
                            rows={2}
                          />
                        </Field>
                        <Field
                          id="residenceStatus"
                          label="Residence Status (owned/rented/parental)"
                        >
                          <SelectInput
                            id="residenceStatus"
                            value={formData.residenceStatus}
                            onChange={(v) => updateField('residenceStatus', v)}
                            placeholder="Select status"
                            options={['Owned', 'Rented', 'Parental']}
                          />
                        </Field>
                        <Field id="maritalStatus" label="Marital Status">
                          <SelectInput
                            id="maritalStatus"
                            value={formData.maritalStatus}
                            onChange={(v) => updateField('maritalStatus', v)}
                            placeholder="Select status"
                            options={['Single', 'Married', 'Divorced', 'Widowed']}
                          />
                        </Field>
                        <Field id="educationalBackground" label="Educational Background">
                          <TextInput
                            id="educationalBackground"
                            value={formData.educationalBackground}
                            onChange={(v) => updateField('educationalBackground', v)}
                            placeholder="e.g., B.Tech / MBA / Graduate"
                          />
                        </Field>
                        <Field id="noOfDependents" label="No of dependents">
                          <TextInput
                            id="noOfDependents"
                            type="number"
                            min="0"
                            value={formData.noOfDependents}
                            onChange={(v) => updateField('noOfDependents', v)}
                            placeholder="e.g., 2"
                            mono
                          />
                        </Field>
                      </div>
                    </SubSection>

                    <SubSection title="Employment and Experience Details">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <Field
                          id="employerNameAddress"
                          label="Name and address of current employer"
                          spanClass="sm:col-span-2 lg:col-span-3"
                        >
                          <TextAreaInput
                            id="employerNameAddress"
                            value={formData.employerNameAddress}
                            onChange={(v) => updateField('employerNameAddress', v)}
                            placeholder="Company name and office address"
                            rows={2}
                          />
                        </Field>
                        <Field id="designation" label="Designation">
                          <TextInput
                            id="designation"
                            value={formData.designation}
                            onChange={(v) => updateField('designation', v)}
                            placeholder="Current role / title"
                          />
                        </Field>
                        <Field id="department" label="Department">
                          <TextInput
                            id="department"
                            value={formData.department}
                            onChange={(v) => updateField('department', v)}
                            placeholder="e.g., Engineering / Finance"
                          />
                        </Field>
                        <Field id="dateOfJoining" label="Date of Joining">
                          <TextInput
                            id="dateOfJoining"
                            type="date"
                            value={formData.dateOfJoining}
                            onChange={(v) => updateField('dateOfJoining', v)}
                            mono
                          />
                        </Field>
                        <Field id="reportingManagerName" label="Reporting Manager Name">
                          <TextInput
                            id="reportingManagerName"
                            value={formData.reportingManagerName}
                            onChange={(v) => updateField('reportingManagerName', v)}
                            placeholder="Manager full name"
                          />
                        </Field>
                        <Field
                          id="reportingManagerDesignation"
                          label="Designation of Reporting Manager"
                        >
                          <TextInput
                            id="reportingManagerDesignation"
                            value={formData.reportingManagerDesignation}
                            onChange={(v) =>
                              updateField('reportingManagerDesignation', v)
                            }
                            placeholder="Manager designation"
                          />
                        </Field>
                        <Field
                          id="reportingManagerContact"
                          label="Reporting Manager's Contact No."
                        >
                          <TextInput
                            id="reportingManagerContact"
                            type="tel"
                            value={formData.reportingManagerContact}
                            onChange={(v) => updateField('reportingManagerContact', v)}
                            placeholder="Contact number"
                            mono
                          />
                        </Field>
                      </div>
                    </SubSection>

                    <SubSection
                      title="Work experience"
                      action={
                        <div className="flex items-center gap-2">
                          <label
                            htmlFor="totalWorkExperience"
                            className="whitespace-nowrap text-xs font-medium text-slate-600"
                          >
                            Total Work Experience (in Years):
                          </label>
                          <div className="w-24">
                            <TextInput
                              id="totalWorkExperience"
                              type="number"
                              min="0"
                              step="0.1"
                              value={formData.totalWorkExperience}
                              onChange={(v) => updateField('totalWorkExperience', v)}
                              placeholder="6.0"
                              mono
                            />
                          </div>
                        </div>
                      }
                    >
                      <DynamicTable
                        title="Prior Work experience (For Latest 3 yrs)"
                        addLabel="Add Row"
                        emptyMessage="No prior work experience rows."
                        indexHeader="Sr. No"
                        columns={PRIOR_WORK_COLUMNS}
                        rows={formData.priorWork}
                        minTableWidthClass="min-w-[600px]"
                        onAddRow={() => addTableRow('priorWork')}
                        onRemoveRow={(id) => removeTableRow('priorWork', id)}
                        onUpdateRow={(id, key, val) =>
                          updateTableRow('priorWork', id, key, val)
                        }
                      />
                    </SubSection>

                    <div className="border-t border-slate-100 pt-5">
                      <DynamicTable
                        title="Other Income Details"
                        addLabel="Add Row"
                        emptyMessage="No other income rows."
                        indexHeader="Sr. No"
                        columns={OTHER_INCOME_COLUMNS}
                        rows={formData.otherIncome}
                        minTableWidthClass="min-w-[560px]"
                        onAddRow={() => addTableRow('otherIncome')}
                        onRemoveRow={(id) => removeTableRow('otherIncome', id)}
                        onUpdateRow={(id, key, val) =>
                          updateTableRow('otherIncome', id, key, val)
                        }
                      />
                    </div>

                    <SubSection title="Personal Details">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Field
                          id="yearsAtCurrentLocation"
                          label="For how many years are you residing in the same location?"
                        >
                          <TextInput
                            id="yearsAtCurrentLocation"
                            value={formData.yearsAtCurrentLocation}
                            onChange={(v) => updateField('yearsAtCurrentLocation', v)}
                            placeholder="e.g., 5 Years"
                          />
                        </Field>
                        <Field
                          id="personalGuaranteeGiven"
                          label="Has the customer given any personal guarantee for someone?"
                        >
                          <TextInput
                            id="personalGuaranteeGiven"
                            value={formData.personalGuaranteeGiven}
                            onChange={(v) => updateField('personalGuaranteeGiven', v)}
                            placeholder="Yes / No (provide details if Yes)"
                          />
                        </Field>
                        <Field
                          id="dependantsAbove50"
                          label="Are there any dependant family members above 50 yrs of age?"
                        >
                          <TextInput
                            id="dependantsAbove50"
                            value={formData.dependantsAbove50}
                            onChange={(v) => updateField('dependantsAbove50', v)}
                            placeholder="Yes / No (relation & age if Yes)"
                          />
                        </Field>
                        <Field
                          id="criticalMedicalHistory"
                          label="Are there any critical Medical history of customer or any family members?"
                        >
                          <TextInput
                            id="criticalMedicalHistory"
                            value={formData.criticalMedicalHistory}
                            onChange={(v) => updateField('criticalMedicalHistory', v)}
                            placeholder="Yes / No (details if Yes)"
                          />
                        </Field>
                        <Field
                          id="ownsTwoWheeler"
                          label="Do you own any 2-wheeler vehicle?"
                        >
                          <TextInput
                            id="ownsTwoWheeler"
                            value={formData.ownsTwoWheeler}
                            onChange={(v) => updateField('ownsTwoWheeler', v)}
                            placeholder="Yes / No (model & year if Yes)"
                          />
                        </Field>
                        <Field
                          id="ownsFourWheeler"
                          label="Do you own any 4-wheeler vehicle?"
                        >
                          <TextInput
                            id="ownsFourWheeler"
                            value={formData.ownsFourWheeler}
                            onChange={(v) => updateField('ownsFourWheeler', v)}
                            placeholder="Yes / No (model & year if Yes)"
                          />
                        </Field>
                        <Field
                          id="mobileTypeUsed"
                          label="What is the mobile type that you are using ?"
                        >
                          <TextInput
                            id="mobileTypeUsed"
                            value={formData.mobileTypeUsed}
                            onChange={(v) => updateField('mobileTypeUsed', v)}
                            placeholder="e.g., Smartphone / Android / iPhone"
                          />
                        </Field>
                        <Field
                          id="usingPhoneSince"
                          label="Since when are you using this phone?"
                        >
                          <TextInput
                            id="usingPhoneSince"
                            value={formData.usingPhoneSince}
                            onChange={(v) => updateField('usingPhoneSince', v)}
                            placeholder="e.g., 2 Years"
                          />
                        </Field>
                        <Field
                          id="socialMediaPlatforms"
                          label="Please let us know if you are using any social media platforms:"
                        >
                          <TextInput
                            id="socialMediaPlatforms"
                            value={formData.socialMediaPlatforms}
                            onChange={(v) => updateField('socialMediaPlatforms', v)}
                            placeholder="e.g., LinkedIn, WhatsApp, Instagram, None"
                          />
                        </Field>
                        <Field id="otherInterests" label="Other interests (if any)">
                          <TextInput
                            id="otherInterests"
                            value={formData.otherInterests}
                            onChange={(v) => updateField('otherInterests', v)}
                            placeholder="Hobbies or other interests"
                          />
                        </Field>
                      </div>
                    </SubSection>
                  </div>
                </SectionCard>

                {/* Section 3: FINANCIAL DETAILS */}
                <SectionCard
                  id="sec-financial"
                  index="03"
                  title="Financial Details"
                  subtitle="Banking details, other loans/liabilities, and assets & investments"
                  filledCount={salariedProgress.bySection['sec-financial'].filled}
                  totalCount={salariedProgress.bySection['sec-financial'].total}
                >
                  <div className="space-y-6">
                    <DynamicTable
                      title="Banking Details"
                      addLabel="Add Bank Account"
                      emptyMessage="No bank accounts added."
                      indexHeader="Sr.No"
                      columns={BANKING_DETAILS_COLUMNS}
                      rows={formData.bankingDetails}
                      minTableWidthClass="min-w-[680px]"
                      onAddRow={() => addTableRow('bankingDetails')}
                      onRemoveRow={(id) => removeTableRow('bankingDetails', id)}
                      onUpdateRow={(id, key, val) =>
                        updateTableRow('bankingDetails', id, key, val)
                      }
                    />

                    <div className="border-t border-slate-100 pt-5">
                      <DynamicTable
                        title="Other Loan/Liabilities – Not Reflecting in CRIF OR EMI not reflecting in Banking"
                        addLabel="Add Liability"
                        emptyMessage="No other loans or liabilities added."
                        indexHeader="Sr.No"
                        columns={OTHER_LOAN_COLUMNS}
                        rows={formData.otherLoans}
                        minTableWidthClass="min-w-[820px]"
                        onAddRow={() => addTableRow('otherLoans')}
                        onRemoveRow={(id) => removeTableRow('otherLoans', id)}
                        onUpdateRow={(id, key, val) =>
                          updateTableRow('otherLoans', id, key, val)
                        }
                        footer={
                          salariedFinancials.otherLoansMonthlyEmi > 0 ? (
                            <tr>
                              <td colSpan={5} className="px-3 py-2.5 text-slate-600">
                                Total Monthly EMI
                              </td>
                              <td className="px-2.5 py-2.5 text-right font-mono text-slate-900 tabular-nums">
                                {formatINR(salariedFinancials.otherLoansMonthlyEmi)}
                              </td>
                              <td colSpan={3} />
                            </tr>
                          ) : undefined
                        }
                      />
                    </div>

                    <div className="border-t border-slate-100 pt-5">
                      <DynamicTable
                        title="Assets and Investment"
                        addLabel="Add Asset"
                        emptyMessage="No assets or investments added."
                        indexHeader="Sr.No"
                        columns={ASSET_INVESTMENT_COLUMNS}
                        rows={formData.assetsAndInvestments}
                        minTableWidthClass="min-w-[540px]"
                        onAddRow={() => addTableRow('assetsAndInvestments')}
                        onRemoveRow={(id) => removeTableRow('assetsAndInvestments', id)}
                        onUpdateRow={(id, key, val) =>
                          updateTableRow('assetsAndInvestments', id, key, val)
                        }
                        footer={
                          salariedFinancials.totalAssetsValue > 0 ? (
                            <tr>
                              <td colSpan={2} className="px-3 py-2.5 text-slate-600">
                                Total Approx. Value
                              </td>
                              <td className="px-2.5 py-2.5 text-right font-mono text-slate-900 tabular-nums">
                                {formatINR(salariedFinancials.totalAssetsValue)}
                              </td>
                              <td colSpan={2} />
                            </tr>
                          ) : undefined
                        }
                      />
                    </div>
                  </div>
                </SectionCard>

                {/* Section 4: Property Details */}
                <SectionCard
                  id="sec-property"
                  index="04"
                  title="Property Details"
                  subtitle="Property location, completion status, property cost, and OCR sources"
                  filledCount={salariedProgress.bySection['sec-property'].filled}
                  totalCount={salariedProgress.bySection['sec-property'].total}
                >
                  <div className="space-y-6">
                    <SubSection title="Property Details" bordered={false}>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="sm:col-span-2 lg:col-span-3">
                          <div className="mb-1.5 flex items-center justify-between gap-2">
                            <label
                              htmlFor="propertyAddress"
                              className="block text-xs font-medium text-slate-600"
                            >
                              Property Address
                            </label>
                            {formData.headerPropertyAddress.trim() &&
                              formData.headerPropertyAddress !==
                                formData.propertyAddress && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateField(
                                      'propertyAddress',
                                      formData.headerPropertyAddress,
                                    )
                                  }
                                  className="no-print text-xs font-semibold text-blue-700 hover:underline"
                                >
                                  Copy from Overview
                                </button>
                              )}
                          </div>
                          <TextAreaInput
                            id="propertyAddress"
                            value={formData.propertyAddress}
                            onChange={(v) => updateField('propertyAddress', v)}
                            placeholder="Complete property address"
                            rows={2}
                          />
                        </div>
                        <Field id="propertyLocation" label="Property Location">
                          <TextInput
                            id="propertyLocation"
                            value={formData.propertyLocation}
                            onChange={(v) => updateField('propertyLocation', v)}
                            placeholder="Area / locality / city"
                          />
                        </Field>
                        <Field
                          id="endUseOfLoanProperty"
                          label="End Use of Loan/ Property"
                        >
                          <TextInput
                            id="endUseOfLoanProperty"
                            value={formData.endUseOfLoanProperty}
                            onChange={(v) => updateField('endUseOfLoanProperty', v)}
                            placeholder="e.g., Self-Occupied / Investment"
                          />
                        </Field>
                        <Field
                          id="propertyCompletionStatus"
                          label="Property Completion Status"
                        >
                          <TextInput
                            id="propertyCompletionStatus"
                            value={formData.propertyCompletionStatus}
                            onChange={(v) => updateField('propertyCompletionStatus', v)}
                            placeholder="e.g., Ready to Move / Under Construction"
                          />
                        </Field>
                      </div>
                    </SubSection>

                    <SubSection title="Property Cost">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <Field
                          id="totalCostOfProperty"
                          label="Total Cost of Property (Agreement/Sale Deed Value/Estimate Cost + Stamp Duty)"
                          spanClass="sm:col-span-3"
                        >
                          <TextInput
                            id="totalCostOfProperty"
                            value={formData.totalCostOfProperty}
                            onChange={(v) => updateField('totalCostOfProperty', v)}
                            placeholder="e.g., 90,95,000"
                            mono
                          />
                        </Field>
                        <Field id="loanApplied" label="Loan Applied">
                          <TextInput
                            id="loanApplied"
                            value={formData.loanApplied}
                            onChange={(v) => updateField('loanApplied', v)}
                            placeholder="e.g., 68,00,000"
                            mono
                          />
                        </Field>
                        <Field id="ocrToBePaid" label="OCR to be paid">
                          <TextInput
                            id="ocrToBePaid"
                            value={formData.ocrToBePaid}
                            onChange={(v) => updateField('ocrToBePaid', v)}
                            placeholder="e.g., 22,95,000"
                            mono
                          />
                        </Field>
                      </div>
                    </SubSection>

                    <div className="border-t border-slate-100 pt-5">
                      <DynamicTable
                        title="OCR Source Details"
                        addLabel="Add OCR Source"
                        emptyMessage="No OCR sources added."
                        indexHeader="Sr. No"
                        columns={OCR_SOURCE_COLUMNS}
                        rows={formData.ocrSources}
                        minTableWidthClass="min-w-[460px]"
                        onAddRow={() => addTableRow('ocrSources')}
                        onRemoveRow={(id) => removeTableRow('ocrSources', id)}
                        onUpdateRow={(id, key, val) =>
                          updateTableRow('ocrSources', id, key, val)
                        }
                        footer={
                          salariedFinancials.ocrSourcesTotal > 0 ? (
                            <tr>
                              <td colSpan={2} className="px-3 py-2.5 text-slate-600">
                                Total OCR Sources
                              </td>
                              <td className="px-2.5 py-2.5 text-right font-mono text-slate-900 tabular-nums">
                                {formatINR(salariedFinancials.ocrSourcesTotal)}
                              </td>
                              <td />
                            </tr>
                          ) : undefined
                        }
                      />
                    </div>
                  </div>
                </SectionCard>

                {/* Section 5: Reference Check */}
                <SectionCard
                  id="sec-reference"
                  index="05"
                  title="Reference Check"
                  subtitle="Reference details and verification status"
                  filledCount={salariedProgress.bySection['sec-reference'].filled}
                  totalCount={salariedProgress.bySection['sec-reference'].total}
                >
                  <DynamicTable
                    title="Reference Details"
                    addLabel="Add Reference"
                    emptyMessage="No reference details added."
                    indexHeader="Sr. No"
                    columns={REFERENCE_COLUMNS}
                    rows={formData.references}
                    minTableWidthClass="min-w-[600px]"
                    onAddRow={() => addTableRow('references')}
                    onRemoveRow={(id) => removeTableRow('references', id)}
                    onUpdateRow={(id, key, val) =>
                      updateTableRow('references', id, key, val)
                    }
                  />
                </SectionCard>

                {/* Section 6: Final Status */}
                <SectionCard
                  id="sec-status"
                  index="06"
                  title="Final Status"
                  subtitle="Discussion sign-off, overall remarks, final status, and signature"
                  filledCount={salariedProgress.bySection['sec-status'].filled}
                  totalCount={salariedProgress.bySection['sec-status'].total}
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field
                      id="discussionCompletedBy"
                      label="Discussion completed by (Name & Designation)"
                    >
                      <TextInput
                        id="discussionCompletedBy"
                        value={formData.discussionCompletedBy}
                        onChange={(v) => updateField('discussionCompletedBy', v)}
                        placeholder="e.g., Rohan M. Patwardhan — Credit Manager"
                      />
                    </Field>
                    <Field
                      id="discussionDateTime"
                      label="Date & Time of Discussion"
                    >
                      <input
                        id="discussionDateTime"
                        name="discussionDateTime"
                        type="datetime-local"
                        value={formData.discussionDateTime}
                        onChange={(e) =>
                          updateField('discussionDateTime', e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums transition-colors duration-150 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                      />
                    </Field>
                    <Field
                      id="overallRemarks"
                      label="Overall Remarks"
                      spanClass="sm:col-span-2"
                    >
                      <TextAreaInput
                        id="overallRemarks"
                        value={formData.overallRemarks}
                        onChange={(v) => updateField('overallRemarks', v)}
                        placeholder="Enter overall discussion remarks and observations"
                        rows={5}
                      />
                    </Field>
                    <Field
                      id="finalStatus"
                      label="Final Status (Positive / Negative)"
                    >
                      <SelectInput
                        id="finalStatus"
                        value={formData.finalStatus}
                        onChange={(v) => updateField('finalStatus', v)}
                        placeholder="Select status"
                        options={['Positive', 'Negative']}
                      />
                    </Field>
                    <Field id="signature" label="Signature">
                      <TextInput
                        id="signature"
                        value={formData.signature}
                        onChange={(v) => updateField('signature', v)}
                        placeholder="Officer name / signature"
                      />
                    </Field>
                  </div>
                </SectionCard>
              </>
            )}

            {/* Bottom Export Bar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4">
              <div className="text-xs text-slate-600">
                <span className="font-semibold text-slate-900">Ready to export?</span>{' '}
                Download the formatted A4 PDF report for{' '}
                {activeTab === 'salaried'
                  ? 'Bank Credited Salaried PD'
                  : activeTab === 'business'
                    ? 'Business PD'
                    : 'Cash Salary Verification'}
                .
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print View</span>
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF Report</span>
                </button>
              </div>
            </div>
          </form>
        </main>
      </div>

      {/* Confirmation Modal */}
      <ConfirmDialog
        open={clearModalOpen}
        title={`Clear ${
          activeTab === 'salaried'
            ? 'Salaried PD'
            : activeTab === 'business'
              ? 'Business PD'
              : 'Cash Salary Verification'
        } form?`}
        message="This will erase all entered fields, table rows, and the locally saved draft for the currently open tab. Other tabs will remain untouched."
        confirmLabel="Clear Tab"
        onCancel={() => setClearModalOpen(false)}
        onConfirm={handleConfirmClear}
      />

      {/* Offline Status Banner */}
      <OfflineIndicator />

      {/* Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
