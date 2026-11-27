export interface CoApplicantRow {
  id: string;
  name: string;
  relation: string;
  propertyOwner: '' | 'Yes' | 'No';
}

export interface PriorWorkRow {
  id: string;
  employerName: string;
  periodOfEmployment: string;
  designation: string;
  remarks: string;
}

export interface OtherIncomeRow {
  id: string;
  incomeType: string;
  source: string;
  amount: string;
  remarks: string;
}

export interface BankingDetailRow {
  id: string;
  bankName: string;
  accountNumber: string;
  accountType: string;
  repaymentBank: string;
  clarification: string;
}

export interface OtherLoanRow {
  id: string;
  loanType: string;
  financier: string;
  amount: string;
  tenureYears: string;
  monthlyEmi: string;
  emiBounces: string;
  bounceReason: string;
}

export interface AssetInvestmentRow {
  id: string;
  assetName: string;
  approxValue: string;
  remarks: string;
}

export interface OcrSourceRow {
  id: string;
  source: string;
  amount: string;
}

export interface ReferenceRow {
  id: string;
  name: string;
  relation: string;
  mobileNo: string;
  refCheckStatus: string;
}

export interface PDFormData {
  // 0. Application Overview
  appNo: string;
  loginDate: string;
  applicantName: string;
  mobileNo: string;
  emailId: string;
  altMobileNo: string;
  headerPropertyAddress: string;

  // 1. Applicant Details
  loanAmountRequested: string;
  loanTenureRequested: string;
  loanPurpose: string;
  coApplicants: CoApplicantRow[];

  // 2. Personal Details — Basic Details
  currentResidenceAddress: string;
  residenceStatus: string;
  maritalStatus: string;
  educationalBackground: string;
  noOfDependents: string;

  // 2. Personal Details — Employment and Experience Details
  employerNameAddress: string;
  designation: string;
  department: string;
  dateOfJoining: string;
  reportingManagerName: string;
  reportingManagerDesignation: string;
  reportingManagerContact: string;

  // 2. Personal Details — Work Experience & Other Income
  totalWorkExperience: string;
  priorWork: PriorWorkRow[];
  otherIncome: OtherIncomeRow[];

  // 2. Personal Details — Additional Personal Questions (10 exact questions)
  yearsAtCurrentLocation: string;
  personalGuaranteeGiven: string;
  dependantsAbove50: string;
  criticalMedicalHistory: string;
  ownsTwoWheeler: string;
  ownsFourWheeler: string;
  mobileTypeUsed: string;
  usingPhoneSince: string;
  socialMediaPlatforms: string;
  otherInterests: string;

  // 3. Financial Details
  bankingDetails: BankingDetailRow[];
  otherLoans: OtherLoanRow[];
  assetsAndInvestments: AssetInvestmentRow[];

  // 4. Property Details
  propertyAddress: string;
  propertyLocation: string;
  endUseOfLoanProperty: string;
  propertyCompletionStatus: string;
  totalCostOfProperty: string;
  loanApplied: string;
  ocrToBePaid: string;
  ocrSources: OcrSourceRow[];

  // 5. Reference Check
  references: ReferenceRow[];

  // 6. Final Status
  discussionCompletedBy: string;
  discussionDateTime: string;
  overallRemarks: string;
  finalStatus: string;
  signature: string;
}

export type SectionId =
  | 'sec-header'
  | 'sec-applicant'
  | 'sec-personal'
  | 'sec-financial'
  | 'sec-property'
  | 'sec-reference'
  | 'sec-status';

export interface SectionMeta {
  id: SectionId;
  index: string;
  shortLabel: string;
  title: string;
  subtitle: string;
}
