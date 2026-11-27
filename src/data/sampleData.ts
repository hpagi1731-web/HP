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
  SectionId,
  SectionMeta,
} from '../types/pdForm';

export const SECTIONS: SectionMeta[] = [
  {
    id: 'sec-header',
    index: '00',
    shortLabel: 'Overview',
    title: 'Application Overview',
    subtitle: 'Application number, login date, applicant contact, and property address',
  },
  {
    id: 'sec-applicant',
    index: '01',
    shortLabel: 'Applicant',
    title: 'Applicant Details',
    subtitle: 'Loan request parameters and co-applicant details',
  },
  {
    id: 'sec-personal',
    index: '02',
    shortLabel: 'Personal',
    title: 'Personal Details',
    subtitle: 'Basic, employment, work experience, other income, and personal questions',
  },
  {
    id: 'sec-financial',
    index: '03',
    shortLabel: 'Financial',
    title: 'Financial Details',
    subtitle: 'Banking details, other loans/liabilities, and assets & investments',
  },
  {
    id: 'sec-property',
    index: '04',
    shortLabel: 'Property',
    title: 'Property Details',
    subtitle: 'Property location, completion status, property cost, and OCR sources',
  },
  {
    id: 'sec-reference',
    index: '05',
    shortLabel: 'Reference',
    title: 'Reference Check',
    subtitle: 'Reference details and verification status',
  },
  {
    id: 'sec-status',
    index: '06',
    shortLabel: 'Final Status',
    title: 'Final Status',
    subtitle: 'Discussion sign-off, overall remarks, final status, and signature',
  },
];

let uidCounter = 1;
export function createRowId(prefix: string): string {
  uidCounter += 1;
  return `${prefix}-${Date.now()}-${uidCounter}`;
}

export function createEmptyCoApplicant(): CoApplicantRow {
  return { id: createRowId('coapp'), name: '', relation: '', propertyOwner: '' };
}

export function createEmptyPriorWork(): PriorWorkRow {
  return {
    id: createRowId('work'),
    employerName: '',
    periodOfEmployment: '',
    designation: '',
    remarks: '',
  };
}

export function createEmptyOtherIncome(): OtherIncomeRow {
  return {
    id: createRowId('inc'),
    incomeType: '',
    source: '',
    amount: '',
    remarks: '',
  };
}

export function createEmptyBankingDetail(): BankingDetailRow {
  return {
    id: createRowId('bank'),
    bankName: '',
    accountNumber: '',
    accountType: '',
    repaymentBank: '',
    clarification: '',
  };
}

export function createEmptyOtherLoan(): OtherLoanRow {
  return {
    id: createRowId('loan'),
    loanType: '',
    financier: '',
    amount: '',
    tenureYears: '',
    monthlyEmi: '',
    emiBounces: '',
    bounceReason: '',
  };
}

export function createEmptyAssetInvestment(): AssetInvestmentRow {
  return {
    id: createRowId('asset'),
    assetName: '',
    approxValue: '',
    remarks: '',
  };
}

export function createEmptyOcrSource(): OcrSourceRow {
  return {
    id: createRowId('ocr'),
    source: '',
    amount: '',
  };
}

export function createEmptyReference(): ReferenceRow {
  return {
    id: createRowId('ref'),
    name: '',
    relation: '',
    mobileNo: '',
    refCheckStatus: '',
  };
}

function repeat<T>(count: number, factory: () => T): T[] {
  return Array.from({ length: count }, () => factory());
}

export function createEmptyFormData(): PDFormData {
  return {
    // 0. Overview
    appNo: '',
    loginDate: '',
    applicantName: '',
    mobileNo: '',
    emailId: '',
    altMobileNo: '',
    headerPropertyAddress: '',

    // 1. Applicant Details
    loanAmountRequested: '',
    loanTenureRequested: '',
    loanPurpose: '',
    coApplicants: repeat(5, createEmptyCoApplicant),

    // 2. Personal Details
    currentResidenceAddress: '',
    residenceStatus: '',
    maritalStatus: '',
    educationalBackground: '',
    noOfDependents: '',
    employerNameAddress: '',
    designation: '',
    department: '',
    dateOfJoining: '',
    reportingManagerName: '',
    reportingManagerDesignation: '',
    reportingManagerContact: '',
    totalWorkExperience: '',
    priorWork: repeat(4, createEmptyPriorWork),
    otherIncome: repeat(3, createEmptyOtherIncome),
    yearsAtCurrentLocation: '',
    personalGuaranteeGiven: '',
    dependantsAbove50: '',
    criticalMedicalHistory: '',
    ownsTwoWheeler: '',
    ownsFourWheeler: '',
    mobileTypeUsed: '',
    usingPhoneSince: '',
    socialMediaPlatforms: '',
    otherInterests: '',

    // 3. Financial Details
    bankingDetails: repeat(2, createEmptyBankingDetail),
    otherLoans: repeat(5, createEmptyOtherLoan),
    assetsAndInvestments: repeat(4, createEmptyAssetInvestment),

    // 4. Property Details
    propertyAddress: '',
    propertyLocation: '',
    endUseOfLoanProperty: '',
    propertyCompletionStatus: '',
    totalCostOfProperty: '',
    loanApplied: '',
    ocrToBePaid: '',
    ocrSources: repeat(3, createEmptyOcrSource),

    // 5. Reference Check
    references: repeat(2, createEmptyReference),

    // 6. Final Status
    discussionCompletedBy: '',
    discussionDateTime: '',
    overallRemarks: '',
    finalStatus: '',
    signature: '',
  };
}

