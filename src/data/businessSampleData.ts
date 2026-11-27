import type {
  AdditionalIncomeRow,
  BusinessExistingLoanRow,
  BusinessExpenseRow,
  BusinessIncomeRow,
  BusinessPDFormData,
  BusinessReferenceRow,
  BusinessSectionId,
  BusinessSectionMeta,
  CoAppClubbedIncomeRow,
  DocumentVerifiedRow,
  HouseholdExpenseRow,
  PersonalAssetRow,
  RegistrationRow,
  TpcCheckRow,
} from '../types/businessPdForm';
import { createRowId, parseAmount } from './sampleData';

export const BUSINESS_SECTIONS: BusinessSectionMeta[] = [
  {
    id: 'bsec-overview',
    index: '00',
    shortLabel: 'Overview',
    title: 'Application Overview',
    subtitle: 'Application number, applicant, branch, contact, and visited business address',
  },
  {
    id: 'bsec-contacted',
    index: '01',
    shortLabel: 'Contacted Person',
    title: 'Contacted Person Details',
    subtitle: 'Details of the person met, KYC verification, vintage, and ownership structure',
  },
  {
    id: 'bsec-business',
    index: '02',
    shortLabel: 'Business Details',
    title: 'Business Details & Activity',
    subtitle: 'Premises, business model, daily activity metrics, licenses, and employees',
  },
  {
    id: 'bsec-other',
    index: '03',
    shortLabel: 'Other & Docs',
    title: 'Other Details & Documents Verified',
    subtitle: 'Operational observations, lifestyle checks, utility bills, and verified documents',
  },
  {
    id: 'bsec-financial',
    index: '04',
    shortLabel: 'Financial',
    title: 'Financial Details',
    subtitle: 'Business income/expenses, clubbed income, household expenses, and unreflected loans',
  },
  {
    id: 'bsec-assets-refs',
    index: '05',
    shortLabel: 'Assets & Refs',
    title: 'Asset Details & Business References',
    subtitle: 'Personal/family assets and supplier or customer business references',
  },
  {
    id: 'bsec-property',
    index: '06',
    shortLabel: 'Property & TPC',
    title: 'Property Details & TPC',
    subtitle: 'Property cost, OCR source breakdown, and Third Party Confirmation checks',
  },
  {
    id: 'bsec-status',
    index: '07',
    shortLabel: 'Final Status',
    title: 'Final PD Status',
    subtitle: 'PD decision, officer details, branch distance, date, and time spent',
  },
];

export function createEmptyRegistration(): RegistrationRow {
  return {
    id: createRowId('reg'),
    natureOfLicense: '',
    licenseNo: '',
    issuedOn: '',
    validTill: '',
    issuedBy: '',
  };
}

export function createEmptyDocVerified(name = ''): DocumentVerifiedRow {
  return {
    id: createRowId('doc'),
    documentName: name,
    documentType: '',
  };
}

export function createEmptyBusinessIncome(): BusinessIncomeRow {
  return {
    id: createRowId('binc'),
    activityName: '',
    dailyAmount: '',
    monthlyAmount: '',
  };
}

export function createEmptyBusinessExpense(): BusinessExpenseRow {
  return {
    id: createRowId('bexp'),
    expenseName: '',
    dailyAmount: '',
    monthlyAmount: '',
  };
}

export function createEmptyAdditionalIncome(): AdditionalIncomeRow {
  return {
    id: createRowId('addinc'),
    incomeType: '',
    verifiedThrough: '',
    monthlyAmount: '',
  };
}

export function createEmptyCoAppClubbedIncome(): CoAppClubbedIncomeRow {
  return {
    id: createRowId('coinc'),
    name: '',
    relation: '',
    source: '',
    verifiedThrough: '',
    monthlyAmount: '',
  };
}

export function createEmptyHouseholdExpense(): HouseholdExpenseRow {
  return {
    id: createRowId('hhexp'),
    expenseName: '',
    monthlyAmount: '',
  };
}

export function createEmptyBusinessExistingLoan(): BusinessExistingLoanRow {
  return {
    id: createRowId('bloan'),
    sourceName: '',
    amountTaken: '',
    frequency: '',
    emiAmount: '',
    tenure: '',
    loanBalance: '',
    modeOfPayment: '',
    comment: '',
  };
}

export function createEmptyPersonalAsset(): PersonalAssetRow {
  return {
    id: createRowId('passet'),
    assetName: '',
    expectedValue: '',
  };
}

