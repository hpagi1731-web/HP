export interface RegistrationRow {
  id: string;
  natureOfLicense: string;
  licenseNo: string;
  issuedOn: string;
  validTill: string;
  issuedBy: string;
}

export interface DocumentVerifiedRow {
  id: string;
  documentName: string;
  documentType: string;
}

export interface BusinessIncomeRow {
  id: string;
  activityName: string;
  dailyAmount: string;
  monthlyAmount: string;
}

export interface BusinessExpenseRow {
  id: string;
  expenseName: string;
  dailyAmount: string;
  monthlyAmount: string;
}

export interface AdditionalIncomeRow {
  id: string;
  incomeType: string;
  verifiedThrough: string;
  monthlyAmount: string;
}

export interface CoAppClubbedIncomeRow {
  id: string;
  name: string;
  relation: string;
  source: string;
  verifiedThrough: string;
  monthlyAmount: string;
}

export interface HouseholdExpenseRow {
  id: string;
  expenseName: string;
  monthlyAmount: string;
}

export interface BusinessExistingLoanRow {
  id: string;
  sourceName: string;
  amountTaken: string;
  frequency: string;
  emiAmount: string;
  tenure: string;
  loanBalance: string;
  modeOfPayment: string;
  comment: string;
}

export interface PersonalAssetRow {
  id: string;
  assetName: string;
  expectedValue: string;
}

export interface BusinessReferenceRow {
  id: string;
  name: string;
  relation: string;
  contactNo: string;
  overallFeedback: string;
}

export interface TpcCheckRow {
  id: string;
  nameAddressContact: string;
  confirmingStatus: '' | 'Positive' | 'Negative';
  overallRemarks: string;
}

export interface BusinessPDFormData {
  // 00. Application Overview
  appNo: string;
  applicantName: string;
  branch: string;
  contactNumber: string;
  businessAddressVisited: string;

  // 01. Contacted Person Details
  personMetAge: string;
  personMetQualification: string;
  personMetGender: string;
  originalPanSeen: string;
  originalAadharSeen: string;
  totalBusinessVintage: string;
  sameAddressLast3Years: string;
  yearsAtCurrentBusinessAddress: string;
  previousBusinessAddress: string;
  businessOwnershipType: string;
  otherPartnersDetails: string;
  onlyBusinessPlace: string;
  otherBusinessPlaceAddress: string;

  // 02. Business Details
  businessEntityName: string;
  hasSignBoard: string;
  signBoardHasCustomerDetails: string;
  signBoardHasOtherDetails: string;
  natureOfBusiness: string;
  localityOfPremises: string;
  ownershipOfPremises: string;
  businessModelDetail: string;
  noOfEmployees: string;
  highLowSeasonMonths: string;
  machineryEquipmentUsed: string;

  // 02. Business Activity Details
  customersObservedDuringVisit: string;
  billsVerifiedCount: string;
  dailyFootfallNormalWeekend: string;
  businessActivityLevel: string;
  avgBillingsPerDay: string;
  avgValuePerBill: string;
  avgSaleNormalWeekend: string;
  repeatCustomersRevenueProp: string;
  highSeasonIncreasePct: string;
  lowSeasonDecreasePct: string;
  gstTurnoverPct: string;
  creditSalesPropPct: string;
  customerCreditPeriodMonths: string;
  creditPurchasesPropPct: string;
  supplierCreditPeriodMonths: string;
  operationalBankAccountsCount: string;

  // 02. Registration Details
  registrations: RegistrationRow[];

  // 02. Employee Details
  hasSalaryWagesEmployees: string;
  permanentEmployeesCount: string;
  contractualEmployeesCount: string;
  familyMembersSupportingCount: string;

  // 03. Other Details
  isPhysicallyFit: string;
  notPhysicallyFitDetails: string;
  moneyInvestedInAsset: string;
  nonCashPaymentsShare: string;
  avgDistributorRelationshipYears: string;
  topSuppliers70PctCount: string;
  avgEmployeeExperienceYears: string;
  residingSameLocationYears: string;
  nativePlaceSameAsOps: string;
  stayingAtOpsLocationYears: string;
  personalGuaranteeGiven: string;
  dependentsAbove50: string;
  criticalMedicalHistory: string;
  ownsTwoWheeler: string;
  ownsFourWheeler: string;
  mobileTypeUsed: string;
  usingPhoneSince: string;
  socialMediaPlatforms: string;
  otherInterests: string;
  businessAssetsSeenDuringPd: string;
  utilityBillsVerification: string;
  adverseFamilyHistory: string;
  successorAbove50Details: string;

  // 03. Documents Verified at Business premises
  documentsVerified: DocumentVerifiedRow[];

  // 04. Financial Details
  businessIncomes: BusinessIncomeRow[];
  businessExpenses: BusinessExpenseRow[];
  additionalIncomes: AdditionalIncomeRow[];
  coAppClubbedIncomes: CoAppClubbedIncomeRow[];
  householdExpenses: HouseholdExpenseRow[];
  existingLoans: BusinessExistingLoanRow[];

  // 05. Asset Details & Business References
  personalAssets: PersonalAssetRow[];
  businessReferences: BusinessReferenceRow[];

  // 06. Property Details & TPC
  propertyIdentified: string;
  propertyAddress: string;
  endUseOfLoan: string;
  agreementSaleDeedValue: string;
  stampDutyRegistrationCost: string;
  repairRenovationAgreement: string;
  totalCostOfPurchaseConstruction: string;
  loanApplied: string;
  remainingOcr: string;
  ocrBankBalanceFd: string;
  ocrMutualFunds: string;
  ocrEpfoNps: string;
  ocrFamilySupport: string;
  ocrAnyOtherLabel: string;
  ocrAnyOtherAmount: string;
  tpcChecks: TpcCheckRow[];

  // 07. Final PD Status
  pdDecision: string;
  distanceBranch: string;
  pdOfficerName: string;
  employeeCode: string;
  pdOfficerDesignation: string;
  dateOfPd: string;
  totalTimeSpent: string;
}

export type BusinessSectionId =
  | 'bsec-overview'
  | 'bsec-contacted'
  | 'bsec-business'
  | 'bsec-other'
  | 'bsec-financial'
  | 'bsec-assets-refs'
  | 'bsec-property'
  | 'bsec-status';

export interface BusinessSectionMeta {
  id: BusinessSectionId;
  index: string;
  shortLabel: string;
  title: string;
  subtitle: string;
}