export function createSampleFormData(): PDFormData {
  return {
    // 0. Overview
    appNo: 'HL-2026-004812',
    loginDate: '2026-11-20',
    applicantName: 'Siddharth Rajesh Kulkarni',
    mobileNo: '9820411578',
    emailId: 'siddharth.kulkarni@meridianfin.in',
    altMobileNo: '9820411579',
    headerPropertyAddress:
      'Flat No. 1104, Tower B, Veridian Heights, Baner Pashan Link Road, Pune - 411021',

    // 1. Applicant Details
    loanAmountRequested: '68,00,000',
    loanTenureRequested: '20 Years',
    loanPurpose: 'Home Purchase (Ready Residential Flat)',
    coApplicants: [
      {
        id: createRowId('coapp'),
        name: 'Ananya Siddharth Kulkarni',
        relation: 'Spouse',
        propertyOwner: 'Yes',
      },
      createEmptyCoApplicant(),
      createEmptyCoApplicant(),
      createEmptyCoApplicant(),
      createEmptyCoApplicant(),
    ],

    // 2. Personal Details
    currentResidenceAddress:
      'Flat 402, Oakwood Residency, Lane 4, Kothrud, Pune, Maharashtra - 411038',
    residenceStatus: 'Rented',
    maritalStatus: 'Married',
    educationalBackground: 'B.E. (Computer Science), MBA (Finance)',
    noOfDependents: '2',
    employerNameAddress:
      'Infosys BPM Limited, Phase 2, Rajiv Gandhi Infotech Park, Hinjewadi, Pune - 411057',
    designation: 'Senior Lead Consultant',
    department: 'Enterprise Risk & Analytics',
    dateOfJoining: '2022-04-11',
    reportingManagerName: 'Vikramaditya Deshmukh',
    reportingManagerDesignation: 'Associate Vice President',
    reportingManagerContact: '9823019442',
    totalWorkExperience: '6.0',
    priorWork: [
      {
        id: createRowId('work'),
        employerName: 'Cognizant Technology Solutions',
        periodOfEmployment: 'Jul 2020 – Mar 2022',
        designation: 'Senior Business Analyst',
        remarks: 'Relieving letter & Form 16 verified',
      },
      {
        id: createRowId('work'),
        employerName: 'Capgemini India Pvt. Ltd.',
        periodOfEmployment: 'May 2019 – Jun 2020',
        designation: 'Consultant',
        remarks: 'Confirmed via EPFO service history',
      },
      createEmptyPriorWork(),
      createEmptyPriorWork(),
    ],
    otherIncome: [
      {
        id: createRowId('inc'),
        incomeType: 'Annual Performance Bonus',
        source: 'Current Employer',
        amount: '2,40,000 / year',
        remarks: 'Credited annually in April',
      },
      createEmptyOtherIncome(),
      createEmptyOtherIncome(),
    ],
    yearsAtCurrentLocation: '5 Years',
    personalGuaranteeGiven: 'No',
    dependantsAbove50: 'Yes — Mother (Age 58, healthy, covered under corporate Mediclaim)',
    criticalMedicalHistory: 'No',
    ownsTwoWheeler: 'Yes — Honda Activa 6G (2022)',
    ownsFourWheeler: 'Yes — Hyundai Creta SX (2023, Hypothecated)',
    mobileTypeUsed: 'Apple iPhone 15 (Smartphone)',
    usingPhoneSince: '2 Years (Same number active since 2017)',
    socialMediaPlatforms: 'LinkedIn, WhatsApp',
    otherInterests: 'Distance running, reading finance journals',

    // 3. Financial Details
    bankingDetails: [
      {
        id: createRowId('bank'),
        bankName: 'HDFC Bank Ltd., Kothrud',
        accountNumber: 'XXXX-XXXX-4918',
        accountType: 'Salary Savings',
        repaymentBank: 'Yes',
        clarification: 'Primary salary credit account; consistent monthly NEFT credits',
      },
      {
        id: createRowId('bank'),
        bankName: 'State Bank of India, Karve Road',
        accountNumber: 'XXXX-XXXX-7721',
        accountType: 'Savings',
        repaymentBank: 'No',
        clarification: 'Used for personal savings and PPF contributions',
      },
    ],
    otherLoans: [
      {
        id: createRowId('loan'),
        loanType: 'Employer Festival Advance',
        financier: 'Infosys BPM (Internal)',
        amount: '1,20,000',
        tenureYears: '1',
        monthlyEmi: '10,000',
        emiBounces: '0',
        bounceReason: 'N/A — Auto deducted from payroll',
      },
      createEmptyOtherLoan(),
      createEmptyOtherLoan(),
      createEmptyOtherLoan(),
      createEmptyOtherLoan(),
    ],
    assetsAndInvestments: [
      {
        id: createRowId('asset'),
        assetName: 'Fixed Deposits (HDFC Bank)',
        approxValue: '8,50,000',
        remarks: 'Maturing Dec 2026; earmarked for OCR',
      },
      {
        id: createRowId('asset'),
        assetName: 'Equity Mutual Funds (SIP Portfolio)',
        approxValue: '7,20,000',
        remarks: 'Verified via CAS statement',
      },
      {
        id: createRowId('asset'),
        assetName: 'EPF & PPF Balance',
        approxValue: '3,80,000',
        remarks: 'Long-term retirement corpus',
      },
      createEmptyAssetInvestment(),
    ],

    // 4. Property Details
    propertyAddress:
      'Flat No. 1104, Tower B, Veridian Heights, Baner Pashan Link Road, Pune - 411021',
    propertyLocation: 'Baner–Pashan Link Road, Pune',
    endUseOfLoanProperty: 'Self-Occupied Residential Use',
    propertyCompletionStatus: 'Ready to Move (OC Received)',
    totalCostOfProperty: '90,95,000',
    loanApplied: '68,00,000',
    ocrToBePaid: '22,95,000',
    ocrSources: [
      {
        id: createRowId('ocr'),
        source: 'Booking & Allotment Paid (HDFC RTGS)',
        amount: '8,50,000',
      },
      {
        id: createRowId('ocr'),
        source: 'HDFC Fixed Deposit Liquidation',
        amount: '8,50,000',
      },
      {
        id: createRowId('ocr'),
        source: 'Mutual Fund Redemption & Savings Balance',
        amount: '5,95,000',
      },
    ],

    // 5. Reference Check
    references: [
      {
        id: createRowId('ref'),
        name: 'Prashant Gokhale',
        relation: 'Colleague',
        mobileNo: '9850123490',
        refCheckStatus: 'Positive — Confirmed role & stability',
      },
      {
        id: createRowId('ref'),
        name: 'Meera Joshi',
        relation: 'Relative (Aunt)',
        mobileNo: '9822345611',
        refCheckStatus: 'Positive — Confirmed family & address',
      },
    ],

    // 6. Final Status
    discussionCompletedBy: 'Rohan M. Patwardhan — Credit Manager',
    discussionDateTime: '2026-11-24T11:30',
    overallRemarks:
      'Met applicant and co-applicant at current residence. Verified original KYC, 6-month HDFC salary bank statement, Form 16, and OCR proofs. Employment and financial profile are consistent with the loan request. Genuine self-occupied home purchase.',
    finalStatus: 'Positive',
    signature: 'Rohan M. Patwardhan',
  };
}