export function createEmptyBusinessReference(): BusinessReferenceRow {
  return {
    id: createRowId('bref'),
    name: '',
    relation: '',
    contactNo: '',
    overallFeedback: '',
  };
}

export function createEmptyTpcCheck(): TpcCheckRow {
  return {
    id: createRowId('tpc'),
    nameAddressContact: '',
    confirmingStatus: '',
    overallRemarks: '',
  };
}

function repeat<T>(count: number, factory: () => T): T[] {
  return Array.from({ length: count }, () => factory());
}

export function createEmptyBusinessFormData(): BusinessPDFormData {
  return {
    // 00. Overview
    appNo: '',
    applicantName: '',
    branch: '',
    contactNumber: '',
    businessAddressVisited: '',

    // 01. Contacted Person Details
    personMetAge: '',
    personMetQualification: '',
    personMetGender: '',
    originalPanSeen: '',
    originalAadharSeen: '',
    totalBusinessVintage: '',
    sameAddressLast3Years: '',
    yearsAtCurrentBusinessAddress: '',
    previousBusinessAddress: '',
    businessOwnershipType: '',
    otherPartnersDetails: '',
    onlyBusinessPlace: '',
    otherBusinessPlaceAddress: '',

    // 02. Business Details
    businessEntityName: '',
    hasSignBoard: '',
    signBoardHasCustomerDetails: '',
    signBoardHasOtherDetails: '',
    natureOfBusiness: '',
    localityOfPremises: '',
    ownershipOfPremises: '',
    businessModelDetail: '',
    noOfEmployees: '',
    highLowSeasonMonths: '',
    machineryEquipmentUsed: '',

    // 02. Business Activity Details
    customersObservedDuringVisit: '',
    billsVerifiedCount: '',
    dailyFootfallNormalWeekend: '',
    businessActivityLevel: '',
    avgBillingsPerDay: '',
    avgValuePerBill: '',
    avgSaleNormalWeekend: '',
    repeatCustomersRevenueProp: '',
    highSeasonIncreasePct: '',
    lowSeasonDecreasePct: '',
    gstTurnoverPct: '',
    creditSalesPropPct: '',
    customerCreditPeriodMonths: '',
    creditPurchasesPropPct: '',
    supplierCreditPeriodMonths: '',
    operationalBankAccountsCount: '',

    // 02. Registration Details
    registrations: repeat(2, createEmptyRegistration),

    // 02. Employee Details
    hasSalaryWagesEmployees: '',
    permanentEmployeesCount: '',
    contractualEmployeesCount: '',
    familyMembersSupportingCount: '',

    // 03. Other Details
    isPhysicallyFit: '',
    notPhysicallyFitDetails: '',
    moneyInvestedInAsset: '',
    nonCashPaymentsShare: '',
    avgDistributorRelationshipYears: '',
    topSuppliers70PctCount: '',
    avgEmployeeExperienceYears: '',
    residingSameLocationYears: '',
    nativePlaceSameAsOps: '',
    stayingAtOpsLocationYears: '',
    personalGuaranteeGiven: '',
    dependentsAbove50: '',
    criticalMedicalHistory: '',
    ownsTwoWheeler: '',
    ownsFourWheeler: '',
    mobileTypeUsed: '',
    usingPhoneSince: '',
    socialMediaPlatforms: '',
    otherInterests: '',
    businessAssetsSeenDuringPd: '',
    utilityBillsVerification: '',
    adverseFamilyHistory: '',
    successorAbove50Details: '',

    // 03. Documents Verified
    documentsVerified: [
      createEmptyDocVerified('kaccha bills'),
      createEmptyDocVerified('banking'),
    ],

    // 04. Financial Details
    businessIncomes: repeat(2, createEmptyBusinessIncome),
    businessExpenses: repeat(2, createEmptyBusinessExpense),
    additionalIncomes: [createEmptyAdditionalIncome()],
    coAppClubbedIncomes: repeat(2, createEmptyCoAppClubbedIncome),
    householdExpenses: repeat(2, createEmptyHouseholdExpense),
    existingLoans: repeat(3, createEmptyBusinessExistingLoan),

    // 05. Assets & Business References
    personalAssets: repeat(5, createEmptyPersonalAsset),
    businessReferences: repeat(4, createEmptyBusinessReference),

    // 06. Property Details & TPC
    propertyIdentified: '',
    propertyAddress: '',
    endUseOfLoan: '',
    agreementSaleDeedValue: '',
    stampDutyRegistrationCost: '',
    repairRenovationAgreement: '',
    totalCostOfPurchaseConstruction: '',
    loanApplied: '',
    remainingOcr: '',
    ocrBankBalanceFd: '',
    ocrMutualFunds: '',
    ocrEpfoNps: '',
    ocrFamilySupport: '',
    ocrAnyOtherLabel: '',
    ocrAnyOtherAmount: '',
    tpcChecks: repeat(3, createEmptyTpcCheck),

    // 07. Final PD Status
    pdDecision: '',
    distanceBranch: '',
    pdOfficerName: '',
    employeeCode: '',
    pdOfficerDesignation: '',
    dateOfPd: '',
    totalTimeSpent: '',
  };
}

