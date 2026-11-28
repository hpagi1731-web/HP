import type {
  CashSalaryFormData,
  CashSalarySectionId,
  CashSalarySectionMeta,
  SalaryRecordFormat,
} from '../types/cashSalaryForm';
import { parseAmount } from './sampleData';

export const CASH_SALARY_SECTIONS: CashSalarySectionMeta[] = [
  {
    id: 'csec-overview',
    index: '00',
    shortLabel: 'Visit Overview',
    title: 'Visit & Application Overview',
    subtitle: 'Application number, branch, visit schedule, and applicant name',
  },
  {
    id: 'csec-employer',
    index: '01',
    shortLabel: 'Employer & Office',
    title: 'Employer & Office Premises',
    subtitle: 'Employer profile, address confirmation, landmark, locality, and office type',
  },
  {
    id: 'csec-official',
    index: '02',
    shortLabel: 'Official & Activity',
    title: 'Official Met & Business Activity',
    subtitle: 'Contacted official details, visiting card, activity level, and online presence',
  },
  {
    id: 'csec-employee',
    index: '03',
    shortLabel: 'Employee Details',
    title: 'Applicant / Employee Details',
    subtitle: 'Role, drawn salary, tenure, job type, and verified salary/attendance records',
  },
  {
    id: 'csec-outcome',
    index: '04',
    shortLabel: 'Verification',
    title: 'Employment Verification & Sign-off',
    subtitle: 'Verification decision, comments, verifier name, and signature',
  },
];

export const SALARY_RECORD_FORMAT_OPTIONS: SalaryRecordFormat[] = [
  'Computer Tally',
  'Computer in Excel / Word',
  'Salary Slip',
  'Cash Vouchers',
  'Salary register',
  'Rough Diary',
];

export function createEmptyCashSalaryFormData(): CashSalaryFormData {
  return {
    // 00. Overview
    appNo: '',
    branch: '',
    dateOfVisit: '',
    timeOfVisit: '',
    applicantName: '',

    // 01. Employer & Premises
    employerName: '',
    natureOfBusiness: '',
    productsServicesProvided: '',
    employerVintageSamePlace: '',
    employerAddress: '',
    employerTelephoneNo: '',
    employerAddressConfirmed: '',
    prominentLandmark: '',
    localityOfOffice: '',
    typeOfOffice: '',
    approxOfficeAreaSqFt: '',

    // 02. Official Met & Activity
    officialMetName: '',
    officialMetDesignation: '',
    officialDirectNo: '',
    officialMobileNo: '',
    visitingCardObtained: '',
    businessActivityLevel: '',
    employeesSightedCount: '',
    clientsSightedCount: '',
    employerOnlinePresence: '',

    // 03. Applicant / Employee Details
    designation: '',
    department: '',
    applicantGrade: '',
    salaryDrawn: '',
    dateOfJoining: '',
    yearsOfServiceCompleted: '',
    pfAccountNumber: '',
    typeOfJob: '',
    natureOfJob: '',
    attendanceRecordsFound: '',
    salaryRecordsMaintained: '',
    salaryAsPerRecordsVerified: '',
    salaryRecordsMaintainedSince: '',
    salaryRecordFormats: [],

    // 04. Outcome & Sign-off
    employmentVerification: '',
    comments: '',
    verifierName: '',
    verifierSignature: '',
  };
}