export function parseAmount(raw: string): number {
  if (!raw) return 0;
  const match = raw.replace(/,/g, '').match(/\d+(\.\d+)?/);
  if (!match) return 0;
  const val = Number(match[0]);
  return Number.isFinite(val) ? val : 0;
}

export function formatINR(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return '—';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

const SECTION_SCALAR_FIELDS: Record<SectionId, (keyof PDFormData)[]> = {
  'sec-header': [
    'appNo',
    'loginDate',
    'applicantName',
    'mobileNo',
    'emailId',
    'altMobileNo',
    'headerPropertyAddress',
  ],
  'sec-applicant': ['loanAmountRequested', 'loanTenureRequested', 'loanPurpose'],
  'sec-personal': [
    'currentResidenceAddress',
    'residenceStatus',
    'maritalStatus',
    'educationalBackground',
    'noOfDependents',
    'employerNameAddress',
    'designation',
    'department',
    'dateOfJoining',
    'reportingManagerName',
    'reportingManagerDesignation',
    'reportingManagerContact',
    'totalWorkExperience',
    'yearsAtCurrentLocation',
    'personalGuaranteeGiven',
    'dependantsAbove50',
    'criticalMedicalHistory',
    'ownsTwoWheeler',
    'ownsFourWheeler',
    'mobileTypeUsed',
    'usingPhoneSince',
    'socialMediaPlatforms',
    'otherInterests',
  ],
  'sec-financial': [],
  'sec-property': [
    'propertyAddress',
    'propertyLocation',
    'endUseOfLoanProperty',
    'propertyCompletionStatus',
    'totalCostOfProperty',
    'loanApplied',
    'ocrToBePaid',
  ],
  'sec-reference': [],
  'sec-status': [
    'discussionCompletedBy',
    'discussionDateTime',
    'overallRemarks',
    'finalStatus',
    'signature',
  ],
};

function hasAnyRowData<T extends object>(rows: T[]): boolean {
  return rows.some((row) =>
    Object.entries(row).some(
      ([k, v]) => k !== 'id' && typeof v === 'string' && v.trim().length > 0,
    ),
  );
}

export interface SectionProgress {
  filled: number;
  total: number;
}

export function computeProgress(data: PDFormData): {
  overallPercent: number;
  totalFilled: number;
  totalFields: number;
  bySection: Record<SectionId, SectionProgress>;
} {
  const bySection = {} as Record<SectionId, SectionProgress>;
  let totalFilled = 0;
  let totalFields = 0;

  for (const sec of SECTIONS) {
    const keys = SECTION_SCALAR_FIELDS[sec.id];
    let filled = 0;
    let total = keys.length;

    for (const key of keys) {
      const val = data[key];
      if (typeof val === 'string' && val.trim().length > 0) {
        filled += 1;
      }
    }

    if (sec.id === 'sec-applicant') {
      total += 1;
      if (hasAnyRowData(data.coApplicants)) filled += 1;
    } else if (sec.id === 'sec-personal') {
      total += 2;
      if (hasAnyRowData(data.priorWork)) filled += 1;
      if (hasAnyRowData(data.otherIncome)) filled += 1;
    } else if (sec.id === 'sec-financial') {
      total = 3;
      if (hasAnyRowData(data.bankingDetails)) filled += 1;
      if (hasAnyRowData(data.otherLoans)) filled += 1;
      if (hasAnyRowData(data.assetsAndInvestments)) filled += 1;
    } else if (sec.id === 'sec-property') {
      total += 1;
      if (hasAnyRowData(data.ocrSources)) filled += 1;
    } else if (sec.id === 'sec-reference') {
      total = Math.max(2, data.references.length);
      filled = data.references.filter(
        (r) => r.name.trim().length > 0 || r.mobileNo.trim().length > 0,
      ).length;
    }

    bySection[sec.id] = { filled, total };
    totalFilled += filled;
    totalFields += total;
  }

  const overallPercent =
    totalFields > 0 ? Math.round((totalFilled / totalFields) * 100) : 0;

  return { overallPercent, totalFilled, totalFields, bySection };
}

export function computeFinancialSummary(data: PDFormData): {
  loanRequested: number;
  totalPropertyCost: number;
  loanApplied: number;
  ocrToBePaid: number;
  ocrSourcesTotal: number;
  otherLoansMonthlyEmi: number;
  totalAssetsValue: number;
  ltvPercent: number | null;
} {
  const loanRequested = parseAmount(data.loanAmountRequested);
  const totalPropertyCost = parseAmount(data.totalCostOfProperty);
  const loanApplied = parseAmount(data.loanApplied);
  const ocrToBePaid = parseAmount(data.ocrToBePaid);

  const ocrSourcesTotal = data.ocrSources.reduce(
    (sum, row) => sum + parseAmount(row.amount),
    0,
  );
  const otherLoansMonthlyEmi = data.otherLoans.reduce(
    (sum, row) => sum + parseAmount(row.monthlyEmi),
    0,
  );
  const totalAssetsValue = data.assetsAndInvestments.reduce(
    (sum, row) => sum + parseAmount(row.approxValue),
    0,
  );

  const effectiveLoan = loanApplied > 0 ? loanApplied : loanRequested;
  const ltvPercent =
    effectiveLoan > 0 && totalPropertyCost > 0
      ? Math.round((effectiveLoan / totalPropertyCost) * 1000) / 10
      : null;

  return {
    loanRequested,
    totalPropertyCost,
    loanApplied,
    ocrToBePaid,
    ocrSourcesTotal,
    otherLoansMonthlyEmi,
    totalAssetsValue,
    ltvPercent,
  };
}