export function createSampleBusinessFormData(): BusinessPDFormData {
  return {
    // 00. Overview
    appNo: 'BL-2026-009341',
    applicantName: 'Rajeshwari Textiles (Prop. Mahesh B. Agarwal)',
    branch: 'Surat — Ring Road SME Branch',
    contactNumber: '9825144780',
    businessAddressVisited:
      'Shop No. 214–215, Millennium Textile Market, Ring Road, Surat, Gujarat - 395002',

    // 01. Contacted Person Details
    personMetAge: '42',
    personMetQualification: 'B.Com',
    personMetGender: 'Male',
    originalPanSeen: 'Yes',
    originalAadharSeen: 'Yes',
    totalBusinessVintage: '11',
    sameAddressLast3Years: 'Yes',
    yearsAtCurrentBusinessAddress: '8 Years',
    previousBusinessAddress: 'N/A (Same premises since 2018)',
    businessOwnershipType: 'Proprietorship',
    otherPartnersDetails: 'N/A — Sole Proprietorship',
    onlyBusinessPlace: 'No — Additional godown in Sachin GIDC',
    otherBusinessPlaceAddress:
      'Plot 48-B, Godown No. 3, Sachin Textile Park, Surat - 394230',

    // 02. Business Details
    businessEntityName: 'M/s Rajeshwari Textiles',
    hasSignBoard: 'Yes',
    signBoardHasCustomerDetails: 'Yes (Entity name & mobile displayed)',
    signBoardHasOtherDetails: 'No',
    natureOfBusiness: 'Wholesale Trading of Printed Sarees & Dress Materials',
    localityOfPremises: 'Commercial Textile Market (High Footfall)',
    ownershipOfPremises: 'Owned (In Applicant Name)',
    businessModelDetail:
      'Procures grey fabric from local weaving units in Pandesara, outsources dyeing & digital printing on job-work basis, and sells finished catalogues wholesale to retail shopkeepers across Gujarat, Maharashtra, and Rajasthan.',
    noOfEmployees: '9',
    highLowSeasonMonths: 'High: Oct–Feb & Apr–May | Low: Jul–Aug',
    machineryEquipmentUsed:
      'Folding tables, barcoding printer, billing PCs (2), fabric inspection light table, CCTV setup',

    // 02. Business Activity Details
    customersObservedDuringVisit: '6 walk-in wholesale buyers during 45-min visit',
    billsVerifiedCount: '18 Sales & 12 Purchase GST invoices verified',
    dailyFootfallNormalWeekend: 'Normal: 20–25 buyers/day | Weekend: 30–35 buyers/day',
    businessActivityLevel: 'High / Active',
    avgBillingsPerDay: '14',
    avgValuePerBill: '12,500',
    avgSaleNormalWeekend: 'Normal: Rs. 1,65,000/day | Weekend: Rs. 2,15,000/day',
    repeatCustomersRevenueProp: '75%',
    highSeasonIncreasePct: '35%',
    lowSeasonDecreasePct: '20%',
    gstTurnoverPct: '82%',
    creditSalesPropPct: '60%',
    customerCreditPeriodMonths: '1.5 Months',
    creditPurchasesPropPct: '55%',
    supplierCreditPeriodMonths: '1.5 Months',
    operationalBankAccountsCount:
      '3 (1 HDFC Current A/c, 1 SBI CC/OD A/c, 1 Kotak Personal Savings A/c)',

    // 02. Registration Details
    registrations: [
      {
        id: createRowId('reg'),
        natureOfLicense: 'GST Registration',
        licenseNo: '24ABCPA8821K1Z5',
        issuedOn: '2017-07-01',
        validTill: 'Active (Perpetual)',
        issuedBy: 'Goods & Services Tax Dept.',
      },
      {
        id: createRowId('reg'),
        natureOfLicense: 'Udyam MSME Certificate',
        licenseNo: 'UDYAM-GJ-22-0041982',
        issuedOn: '2021-03-14',
        validTill: 'Active',
        issuedBy: 'Ministry of MSME',
      },
    ],

    // 02. Employee Details
    hasSalaryWagesEmployees: 'Yes — Monthly salary register verified',
    permanentEmployeesCount: '7',
    contractualEmployeesCount: '2 (Packaging & dispatch helpers)',
    familyMembersSupportingCount: '1 (Younger brother assists in dispatch)',

    // 03. Other Details
    isPhysicallyFit: 'Yes',
    notPhysicallyFitDetails: 'N/A',
    moneyInvestedInAsset: 'Rs. 48,00,000 (Shop premises + stock + interiors)',
    nonCashPaymentsShare: '78% (NEFT/RTGS/UPI)',
    avgDistributorRelationshipYears: '7 Years',
    topSuppliers70PctCount: '5 Key Suppliers',
    avgEmployeeExperienceYears: '4.5 Years',
    residingSameLocationYears: '16 Years (Vesu, Surat)',
    nativePlaceSameAsOps: 'No (Native: Pali, Rajasthan)',
    stayingAtOpsLocationYears: '16 Years',
    personalGuaranteeGiven: 'No',
    dependentsAbove50: 'Yes — Father (68) & Mother (64)',
    criticalMedicalHistory: 'No',
    ownsTwoWheeler: 'Yes — Honda Activa (2021)',
    ownsFourWheeler: 'Yes — Maruti Ertiga ZXi (2024)',
    mobileTypeUsed: 'Samsung Galaxy S24',
    usingPhoneSince: '1.5 Years (Same mobile number for 12 years)',
    socialMediaPlatforms: 'WhatsApp Business, Instagram (Catalogue updates)',
    otherInterests: 'Community trade association events, cricket',
    businessAssetsSeenDuringPd:
      'Inventory stock approx. Rs. 28–32 Lakhs neatly racked, 2 billing counters, sample display racks, CCTV cameras',
    utilityBillsVerification:
      'Torrent Power commercial electricity bill verified — avg Rs. 6,400/month, aligned with 10 AM–8 PM shop operations and AC usage.',
    adverseFamilyHistory: 'No adverse habits or informal borrowing observed',
    successorAbove50Details: 'N/A (Applicant is 42; brother already assists in daily operations)',

    // 03. Documents Verified
    documentsVerified: [
      {
        id: createRowId('doc'),
        documentName: 'kaccha bills',
        documentType: 'Daily dispatch & rough sales book (last 3 months verified)',
      },
      {
        id: createRowId('doc'),
        documentName: 'banking',
        documentType: 'HDFC Current & SBI OD 12-month statements verified',
      },
      {
        id: createRowId('doc'),
        documentName: 'GST Returns (GSTR-3B)',
        documentType: 'FY 2025-26 & YTD 2026-27 verified on portal',
      },
    ],

    // 04. Financial Details
    businessIncomes: [
      {
        id: createRowId('binc'),
        activityName: 'Wholesale Saree & Dress Material Sales',
        dailyAmount: '1,70,000',
        monthlyAmount: '44,20,000',
      },
      {
        id: createRowId('binc'),
        activityName: 'Catalogue Bulk Orders (Inter-state)',
        dailyAmount: '25,000',
        monthlyAmount: '6,50,000',
      },
    ],
    businessExpenses: [
      {
        id: createRowId('bexp'),
        expenseName: 'Fabric Purchase & Job-Work Printing',
        dailyAmount: '1,58,000',
        monthlyAmount: '41,08,000',
      },
      {
        id: createRowId('bexp'),
        expenseName: 'Staff Salaries, Electricity, Transport & Godown Rent',
        dailyAmount: '11,200',
        monthlyAmount: '2,91,000',
      },
    ],
    additionalIncomes: [
      {
        id: createRowId('addinc'),
        incomeType: 'Rental Income (Commercial Shop)',
        verifiedThrough: 'Registered Rent Agreement & Bank Credits',
        monthlyAmount: '28,000',
      },
    ],
    coAppClubbedIncomes: [
      {
        id: createRowId('coinc'),
        name: 'Sunita Mahesh Agarwal',
        relation: 'Spouse',
        source: 'Boutique Stitching & Embroidery Unit',
        verifiedThrough: 'ITR & Savings Bank Statement',
        monthlyAmount: '45,000',
      },
      createEmptyCoAppClubbedIncome(),
    ],
    householdExpenses: [
      {
        id: createRowId('hhexp'),
        expenseName: 'Groceries, Utilities & Domestic Staff',
        monthlyAmount: '48,000',
      },
      {
        id: createRowId('hhexp'),
        expenseName: 'Children Education & Insurance',
        monthlyAmount: '24,000',
      },
    ],
    existingLoans: [
      {
        id: createRowId('bloan'),
        sourceName: 'Local Textile Association Co-op Society',
        amountTaken: '5,00,000',
        frequency: 'Monthly',
        emiAmount: '22,500',
        tenure: '24 Months',
        loanBalance: '1,80,000',
        modeOfPayment: 'ECS / Bank Transfer',
        comment: 'Regular track; 8 EMIs remaining',
      },
      createEmptyBusinessExistingLoan(),
      createEmptyBusinessExistingLoan(),
    ],

    // 05. Assets & Business References
    personalAssets: [
      {
        id: createRowId('passet'),
        assetName: 'Self-Occupied 3BHK Flat (Vesu, Surat)',
        expectedValue: '1,15,00,000',
      },
      {
        id: createRowId('passet'),
        assetName: 'Owned Commercial Shop (Millennium Market)',
        expectedValue: '65,00,000',
      },
      {
        id: createRowId('passet'),
        assetName: 'Fixed Deposits & Liquid Mutual Funds',
        expectedValue: '24,50,000',
      },
      {
        id: createRowId('passet'),
        assetName: 'Gold Jewellery (Family)',
        expectedValue: '18,00,000',
      },
      createEmptyPersonalAsset(),
    ],
    businessReferences: [
      {
        id: createRowId('bref'),
        name: 'Kishorebhai Patel (Shreeji Fabrics)',
        relation: 'Supplier',
        contactNo: '9825091122',
        overallFeedback: 'Positive — 8 yrs relationship, timely payments within 45 days',
      },
      {
        id: createRowId('bref'),
        name: 'Navin Shah (Mahalaxmi Saree Emporium)',
        relation: 'Customer',
        contactNo: '9898120045',
        overallFeedback: 'Positive — Regular buyer for 5 yrs, good quality & dispatch',
      },
      createEmptyBusinessReference(),
      createEmptyBusinessReference(),
    ],

    // 06. Property Details & TPC
    propertyIdentified: 'Yes',
    propertyAddress:
      'Unit No. 408, 4th Floor, Prime Textile Plaza, Saroli, Surat - 395010',
    endUseOfLoan: 'Purchase of Additional Commercial Office / Showroom',
    agreementSaleDeedValue: '75,00,000',
    stampDutyRegistrationCost: '4,50,000',
    repairRenovationAgreement: '3,50,000',
    totalCostOfPurchaseConstruction: '83,00,000',
    loanApplied: '60,00,000',
    remainingOcr: '23,00,000',
    ocrBankBalanceFd: '14,00,000',
    ocrMutualFunds: '6,00,000',
    ocrEpfoNps: '0',
    ocrFamilySupport: '3,00,000',
    ocrAnyOtherLabel: '',
    ocrAnyOtherAmount: '',
    tpcChecks: [
      {
        id: createRowId('tpc'),
        nameAddressContact: 'Shop 216 Neighbour — Ramesh Jain (9825100321)',
        confirmingStatus: 'Positive',
        overallRemarks: 'Confirmed applicant owns shop and operates daily for 8+ years',
      },
      {
        id: createRowId('tpc'),
        nameAddressContact: 'Market Association Secretary — Dinesh Desai (9825411900)',
        confirmingStatus: 'Positive',
        overallRemarks: 'Confirmed clean market reputation and continuity of business',
      },
      createEmptyTpcCheck(),
    ],

    // 07. Final PD Status
    pdDecision: 'Positive / Recommended',
    distanceBranch: '4.5 km from Surat Ring Road Branch',
    pdOfficerName: 'Kunal H. Mehta',
    employeeCode: 'EMP-51804',
    pdOfficerDesignation: 'Area Credit Manager — SME',
    dateOfPd: '2026-11-25',
    totalTimeSpent: '55 Minutes',
  };
}