export function createSampleCashSalaryFormData(): CashSalaryFormData {
  return {
    // 00. Overview
    appNo: 'CS-2026-003194',
    branch: 'Ahmedabad — Naroda Branch',
    dateOfVisit: '2026-11-26',
    timeOfVisit: '14:15',
    applicantName: 'Nitin Rameshbhai Panchal',

    // 01. Employer & Premises
    employerName: 'Shree Ambica Precision Engineering Works',
    natureOfBusiness: 'Precision CNC Machining & Industrial Spare Parts',
    productsServicesProvided:
      'CNC turned shafts, brass bushes, hydraulic fittings, and custom industrial fasteners',
    employerVintageSamePlace: '14 Years',
    employerAddress:
      'Plot No. 118/B, Phase 2, GIDC Industrial Estate, Naroda, Ahmedabad, Gujarat - 382330',
    employerTelephoneNo: '079-22814490',
    employerAddressConfirmed: 'Easily Located',
    prominentLandmark: 'Opposite GIDC Water Tank, Near Galaxy Circle',
    localityOfOffice: 'Small Scale Industrial Area',
    typeOfOffice: 'Industry / Factory',
    approxOfficeAreaSqFt: '3,200',

    // 02. Official Met & Activity
    officialMetName: 'Harshadbhai K. Patel',
    officialMetDesignation: 'Proprietor / Plant Manager',
    officialDirectNo: '079-22814491',
    officialMobileNo: '9825066318',
    visitingCardObtained: 'Yes',
    businessActivityLevel: 'High',
    employeesSightedCount: '16',
    clientsSightedCount: '3',
    employerOnlinePresence: 'Google Business Profile, IndiaMART listing',

    // 03. Applicant / Employee Details
    designation: 'Senior CNC Machine Operator & Floor Supervisor',
    department: 'Production & Machining',
    applicantGrade: 'Supervisor (Grade II)',
    salaryDrawn: '34,500',
    dateOfJoining: '2021-06-01',
    yearsOfServiceCompleted: '5.5 Years',
    pfAccountNumber: 'Not Applicable (Unit below mandatory PF threshold)',
    typeOfJob: 'Permanent',
    natureOfJob: 'Non Transferable',
    attendanceRecordsFound: 'Yes',
    salaryRecordsMaintained: 'Yes',
    salaryAsPerRecordsVerified: '34,500',
    salaryRecordsMaintainedSince: 'April 2020',
    salaryRecordFormats: ['Salary register', 'Cash Vouchers'],

    // 04. Outcome & Sign-off
    employmentVerification: 'Satisfied',
    comments:
      'Visited factory premises in Naroda GIDC during working hours. All CNC machines were operational with 16 staff working on shift. Met proprietor Harshadbhai Patel who confirmed applicant has been permanently employed since June 2021. Verified handwritten attendance muster and signed monthly cash salary register & vouchers for the last 6 months showing regular cash payout of Rs. 34,500/month.',
    verifierName: 'Pratik V. Solanki',
    verifierSignature: 'Pratik V. Solanki',
  };
}

const CASH_SCALAR_FIELDS: Record<
  CashSalarySectionId,
  Exclude<keyof CashSalaryFormData, 'salaryRecordFormats'>[]
> = {
  'csec-overview': [
    'appNo',
    'branch',
    'dateOfVisit',
    'timeOfVisit',
    'applicantName',
  ],
  'csec-employer': [
    'employerName',
    'natureOfBusiness',
    'productsServicesProvided',
    'employerVintageSamePlace',
    'employerAddress',
    'employerTelephoneNo',
    'employerAddressConfirmed',
    'prominentLandmark',
    'localityOfOffice',
    'typeOfOffice',
    'approxOfficeAreaSqFt',
  ],
  'csec-official': [
    'officialMetName',
    'officialMetDesignation',
    'officialDirectNo',
    'officialMobileNo',
    'visitingCardObtained',
    'businessActivityLevel',
    'employeesSightedCount',
    'clientsSightedCount',
    'employerOnlinePresence',
  ],
  'csec-employee': [
    'designation',
    'department',
    'applicantGrade',
    'salaryDrawn',
    'dateOfJoining',
    'yearsOfServiceCompleted',
    'pfAccountNumber',
    'typeOfJob',
    'natureOfJob',
    'attendanceRecordsFound',
    'salaryRecordsMaintained',
    'salaryAsPerRecordsVerified',
    'salaryRecordsMaintainedSince',
  ],
  'csec-outcome': [
    'employmentVerification',
    'comments',
    'verifierName',
    'verifierSignature',
  ],
};

export function computeCashSalaryProgress(data: CashSalaryFormData): {
  overallPercent: number;
  totalFilled: number;
  totalFields: number;
  bySection: Record<CashSalarySectionId, { filled: number; total: number }>;
} {
  const bySection = {} as Record<
    CashSalarySectionId,
    { filled: number; total: number }
  >;
  let totalFilled = 0;
  let totalFields = 0;

  for (const sec of CASH_SALARY_SECTIONS) {
    const keys = CASH_SCALAR_FIELDS[sec.id];
    let filled = 0;
    let total = keys.length;

    for (const key of keys) {
      if (data[key].trim().length > 0) filled += 1;
    }

    if (sec.id === 'csec-employee') {
      total += 1;
      if (data.salaryRecordFormats.length > 0) filled += 1;
    }

    bySection[sec.id] = { filled, total };
    totalFilled += filled;
    totalFields += total;
  }

  const overallPercent =
    totalFields > 0 ? Math.round((totalFilled / totalFields) * 100) : 0;

  return { overallPercent, totalFilled, totalFields, bySection };
}

export function computeCashSalarySummary(data: CashSalaryFormData): {
  salaryDrawn: number;
  verifiedSalary: number;
  employeesSighted: string;
  activityLevel: string;
  verificationStatus: string;
} {
  return {
    salaryDrawn: parseAmount(data.salaryDrawn),
    verifiedSalary: parseAmount(data.salaryAsPerRecordsVerified),
    employeesSighted: data.employeesSightedCount.trim() || '—',
    activityLevel: data.businessActivityLevel.trim() || '—',
    verificationStatus: data.employmentVerification.trim() || '—',
  };
}
