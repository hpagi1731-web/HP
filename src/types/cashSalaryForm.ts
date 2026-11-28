export type SalaryRecordFormat =
  | 'Computer Tally'
  | 'Computer in Excel / Word'
  | 'Salary Slip'
  | 'Cash Vouchers'
  | 'Salary register'
  | 'Rough Diary';

export interface CashSalaryFormData {
  // 00. Visit & Application Overview
  appNo: string;
  branch: string;
  dateOfVisit: string;
  timeOfVisit: string;
  applicantName: string;

  // 01. Employer & Premises Details
  employerName: string;
  natureOfBusiness: string;
  productsServicesProvided: string;
  employerVintageSamePlace: string;
  employerAddress: string;
  employerTelephoneNo: string;
  employerAddressConfirmed: string;
  prominentLandmark: string;
  localityOfOffice: string;
  typeOfOffice: string;
  approxOfficeAreaSqFt: string;

  // 02. Official Met & Business Activity
  officialMetName: string;
  officialMetDesignation: string;
  officialDirectNo: string;
  officialMobileNo: string;
  visitingCardObtained: string;
  businessActivityLevel: string;
  employeesSightedCount: string;
  clientsSightedCount: string;
  employerOnlinePresence: string;

  // 03. Applicant / Employee Details
  designation: string;
  department: string;
  applicantGrade: string;
  salaryDrawn: string;
  dateOfJoining: string;
  yearsOfServiceCompleted: string;
  pfAccountNumber: string;
  typeOfJob: string;
  natureOfJob: string;
  attendanceRecordsFound: string;
  salaryRecordsMaintained: string;
  salaryAsPerRecordsVerified: string;
  salaryRecordsMaintainedSince: string;
  salaryRecordFormats: SalaryRecordFormat[];

  // 04. Verification Outcome & Sign-off
  employmentVerification: string;
  comments: string;
  verifierName: string;
  verifierSignature: string;
}

export type CashSalarySectionId =
  | 'csec-overview'
  | 'csec-employer'
  | 'csec-official'
  | 'csec-employee'
  | 'csec-outcome';

export interface CashSalarySectionMeta {
  id: CashSalarySectionId;
  index: string;
  shortLabel: string;
  title: string;
  subtitle: string;
}