const BUSINESS_SCALAR_FIELDS: Record<
  BusinessSectionId,
  (keyof BusinessPDFormData)[]
> = {
  'bsec-overview': [
    'appNo',
    'applicantName',
    'branch',
    'contactNumber',
    'businessAddressVisited',
  ],
  'bsec-contacted': [
    'personMetAge',
    'personMetQualification',
    'personMetGender',
    'originalPanSeen',
    'originalAadharSeen',
    'totalBusinessVintage',
    'sameAddressLast3Years',
    'yearsAtCurrentBusinessAddress',
    'previousBusinessAddress',
    'businessOwnershipType',
    'otherPartnersDetails',
    'onlyBusinessPlace',
    'otherBusinessPlaceAddress',
  ],
  'bsec-business': [
    'businessEntityName',
    'hasSignBoard',
    'signBoardHasCustomerDetails',
    'signBoardHasOtherDetails',
    'natureOfBusiness',
    'localityOfPremises',
    'ownershipOfPremises',
    'businessModelDetail',
    'noOfEmployees',
    'highLowSeasonMonths',
    'machineryEquipmentUsed',
    'customersObservedDuringVisit',
    'billsVerifiedCount',
    'dailyFootfallNormalWeekend',
    'businessActivityLevel',
    'avgBillingsPerDay',
    'avgValuePerBill',
    'avgSaleNormalWeekend',
    'repeatCustomersRevenueProp',
    'highSeasonIncreasePct',
    'lowSeasonDecreasePct',
    'gstTurnoverPct',
    'creditSalesPropPct',
    'customerCreditPeriodMonths',
    'creditPurchasesPropPct',
    'supplierCreditPeriodMonths',
    'operationalBankAccountsCount',
    'hasSalaryWagesEmployees',
    'permanentEmployeesCount',
    'contractualEmployeesCount',
    'familyMembersSupportingCount',
  ],
  'bsec-other': [
    'isPhysicallyFit',
    'notPhysicallyFitDetails',
    'moneyInvestedInAsset',
    'nonCashPaymentsShare',
    'avgDistributorRelationshipYears',
    'topSuppliers70PctCount',
    'avgEmployeeExperienceYears',
    'residingSameLocationYears',
    'nativePlaceSameAsOps',
    'stayingAtOpsLocationYears',
    'personalGuaranteeGiven',
    'dependentsAbove50',
    'criticalMedicalHistory',
    'ownsTwoWheeler',
    'ownsFourWheeler',
    'mobileTypeUsed',
    'usingPhoneSince',
    'socialMediaPlatforms',
    'otherInterests',
    'businessAssetsSeenDuringPd',
    'utilityBillsVerification',
    'adverseFamilyHistory',
    'successorAbove50Details',
  ],
  'bsec-financial': [],
  'bsec-assets-refs': [],
  'bsec-property': [
    'propertyIdentified',
    'propertyAddress',
    'endUseOfLoan',
    'agreementSaleDeedValue',
    'stampDutyRegistrationCost',
    'repairRenovationAgreement',
    'totalCostOfPurchaseConstruction',
    'loanApplied',
    'remainingOcr',
  ],
  'bsec-status': [
    'pdDecision',
    'distanceBranch',
    'pdOfficerName',
    'employeeCode',
    'pdOfficerDesignation',
    'dateOfPd',
    'totalTimeSpent',
  ],
};

function hasAnyRowData<T extends object>(rows: T[]): boolean {
  return rows.some((row) =>
    Object.entries(row).some(
      ([k, v]) => k !== 'id' && typeof v === 'string' && v.trim().length > 0,
    ),
  );
}

export function computeBusinessProgress(data: BusinessPDFormData): {
  overallPercent: number;
  totalFilled: number;
  totalFields: number;
  bySection: Record<BusinessSectionId, { filled: number; total: number }>;
} {
  const bySection = {} as Record<
    BusinessSectionId,
    { filled: number; total: number }
  >;
  let totalFilled = 0;
  let totalFields = 0;

  for (const sec of BUSINESS_SECTIONS) {
    const keys = BUSINESS_SCALAR_FIELDS[sec.id];
    let filled = 0;
    let total = keys.length;

    for (const key of keys) {
      const val = data[key];
      if (typeof val === 'string' && val.trim().length > 0) {
        filled += 1;
      }
    }

    if (sec.id === 'bsec-business') {
      total += 1;
      if (hasAnyRowData(data.registrations)) filled += 1;
    } else if (sec.id === 'bsec-other') {
      total += 1;
      if (data.documentsVerified.some((d) => d.documentType.trim().length > 0)) {
        filled += 1;
      }
    } else if (sec.id === 'bsec-financial') {
      total = 6;
      if (hasAnyRowData(data.businessIncomes)) filled += 1;
      if (hasAnyRowData(data.businessExpenses)) filled += 1;
      if (hasAnyRowData(data.additionalIncomes)) filled += 1;
      if (hasAnyRowData(data.coAppClubbedIncomes)) filled += 1;
      if (hasAnyRowData(data.householdExpenses)) filled += 1;
      if (hasAnyRowData(data.existingLoans)) filled += 1;
    } else if (sec.id === 'bsec-assets-refs') {
      total = 2;
      if (hasAnyRowData(data.personalAssets)) filled += 1;
      if (hasAnyRowData(data.businessReferences)) filled += 1;
    } else if (sec.id === 'bsec-property') {
      total += 2;
      const ocrFilled =
        parseAmount(data.ocrBankBalanceFd) > 0 ||
        parseAmount(data.ocrMutualFunds) > 0 ||
        parseAmount(data.ocrEpfoNps) > 0 ||
        parseAmount(data.ocrFamilySupport) > 0 ||
        parseAmount(data.ocrAnyOtherAmount) > 0;
      if (ocrFilled) filled += 1;
      if (hasAnyRowData(data.tpcChecks)) filled += 1;
    }

    bySection[sec.id] = { filled, total };
    totalFilled += filled;
    totalFields += total;
  }

  const overallPercent =
    totalFields > 0 ? Math.round((totalFilled / totalFields) * 100) : 0;

  return { overallPercent, totalFilled, totalFields, bySection };
}

export function computeBusinessFinancials(data: BusinessPDFormData): {
  monthlyBusinessIncome: number;
  monthlyBusinessExpense: number;
  netMonthlyBusinessSurplus: number;
  monthlyAdditionalIncome: number;
  monthlyCoAppIncome: number;
  monthlyHouseholdExpense: number;
  monthlyUnreflectedEmi: number;
  totalPersonalAssets: number;
  ocrTotal: number;
  totalPropertyCost: number;
  loanApplied: number;
} {
  const monthlyBusinessIncome = data.businessIncomes.reduce(
    (s, r) => s + parseAmount(r.monthlyAmount),
    0,
  );
  const monthlyBusinessExpense = data.businessExpenses.reduce(
    (s, r) => s + parseAmount(r.monthlyAmount),
    0,
  );
  const monthlyAdditionalIncome = data.additionalIncomes.reduce(
    (s, r) => s + parseAmount(r.monthlyAmount),
    0,
  );
  const monthlyCoAppIncome = data.coAppClubbedIncomes.reduce(
    (s, r) => s + parseAmount(r.monthlyAmount),
    0,
  );
  const monthlyHouseholdExpense = data.householdExpenses.reduce(
    (s, r) => s + parseAmount(r.monthlyAmount),
    0,
  );
  const monthlyUnreflectedEmi = data.existingLoans.reduce(
    (s, r) => s + parseAmount(r.emiAmount),
    0,
  );
  const totalPersonalAssets = data.personalAssets.reduce(
    (s, r) => s + parseAmount(r.expectedValue),
    0,
  );
  const ocrTotal =
    parseAmount(data.ocrBankBalanceFd) +
    parseAmount(data.ocrMutualFunds) +
    parseAmount(data.ocrEpfoNps) +
    parseAmount(data.ocrFamilySupport) +
    parseAmount(data.ocrAnyOtherAmount);

  const totalPropertyCost = parseAmount(data.totalCostOfPurchaseConstruction);
  const loanApplied = parseAmount(data.loanApplied);

  return {
    monthlyBusinessIncome,
    monthlyBusinessExpense,
    netMonthlyBusinessSurplus: monthlyBusinessIncome - monthlyBusinessExpense,
    monthlyAdditionalIncome,
    monthlyCoAppIncome,
    monthlyHouseholdExpense,
    monthlyUnreflectedEmi,
    totalPersonalAssets,
    ocrTotal,
    totalPropertyCost,
    loanApplied,
  };
}
