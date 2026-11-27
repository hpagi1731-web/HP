import React from 'react';
import {
  computeBusinessFinancials,
  computeBusinessProgress,
} from '../data/businessSampleData';
import { formatINR } from '../data/sampleData';
import type {
  AdditionalIncomeRow,
  BusinessExistingLoanRow,
  BusinessExpenseRow,
  BusinessIncomeRow,
  BusinessPDFormData,
  BusinessReferenceRow,
  CoAppClubbedIncomeRow,
  DocumentVerifiedRow,
  HouseholdExpenseRow,
  PersonalAssetRow,
  RegistrationRow,
  TpcCheckRow,
} from '../types/businessPdForm';
import { DynamicTable, type TableColumn } from './DynamicTable';
import {
  Field,
  SectionCard,
  SelectInput,
  SubSection,
  TextAreaInput,
  TextInput,
} from './FormPrimitives';

export type BusinessTableKey =
  | 'registrations'
  | 'documentsVerified'
  | 'businessIncomes'
  | 'businessExpenses'
  | 'additionalIncomes'
  | 'coAppClubbedIncomes'
  | 'householdExpenses'
  | 'existingLoans'
  | 'personalAssets'
  | 'businessReferences'
  | 'tpcChecks';

export type BusinessScalarKey = Exclude<keyof BusinessPDFormData, BusinessTableKey>;

interface BusinessPDFormProps {
  data: BusinessPDFormData;
  progress: ReturnType<typeof computeBusinessProgress>;
  financials: ReturnType<typeof computeBusinessFinancials>;
  onUpdateField: (key: BusinessScalarKey, value: string) => void;
  onAddRow: (tableKey: BusinessTableKey) => void;
  onRemoveRow: (tableKey: BusinessTableKey, rowId: string) => void;
  onUpdateRow: <K extends BusinessTableKey>(
    tableKey: K,
    rowId: string,
    field: keyof BusinessPDFormData[K][number],
    value: string,
  ) => void;
}

const REGISTRATION_COLUMNS: TableColumn<RegistrationRow>[] = [
  { key: 'natureOfLicense', label: 'Nature Of License', placeholder: 'GST / Udyam / Shop Act' },
  { key: 'licenseNo', label: 'License No', placeholder: 'Registration no.', mono: true },
  { key: 'issuedOn', label: 'Issued On', placeholder: 'YYYY-MM-DD', mono: true, widthClass: 'w-32' },
  { key: 'validTill', label: 'Valid Till', placeholder: 'Active / Date', mono: true, widthClass: 'w-32' },
  { key: 'issuedBy', label: 'Issued By', placeholder: 'Issuing authority' },
];

const DOC_VERIFIED_COLUMNS: TableColumn<DocumentVerifiedRow>[] = [
  { key: 'documentName', label: 'Document Name', placeholder: 'e.g., kaccha bills / banking', widthClass: 'w-56' },
  { key: 'documentType', label: 'Document Type', placeholder: 'Original / Copy / Portal verified details' },
];

const BUSINESS_INCOME_COLUMNS: TableColumn<BusinessIncomeRow>[] = [
  { key: 'activityName', label: 'Activities/Product /Job works Name', placeholder: 'Product / activity name' },
  { key: 'dailyAmount', label: 'Daily (Rs 0.00)', placeholder: '0.00', mono: true, alignRight: true, widthClass: 'w-36' },
  { key: 'monthlyAmount', label: 'Monthly (Rs 0.00)', placeholder: '0.00', mono: true, alignRight: true, widthClass: 'w-40' },
];

const BUSINESS_EXPENSE_COLUMNS: TableColumn<BusinessExpenseRow>[] = [
  { key: 'expenseName', label: 'Expenses', placeholder: 'Raw material / rent / salaries / utilities' },
  { key: 'dailyAmount', label: 'Daily (Rs 0.00)', placeholder: '0.00', mono: true, alignRight: true, widthClass: 'w-36' },
  { key: 'monthlyAmount', label: 'Monthly (Rs 0.00)', placeholder: '0.00', mono: true, alignRight: true, widthClass: 'w-40' },
];

const ADDITIONAL_INCOME_COLUMNS: TableColumn<AdditionalIncomeRow>[] = [
  { key: 'incomeType', label: 'Type Of Income', placeholder: 'Rental / Agriculture / Interest' },
  { key: 'verifiedThrough', label: 'Verified Through', placeholder: 'Agreement / Bank statement' },
  { key: 'monthlyAmount', label: 'Monthly (Rs)', placeholder: '0', mono: true, alignRight: true, widthClass: 'w-40' },
];

const COAPP_INCOME_COLUMNS: TableColumn<CoAppClubbedIncomeRow>[] = [
  { key: 'name', label: 'Name', placeholder: 'Co-applicant name' },
  { key: 'relation', label: 'Relation', placeholder: 'Spouse / Brother', widthClass: 'w-32' },
  { key: 'source', label: 'Source', placeholder: 'Salary / Business' },
  { key: 'verifiedThrough', label: 'Verified Through', placeholder: 'ITR / Payslip / Bank' },
  { key: 'monthlyAmount', label: 'Monthly (Rs.)', placeholder: '0', mono: true, alignRight: true, widthClass: 'w-36' },
];

const HOUSEHOLD_EXPENSE_COLUMNS: TableColumn<HouseholdExpenseRow>[] = [
  { key: 'expenseName', label: 'Expenses', placeholder: 'Groceries / School fees / Utilities' },
  { key: 'monthlyAmount', label: 'Monthly Amount (Rs.)', placeholder: '0', mono: true, alignRight: true, widthClass: 'w-44' },
];

const BUSINESS_LOAN_COLUMNS: TableColumn<BusinessExistingLoanRow>[] = [
  { key: 'sourceName', label: 'Name Of the Source', placeholder: 'Society / Private / Lender', widthClass: 'w-36' },
  { key: 'amountTaken', label: 'Amount Taken', placeholder: 'Amount', mono: true, alignRight: true, widthClass: 'w-28' },
  { key: 'frequency', label: 'Frequency Of Payment', placeholder: 'Monthly', widthClass: 'w-28' },
  { key: 'emiAmount', label: 'EMI Amount', placeholder: 'EMI', mono: true, alignRight: true, widthClass: 'w-28' },
  { key: 'tenure', label: 'Tenure', placeholder: 'Months', widthClass: 'w-24' },
  { key: 'loanBalance', label: 'Loan Balance', placeholder: 'Balance', mono: true, alignRight: true, widthClass: 'w-28' },
  { key: 'modeOfPayment', label: 'Mode of payment', placeholder: 'Cash / ECS', widthClass: 'w-28' },
  { key: 'comment', label: 'Comment', placeholder: 'Remarks' },
];

const PERSONAL_ASSET_COLUMNS: TableColumn<PersonalAssetRow>[] = [
  { key: 'assetName', label: 'Asset Name', placeholder: 'Flat / Plot / Shop / FD / Gold' },
  { key: 'expectedValue', label: 'Expected Current Value (Rs.)', placeholder: '0', mono: true, alignRight: true, widthClass: 'w-48' },
];

const BUSINESS_REF_COLUMNS: TableColumn<BusinessReferenceRow>[] = [
  { key: 'name', label: 'Name', placeholder: 'Contact / firm name' },
  { key: 'relation', label: 'Relation (Supplier/Customer)', placeholder: 'Supplier / Customer', widthClass: 'w-44' },
  { key: 'contactNo', label: 'Contact No', type: 'tel', placeholder: '10-digit mobile', mono: true, widthClass: 'w-36' },
  { key: 'overallFeedback', label: 'Overall Feedback from reference', placeholder: 'Feedback & vintage confirmed' },
];

const TPC_COLUMNS: TableColumn<TpcCheckRow>[] = [
  { key: 'nameAddressContact', label: 'Name and Address/Contact No.', placeholder: 'Neighbour / association name & mobile' },
  {
    key: 'confirmingStatus',
    label: 'Confirming Status (Positive/Negative)',
    type: 'select',
    options: ['Positive', 'Negative'],
    widthClass: 'w-44',
  },
  { key: 'overallRemarks', label: 'Overall Remarks', placeholder: 'Ownership & continuity feedback' },
];

export const BusinessPDForm: React.FC<BusinessPDFormProps> = ({
  data,
  progress,
  financials,
  onUpdateField,
  onAddRow,
  onRemoveRow,
  onUpdateRow,
}) => {
  return (
    <div className="space-y-6">
      {/* 00. Application Overview */}
      <SectionCard
        id="bsec-overview"
        index="00"
        title="Application Overview"
        subtitle="Application number, applicant, branch, contact, and visited business address"
        filledCount={progress.bySection['bsec-overview'].filled}
        totalCount={progress.bySection['bsec-overview'].total}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="b_appNo" label="Application No.">
            <TextInput
              id="b_appNo"
              value={data.appNo}
              onChange={(v) => onUpdateField('appNo', v)}
              placeholder="e.g., BL-2026-009341"
              mono
            />
          </Field>
          <Field id="b_applicantName" label="Applicant Name">
            <TextInput
              id="b_applicantName"
              value={data.applicantName}
              onChange={(v) => onUpdateField('applicantName', v)}
              placeholder="Applicant / proprietor full name"
            />
          </Field>
          <Field id="b_branch" label="Branch">
            <TextInput
              id="b_branch"
              value={data.branch}
              onChange={(v) => onUpdateField('branch', v)}
              placeholder="Branch name"
            />
          </Field>
          <Field id="b_contactNumber" label="Contact Number">
            <TextInput
              id="b_contactNumber"
              type="tel"
              value={data.contactNumber}
              onChange={(v) => onUpdateField('contactNumber', v)}
              placeholder="10-digit mobile number"
              mono
            />
          </Field>
          <Field
            id="b_businessAddressVisited"
            label="Business Address Visited"
            spanClass="sm:col-span-2"
          >
            <TextAreaInput
              id="b_businessAddressVisited"
              value={data.businessAddressVisited}
              onChange={(v) => onUpdateField('businessAddressVisited', v)}
              placeholder="Full address of business premises visited"
              rows={2}
            />
          </Field>
        </div>
      </SectionCard>

      {/* 01. Contacted Person Details */}
      <SectionCard
        id="bsec-contacted"
        index="01"
        title="Contacted Person Details"
        subtitle="Details of the person met at above address"
        filledCount={progress.bySection['bsec-contacted'].filled}
        totalCount={progress.bySection['bsec-contacted'].total}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field id="b_personMetAge" label="Age (in Years)">
            <TextInput
              id="b_personMetAge"
              type="number"
              min="18"
              value={data.personMetAge}
              onChange={(v) => onUpdateField('personMetAge', v)}
              placeholder="e.g., 42"
              mono
            />
          </Field>
          <Field id="b_personMetQualification" label="Qualification">
            <TextInput
              id="b_personMetQualification"
              value={data.personMetQualification}
              onChange={(v) => onUpdateField('personMetQualification', v)}
              placeholder="e.g., B.Com / Graduate"
            />
          </Field>
          <Field id="b_personMetGender" label="Gender">
            <SelectInput
              id="b_personMetGender"
              value={data.personMetGender}
              onChange={(v) => onUpdateField('personMetGender', v)}
              placeholder="Select gender"
              options={['Male', 'Female', 'Other']}
            />
          </Field>
          <Field id="b_originalPanSeen" label="Original PAN Seen (Y/N)">
            <SelectInput
              id="b_originalPanSeen"
              value={data.originalPanSeen}
              onChange={(v) => onUpdateField('originalPanSeen', v)}
              placeholder="Select"
              options={['Yes', 'No']}
            />
          </Field>
          <Field id="b_originalAadharSeen" label="Original UIDAI/Aadhar Seen (Y/N)">
            <SelectInput
              id="b_originalAadharSeen"
              value={data.originalAadharSeen}
              onChange={(v) => onUpdateField('originalAadharSeen', v)}
              placeholder="Select"
              options={['Yes', 'No']}
            />
          </Field>
          <Field id="b_totalBusinessVintage" label="Total Business Vintage (in Years)">
            <TextInput
              id="b_totalBusinessVintage"
              type="number"
              min="0"
              step="0.5"
              value={data.totalBusinessVintage}
              onChange={(v) => onUpdateField('totalBusinessVintage', v)}
              placeholder="e.g., 11"
              mono
            />
          </Field>
          <Field
            id="b_sameAddressLast3Years"
            label="Is business running from same address for last 3 years+"
          >
            <SelectInput
              id="b_sameAddressLast3Years"
              value={data.sameAddressLast3Years}
              onChange={(v) => onUpdateField('sameAddressLast3Years', v)}
              placeholder="Select"
              options={['Yes', 'No']}
            />
          </Field>
          <Field
            id="b_yearsAtCurrentBusinessAddress"
            label="If not, then for how many years business is running at this address"
          >
            <TextInput
              id="b_yearsAtCurrentBusinessAddress"
              value={data.yearsAtCurrentBusinessAddress}
              onChange={(v) => onUpdateField('yearsAtCurrentBusinessAddress', v)}
              placeholder="e.g., 2 Years / N/A"
            />
          </Field>
          <Field
            id="b_businessOwnershipType"
            label="Business Ownership Type (Prop/Partnership/LLP)"
          >
            <SelectInput
              id="b_businessOwnershipType"
              value={data.businessOwnershipType}
              onChange={(v) => onUpdateField('businessOwnershipType', v)}
              placeholder="Select type"
              options={['Proprietorship', 'Partnership', 'LLP', 'Private Limited']}
            />
          </Field>
          <Field
            id="b_previousBusinessAddress"
            label="Previous Business Place Address"
            spanClass="sm:col-span-2 lg:col-span-3"
          >
            <TextInput
              id="b_previousBusinessAddress"
              value={data.previousBusinessAddress}
              onChange={(v) => onUpdateField('previousBusinessAddress', v)}
              placeholder="Previous address if shifted within 3 years"
            />
          </Field>
          <Field
            id="b_otherPartnersDetails"
            label="If not prop. Then name and contact details of other partners"
            spanClass="sm:col-span-2 lg:col-span-3"
          >
            <TextInput
              id="b_otherPartnersDetails"
              value={data.otherPartnersDetails}
              onChange={(v) => onUpdateField('otherPartnersDetails', v)}
              placeholder="Partner names & contact numbers (if applicable)"
            />
          </Field>
          <Field
            id="b_onlyBusinessPlace"
            label="Is it the only business place or there are other business also"
            spanClass="sm:col-span-1 lg:col-span-1"
          >
            <TextInput
              id="b_onlyBusinessPlace"
              value={data.onlyBusinessPlace}
              onChange={(v) => onUpdateField('onlyBusinessPlace', v)}
              placeholder="Yes / No (specify)"
            />
          </Field>
          <Field
            id="b_otherBusinessPlaceAddress"
            label="If other business places then address of other business place/godown"
            spanClass="sm:col-span-1 lg:col-span-2"
          >
            <TextInput
              id="b_otherBusinessPlaceAddress"
              value={data.otherBusinessPlaceAddress}
              onChange={(v) => onUpdateField('otherBusinessPlaceAddress', v)}
              placeholder="Address of branch office / factory / godown"
            />
          </Field>
        </div>
      </SectionCard>

      {/* 02. Business Details, Activity, Registration & Employees */}
      <SectionCard
        id="bsec-business"
        index="02"
        title="Business Details & Activity"
        subtitle="Premises, business model, daily activity metrics, licenses, and employees"
        filledCount={progress.bySection['bsec-business'].filled}
        totalCount={progress.bySection['bsec-business'].total}
      >
        <div className="space-y-6">
          <SubSection title="Business Details" bordered={false}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id="b_businessEntityName" label="Business Entity Name">
                <TextInput
                  id="b_businessEntityName"
                  value={data.businessEntityName}
                  onChange={(v) => onUpdateField('businessEntityName', v)}
                  placeholder="Registered / trading name"
                />
              </Field>
              <Field id="b_hasSignBoard" label="Does Business place have Name/Sign Board">
                <SelectInput
                  id="b_hasSignBoard"
                  value={data.hasSignBoard}
                  onChange={(v) => onUpdateField('hasSignBoard', v)}
                  placeholder="Select"
                  options={['Yes', 'No']}
                />
              </Field>
              <Field
                id="b_signBoardHasCustomerDetails"
                label="Does Name/Sign Board have customer name and mobile number"
              >
                <TextInput
                  id="b_signBoardHasCustomerDetails"
                  value={data.signBoardHasCustomerDetails}
                  onChange={(v) => onUpdateField('signBoardHasCustomerDetails', v)}
                  placeholder="Yes / No (specify details displayed)"
                />
              </Field>
              <Field
                id="b_signBoardHasOtherDetails"
                label="Is there any other name and/or mobile number on name/sign board"
              >
                <TextInput
                  id="b_signBoardHasOtherDetails"
                  value={data.signBoardHasOtherDetails}
                  onChange={(v) => onUpdateField('signBoardHasOtherDetails', v)}
                  placeholder="Yes / No (specify if any)"
                />
              </Field>
              <Field id="b_natureOfBusiness" label="Nature Of Business">
                <TextInput
                  id="b_natureOfBusiness"
                  value={data.natureOfBusiness}
                  onChange={(v) => onUpdateField('natureOfBusiness', v)}
                  placeholder="Trading / Manufacturing / Services"
                />
              </Field>
              <Field id="b_localityOfPremises" label="Locality Of Business Premises">
                <TextInput
                  id="b_localityOfPremises"
                  value={data.localityOfPremises}
                  onChange={(v) => onUpdateField('localityOfPremises', v)}
                  placeholder="Commercial market / Industrial / Residential"
                />
              </Field>
              <Field id="b_ownershipOfPremises" label="Ownership of Business Premises">
                <TextInput
                  id="b_ownershipOfPremises"
                  value={data.ownershipOfPremises}
                  onChange={(v) => onUpdateField('ownershipOfPremises', v)}
                  placeholder="Owned / Rented / Parental / Leased"
                />
              </Field>
              <Field id="b_noOfEmployees" label="No. of Employees">
                <TextInput
                  id="b_noOfEmployees"
                  type="number"
                  min="0"
                  value={data.noOfEmployees}
                  onChange={(v) => onUpdateField('noOfEmployees', v)}
                  placeholder="e.g., 9"
                  mono
                />
              </Field>
              <Field
                id="b_businessModelDetail"
                label="Describe the Business Model in detail"
                spanClass="sm:col-span-2"
              >
                <TextAreaInput
                  id="b_businessModelDetail"
                  value={data.businessModelDetail}
                  onChange={(v) => onUpdateField('businessModelDetail', v)}
                  placeholder="Procurement, manufacturing/job-work, sales channels, margins, and client profile"
                  rows={4}
                />
              </Field>
              <Field id="b_highLowSeasonMonths" label="High and Low Season Months">
                <TextInput
                  id="b_highLowSeasonMonths"
                  value={data.highLowSeasonMonths}
                  onChange={(v) => onUpdateField('highLowSeasonMonths', v)}
                  placeholder="e.g., High: Oct–Feb | Low: Jul–Aug"
                />
              </Field>
              <Field
                id="b_machineryEquipmentUsed"
                label="Machinery/Equipment used to run business"
              >
                <TextInput
                  id="b_machineryEquipmentUsed"
                  value={data.machineryEquipmentUsed}
                  onChange={(v) => onUpdateField('machineryEquipmentUsed', v)}
                  placeholder="List key machinery / equipment observed"
                />
              </Field>
            </div>
          </SubSection>

          <SubSection title="Business Activity Details">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                id="b_customersObservedDuringVisit"
                label="No. of Customers observed during visit"
              >
                <TextInput
                  id="b_customersObservedDuringVisit"
                  value={data.customersObservedDuringVisit}
                  onChange={(v) => onUpdateField('customersObservedDuringVisit', v)}
                  placeholder="e.g., 6 customers during visit"
                />
              </Field>
              <Field
                id="b_billsVerifiedCount"
                label="How many Purchase/Sale Bills verified"
              >
                <TextInput
                  id="b_billsVerifiedCount"
                  value={data.billsVerifiedCount}
                  onChange={(v) => onUpdateField('billsVerifiedCount', v)}
                  placeholder="e.g., 18 Sales & 12 Purchase bills"
                />
              </Field>
              <Field
                id="b_dailyFootfallNormalWeekend"
                label="How much is daily footfall of customers on Normal Day and Weekend"
              >
                <TextInput
                  id="b_dailyFootfallNormalWeekend"
                  value={data.dailyFootfallNormalWeekend}
                  onChange={(v) => onUpdateField('dailyFootfallNormalWeekend', v)}
                  placeholder="Normal day vs. Weekend count"
                />
              </Field>
              <Field id="b_businessActivityLevel" label="Business Activity Level">
                <SelectInput
                  id="b_businessActivityLevel"
                  value={data.businessActivityLevel}
                  onChange={(v) => onUpdateField('businessActivityLevel', v)}
                  placeholder="Select level"
                  options={['High / Active', 'Moderate / Average', 'Low / Slow']}
                />
              </Field>
              <Field
                id="b_avgBillingsPerDay"
                label="What are the average number of billings done per day? (No. of Bills)"
              >
                <TextInput
                  id="b_avgBillingsPerDay"
                  value={data.avgBillingsPerDay}
                  onChange={(v) => onUpdateField('avgBillingsPerDay', v)}
                  placeholder="e.g., 14"
                  mono
                />
              </Field>
              <Field
                id="b_avgValuePerBill"
                label="What is the average value per bill? (In Rs.)"
              >
                <TextInput
                  id="b_avgValuePerBill"
                  value={data.avgValuePerBill}
                  onChange={(v) => onUpdateField('avgValuePerBill', v)}
                  placeholder="e.g., 12,500"
                  mono
                />
              </Field>
              <Field
                id="b_avgSaleNormalWeekend"
                label="What is average sale per day on normal working day and Weekend"
              >
                <TextInput
                  id="b_avgSaleNormalWeekend"
                  value={data.avgSaleNormalWeekend}
                  onChange={(v) => onUpdateField('avgSaleNormalWeekend', v)}
                  placeholder="Normal day vs. Weekend sale"
                />
              </Field>
              <Field
                id="b_repeatCustomersRevenueProp"
                label="What is the proportion of revenue from repeat customers?"
              >
                <TextInput
                  id="b_repeatCustomersRevenueProp"
                  value={data.repeatCustomersRevenueProp}
                  onChange={(v) => onUpdateField('repeatCustomersRevenueProp', v)}
                  placeholder="e.g., 75%"
                  mono
                />
              </Field>
              <Field
                id="b_highSeasonIncreasePct"
                label="How much % of business increases in high season"
              >
                <TextInput
                  id="b_highSeasonIncreasePct"
                  value={data.highSeasonIncreasePct}
                  onChange={(v) => onUpdateField('highSeasonIncreasePct', v)}
                  placeholder="e.g., 35%"
                  mono
                />
              </Field>
              <Field
                id="b_lowSeasonDecreasePct"
                label="How much % of business decreases in lower season"
              >
                <TextInput
                  id="b_lowSeasonDecreasePct"
                  value={data.lowSeasonDecreasePct}
                  onChange={(v) => onUpdateField('lowSeasonDecreasePct', v)}
                  placeholder="e.g., 20%"
                  mono
                />
              </Field>
              <Field
                id="b_gstTurnoverPct"
                label="How much is the GST turnover as a percentage of Business turnover in last one year? (Value in %)"
              >
                <TextInput
                  id="b_gstTurnoverPct"
                  value={data.gstTurnoverPct}
                  onChange={(v) => onUpdateField('gstTurnoverPct', v)}
                  placeholder="e.g., 82%"
                  mono
                />
              </Field>
              <Field
                id="b_creditSalesPropPct"
                label="What is the proportion of sales on credit? (Value in %)"
              >
                <TextInput
                  id="b_creditSalesPropPct"
                  value={data.creditSalesPropPct}
                  onChange={(v) => onUpdateField('creditSalesPropPct', v)}
                  placeholder="e.g., 60%"
                  mono
                />
              </Field>
              <Field
                id="b_customerCreditPeriodMonths"
                label="What is the credit period offered to the customers for payment in case of credit sales? (Value in Months)"
              >
                <TextInput
                  id="b_customerCreditPeriodMonths"
                  value={data.customerCreditPeriodMonths}
                  onChange={(v) => onUpdateField('customerCreditPeriodMonths', v)}
                  placeholder="e.g., 1.5 Months"
                  mono
                />
              </Field>
              <Field
                id="b_creditPurchasesPropPct"
                label="What is the proportion of purchases on credit? (Value in %)"
              >
                <TextInput
                  id="b_creditPurchasesPropPct"
                  value={data.creditPurchasesPropPct}
                  onChange={(v) => onUpdateField('creditPurchasesPropPct', v)}
                  placeholder="e.g., 55%"
                  mono
                />
              </Field>
              <Field
                id="b_supplierCreditPeriodMonths"
                label="What is the credit period offered by the suppliers for payment? (Value in Months)"
              >
                <TextInput
                  id="b_supplierCreditPeriodMonths"
                  value={data.supplierCreditPeriodMonths}
                  onChange={(v) => onUpdateField('supplierCreditPeriodMonths', v)}
                  placeholder="e.g., 1.5 Months"
                  mono
                />
              </Field>
              <Field
                id="b_operationalBankAccountsCount"
                label="How many bank account is operational for customer for personal saving account and current/OD limit account"
              >
                <TextInput
                  id="b_operationalBankAccountsCount"
                  value={data.operationalBankAccountsCount}
                  onChange={(v) => onUpdateField('operationalBankAccountsCount', v)}
                  placeholder="e.g., 3 (1 Current, 1 OD, 1 Savings)"
                />
              </Field>
            </div>
          </SubSection>

          <div className="border-t border-slate-100 pt-5">
            <DynamicTable
              title="Registration Details"
              addLabel="Add License"
              emptyMessage="No business registrations added."
              indexHeader="Sr."
              columns={REGISTRATION_COLUMNS}
              rows={data.registrations}
              minTableWidthClass="min-w-[680px]"
              onAddRow={() => onAddRow('registrations')}
              onRemoveRow={(id) => onRemoveRow('registrations', id)}
              onUpdateRow={(id, key, val) => onUpdateRow('registrations', id, key, val)}
            />
          </div>

          <SubSection title="Employee Details">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                id="b_hasSalaryWagesEmployees"
                label="Does Borrower have Helper/labor/employee on Salary/Wages details to be updated"
                spanClass="sm:col-span-2"
              >
                <TextInput
                  id="b_hasSalaryWagesEmployees"
                  value={data.hasSalaryWagesEmployees}
                  onChange={(v) => onUpdateField('hasSalaryWagesEmployees', v)}
                  placeholder="Yes / No (salary register details)"
                />
              </Field>
              <Field
                id="b_permanentEmployeesCount"
                label="No Of Permanent Employee's"
              >
                <TextInput
                  id="b_permanentEmployeesCount"
                  value={data.permanentEmployeesCount}
                  onChange={(v) => onUpdateField('permanentEmployeesCount', v)}
                  placeholder="e.g., 7"
                  mono
                />
              </Field>
              <Field
                id="b_contractualEmployeesCount"
                label="No Of Contractual Employee's (if any)"
              >
                <TextInput
                  id="b_contractualEmployeesCount"
                  value={data.contractualEmployeesCount}
                  onChange={(v) => onUpdateField('contractualEmployeesCount', v)}
                  placeholder="e.g., 2"
                  mono
                />
              </Field>
              <Field
                id="b_familyMembersSupportingCount"
                label="No Of Family members supporting in business (if any)"
                spanClass="sm:col-span-2"
              >
                <TextInput
                  id="b_familyMembersSupportingCount"
                  value={data.familyMembersSupportingCount}
                  onChange={(v) => onUpdateField('familyMembersSupportingCount', v)}
                  placeholder="e.g., 1 (Brother assists in dispatch)"
                />
              </Field>
            </div>
          </SubSection>
        </div>
      </SectionCard>

      {/* 03. Other Details & Documents Verified */}
      <SectionCard
        id="bsec-other"
        index="03"
        title="Other Details & Documents Verified"
        subtitle="Operational observations, lifestyle checks, utility bills, and verified documents"
        filledCount={progress.bySection['bsec-other'].filled}
        totalCount={progress.bySection['bsec-other'].total}
      >
        <div className="space-y-6">
          <SubSection title="Other Details" bordered={false}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id="b_isPhysicallyFit" label="Is Borrower physically fit">
                <SelectInput
                  id="b_isPhysicallyFit"
                  value={data.isPhysicallyFit}
                  onChange={(v) => onUpdateField('isPhysicallyFit', v)}
                  placeholder="Select"
                  options={['Yes', 'No']}
                />
              </Field>
              <Field id="b_notPhysicallyFitDetails" label="If No, please specify">
                <TextInput
                  id="b_notPhysicallyFitDetails"
                  value={data.notPhysicallyFitDetails}
                  onChange={(v) => onUpdateField('notPhysicallyFitDetails', v)}
                  placeholder="Details if No"
                />
              </Field>
              <Field
                id="b_moneyInvestedInAsset"
                label="How Much Money Did Borrower invested in Asset?"
              >
                <TextInput
                  id="b_moneyInvestedInAsset"
                  value={data.moneyInvestedInAsset}
                  onChange={(v) => onUpdateField('moneyInvestedInAsset', v)}
                  placeholder="Amount & asset details"
                />
              </Field>
              <Field
                id="b_nonCashPaymentsShare"
                label="What is the share of non-cash payments (credit card/debit card/ wallets/UPI) in revenues?"
              >
                <TextInput
                  id="b_nonCashPaymentsShare"
                  value={data.nonCashPaymentsShare}
                  onChange={(v) => onUpdateField('nonCashPaymentsShare', v)}
                  placeholder="e.g., 78% (NEFT/RTGS/UPI)"
                />
              </Field>
              <Field
                id="b_avgDistributorRelationshipYears"
                label="What is the average length of relationship with these distributors/ suppliers? (Value in years)"
              >
                <TextInput
                  id="b_avgDistributorRelationshipYears"
                  value={data.avgDistributorRelationshipYears}
                  onChange={(v) => onUpdateField('avgDistributorRelationshipYears', v)}
                  placeholder="e.g., 7 Years"
                  mono
                />
              </Field>
              <Field
                id="b_topSuppliers70PctCount"
                label="What is the number of top-suppliers which contributes to 70% of overall purchase?"
              >
                <TextInput
                  id="b_topSuppliers70PctCount"
                  value={data.topSuppliers70PctCount}
                  onChange={(v) => onUpdateField('topSuppliers70PctCount', v)}
                  placeholder="e.g., 5 Suppliers"
                />
              </Field>
              <Field
                id="b_avgEmployeeExperienceYears"
                label="What is the average years of experience of your employees in current job role? (Value in Years)"
              >
                <TextInput
                  id="b_avgEmployeeExperienceYears"
                  value={data.avgEmployeeExperienceYears}
                  onChange={(v) => onUpdateField('avgEmployeeExperienceYears', v)}
                  placeholder="e.g., 4.5 Years"
                  mono
                />
              </Field>
              <Field
                id="b_residingSameLocationYears"
                label="For how many years are you residing in the same location?"
              >
                <TextInput
                  id="b_residingSameLocationYears"
                  value={data.residingSameLocationYears}
                  onChange={(v) => onUpdateField('residingSameLocationYears', v)}
                  placeholder="e.g., 16 Years"
                />
              </Field>
              <Field
                id="b_nativePlaceSameAsOps"
                label="Is your native place the same as the location of your operations?"
              >
                <TextInput
                  id="b_nativePlaceSameAsOps"
                  value={data.nativePlaceSameAsOps}
                  onChange={(v) => onUpdateField('nativePlaceSameAsOps', v)}
                  placeholder="Yes / No (specify native place)"
                />
              </Field>
              <Field
                id="b_stayingAtOpsLocationYears"
                label="If no, from how many years are you staying at location of your business operations?"
              >
                <TextInput
                  id="b_stayingAtOpsLocationYears"
                  value={data.stayingAtOpsLocationYears}
                  onChange={(v) => onUpdateField('stayingAtOpsLocationYears', v)}
                  placeholder="e.g., 16 Years"
                />
              </Field>
              <Field
                id="b_personalGuaranteeGiven"
                label="Has the customer given any personal guarantee for someone?"
              >
                <TextInput
                  id="b_personalGuaranteeGiven"
                  value={data.personalGuaranteeGiven}
                  onChange={(v) => onUpdateField('personalGuaranteeGiven', v)}
                  placeholder="Yes / No"
                />
              </Field>
              <Field
                id="b_dependentsAbove50"
                label="Are there any dependent family members above 50 yrs of age?"
              >
                <TextInput
                  id="b_dependentsAbove50"
                  value={data.dependentsAbove50}
                  onChange={(v) => onUpdateField('dependentsAbove50', v)}
                  placeholder="Yes / No (specify)"
                />
              </Field>
              <Field
                id="b_criticalMedicalHistory"
                label="Are there any critical medical history of customer or any family members?"
              >
                <TextInput
                  id="b_criticalMedicalHistory"
                  value={data.criticalMedicalHistory}
                  onChange={(v) => onUpdateField('criticalMedicalHistory', v)}
                  placeholder="Yes / No (specify)"
                />
              </Field>
              <Field id="b_ownsTwoWheeler" label="Do you own any 2-wheeler vehicle?">
                <TextInput
                  id="b_ownsTwoWheeler"
                  value={data.ownsTwoWheeler}
                  onChange={(v) => onUpdateField('ownsTwoWheeler', v)}
                  placeholder="Yes / No (model & year)"
                />
              </Field>
              <Field id="b_ownsFourWheeler" label="Do you own any 4-wheeler vehicle?">
                <TextInput
                  id="b_ownsFourWheeler"
                  value={data.ownsFourWheeler}
                  onChange={(v) => onUpdateField('ownsFourWheeler', v)}
                  placeholder="Yes / No (model & year)"
                />
              </Field>
              <Field
                id="b_mobileTypeUsed"
                label="What is the mobile type that you are using?"
              >
                <TextInput
                  id="b_mobileTypeUsed"
                  value={data.mobileTypeUsed}
                  onChange={(v) => onUpdateField('mobileTypeUsed', v)}
                  placeholder="e.g., Android / iPhone"
                />
              </Field>
              <Field
                id="b_usingPhoneSince"
                label="Since when are you using this phone?"
              >
                <TextInput
                  id="b_usingPhoneSince"
                  value={data.usingPhoneSince}
                  onChange={(v) => onUpdateField('usingPhoneSince', v)}
                  placeholder="e.g., 1.5 Years"
                />
              </Field>
              <Field
                id="b_socialMediaPlatforms"
                label="Please let us know if you are using any of the following social media platforms:"
              >
                <TextInput
                  id="b_socialMediaPlatforms"
                  value={data.socialMediaPlatforms}
                  onChange={(v) => onUpdateField('socialMediaPlatforms', v)}
                  placeholder="WhatsApp Business, Instagram, Facebook, LinkedIn"
                />
              </Field>
              <Field id="b_otherInterests" label="Other interests" spanClass="sm:col-span-2">
                <TextInput
                  id="b_otherInterests"
                  value={data.otherInterests}
                  onChange={(v) => onUpdateField('otherInterests', v)}
                  placeholder="Hobbies or other interests"
                />
              </Field>
              <Field
                id="b_businessAssetsSeenDuringPd"
                label="What Are Assets Invested in Business and seen during PD?"
                spanClass="sm:col-span-2"
              >
                <TextAreaInput
                  id="b_businessAssetsSeenDuringPd"
                  value={data.businessAssetsSeenDuringPd}
                  onChange={(v) => onUpdateField('businessAssetsSeenDuringPd', v)}
                  placeholder="Stock value observed, racks, counters, machinery, computers"
                  rows={2}
                />
              </Field>
              <Field
                id="b_utilityBillsVerification"
                label="Verify applicable utility bills like electricity/ gas etc. to see consumption of utility to see how much consumption happens and whether it is aligned with business activities"
                spanClass="sm:col-span-2"
              >
                <TextAreaInput
                  id="b_utilityBillsVerification"
                  value={data.utilityBillsVerification}
                  onChange={(v) => onUpdateField('utilityBillsVerification', v)}
                  placeholder="Monthly electricity/gas bill amount & alignment with operations"
                  rows={2}
                />
              </Field>
              <Field
                id="b_adverseFamilyHistory"
                label="Do they have family history for Alcohol, Frivolous Spending, Highly Leveraged, Borrowed Too Many Loans From Unorganized Resources etc.?"
                spanClass="sm:col-span-2"
              >
                <TextAreaInput
                  id="b_adverseFamilyHistory"
                  value={data.adverseFamilyHistory}
                  onChange={(v) => onUpdateField('adverseFamilyHistory', v)}
                  placeholder="Observations regarding personal habits or unorganized borrowings"
                  rows={2}
                />
              </Field>
              <Field
                id="b_successorAbove50Details"
                label="In case borrower is above age of 50 years, any alternate/ successor of family who is supporting in business or can handle business in absence of borrower."
                spanClass="sm:col-span-2"
              >
                <TextAreaInput
                  id="b_successorAbove50Details"
                  value={data.successorAbove50Details}
                  onChange={(v) => onUpdateField('successorAbove50Details', v)}
                  placeholder="Name, relation & involvement of successor (or N/A)"
                  rows={2}
                />
              </Field>
            </div>
          </SubSection>

          <div className="border-t border-slate-100 pt-5">
            <DynamicTable
              title="Documents Verified at Business premises"
              addLabel="Add Document"
              emptyMessage="No verified documents listed."
              indexHeader="Sr."
              columns={DOC_VERIFIED_COLUMNS}
              rows={data.documentsVerified}
              minTableWidthClass="min-w-[480px]"
              onAddRow={() => onAddRow('documentsVerified')}
              onRemoveRow={(id) => onRemoveRow('documentsVerified', id)}
              onUpdateRow={(id, key, val) => onUpdateRow('documentsVerified', id, key, val)}
            />
          </div>
        </div>
      </SectionCard>

      {/* 04. Financial Details */}
      <SectionCard
        id="bsec-financial"
        index="04"
        title="Financial Details"
        subtitle="Business income/expenses, clubbed income, household expenses, and unreflected loans"
        filledCount={progress.bySection['bsec-financial'].filled}
        totalCount={progress.bySection['bsec-financial'].total}
      >
        <div className="space-y-6">
          <DynamicTable
            title="Business Income"
            addLabel="Add Income Row"
            emptyMessage="No business income rows added."
            indexHeader="Sr."
            columns={BUSINESS_INCOME_COLUMNS}
            rows={data.businessIncomes}
            minTableWidthClass="min-w-[540px]"
            onAddRow={() => onAddRow('businessIncomes')}
            onRemoveRow={(id) => onRemoveRow('businessIncomes', id)}
            onUpdateRow={(id, key, val) => onUpdateRow('businessIncomes', id, key, val)}
            footer={
              financials.monthlyBusinessIncome > 0 ? (
                <tr>
                  <td colSpan={3} className="px-3 py-2.5 text-slate-600">
                    Total Monthly Business Income
                  </td>
                  <td className="px-2.5 py-2.5 text-right font-mono text-slate-900 tabular-nums">
                    {formatINR(financials.monthlyBusinessIncome)}
                  </td>
                  <td />
                </tr>
              ) : undefined
            }
          />

          <div className="border-t border-slate-100 pt-5">
            <DynamicTable
              title="Business Expenses"
              addLabel="Add Expense Row"
              emptyMessage="No business expense rows added."
              indexHeader="Sr."
              columns={BUSINESS_EXPENSE_COLUMNS}
              rows={data.businessExpenses}
              minTableWidthClass="min-w-[540px]"
              onAddRow={() => onAddRow('businessExpenses')}
              onRemoveRow={(id) => onRemoveRow('businessExpenses', id)}
              onUpdateRow={(id, key, val) => onUpdateRow('businessExpenses', id, key, val)}
              footer={
                financials.monthlyBusinessExpense > 0 ? (
                  <tr>
                    <td colSpan={3} className="px-3 py-2.5 text-slate-600">
                      Total Monthly Business Expenses
                    </td>
                    <td className="px-2.5 py-2.5 text-right font-mono text-slate-900 tabular-nums">
                      {formatINR(financials.monthlyBusinessExpense)}
                    </td>
                    <td />
                  </tr>
                ) : undefined
              }
            />
          </div>

          <div className="border-t border-slate-100 pt-5">
            <DynamicTable
              title="Additional Income"
              addLabel="Add Additional Income"
              emptyMessage="No additional income added."
              indexHeader="Sr."
              columns={ADDITIONAL_INCOME_COLUMNS}
              rows={data.additionalIncomes}
              minTableWidthClass="min-w-[540px]"
              onAddRow={() => onAddRow('additionalIncomes')}
              onRemoveRow={(id) => onRemoveRow('additionalIncomes', id)}
              onUpdateRow={(id, key, val) => onUpdateRow('additionalIncomes', id, key, val)}
            />
          </div>

          <div className="border-t border-slate-100 pt-5">
            <DynamicTable
              title="Co-Applicant Income Clubbed"
              addLabel="Add Co-Applicant Income"
              emptyMessage="No co-applicant clubbed income rows."
              indexHeader="Sr."
              columns={COAPP_INCOME_COLUMNS}
              rows={data.coAppClubbedIncomes}
              minTableWidthClass="min-w-[680px]"
              onAddRow={() => onAddRow('coAppClubbedIncomes')}
              onRemoveRow={(id) => onRemoveRow('coAppClubbedIncomes', id)}
              onUpdateRow={(id, key, val) => onUpdateRow('coAppClubbedIncomes', id, key, val)}
            />
          </div>

          <div className="border-t border-slate-100 pt-5">
            <DynamicTable
              title="Household Expenses"
              addLabel="Add Household Expense"
              emptyMessage="No household expenses listed."
              indexHeader="Sr."
              columns={HOUSEHOLD_EXPENSE_COLUMNS}
              rows={data.householdExpenses}
              minTableWidthClass="min-w-[460px]"
              onAddRow={() => onAddRow('householdExpenses')}
              onRemoveRow={(id) => onRemoveRow('householdExpenses', id)}
              onUpdateRow={(id, key, val) => onUpdateRow('householdExpenses', id, key, val)}
              footer={
                financials.monthlyHouseholdExpense > 0 ? (
                  <tr>
                    <td colSpan={2} className="px-3 py-2.5 text-slate-600">
                      Total Monthly Household Expenses
                    </td>
                    <td className="px-2.5 py-2.5 text-right font-mono text-slate-900 tabular-nums">
                      {formatINR(financials.monthlyHouseholdExpense)}
                    </td>
                    <td />
                  </tr>
                ) : undefined
              }
            />
          </div>

          <div className="border-t border-slate-100 pt-5">
            <DynamicTable
              title="Existing loan details which are not reflecting in Bureau report / Banking"
              addLabel="Add Loan"
              emptyMessage="No unreflected loans listed."
              indexHeader="Sr."
              columns={BUSINESS_LOAN_COLUMNS}
              rows={data.existingLoans}
              minTableWidthClass="min-w-[900px]"
              onAddRow={() => onAddRow('existingLoans')}
              onRemoveRow={(id) => onRemoveRow('existingLoans', id)}
              onUpdateRow={(id, key, val) => onUpdateRow('existingLoans', id, key, val)}
              footer={
                financials.monthlyUnreflectedEmi > 0 ? (
                  <tr>
                    <td colSpan={4} className="px-3 py-2.5 text-slate-600">
                      Total Monthly EMI
                    </td>
                    <td className="px-2.5 py-2.5 text-right font-mono text-slate-900 tabular-nums">
                      {formatINR(financials.monthlyUnreflectedEmi)}
                    </td>
                    <td colSpan={5} />
                  </tr>
                ) : undefined
              }
            />
          </div>
        </div>
      </SectionCard>

      {/* 05. Asset Details & Business References */}
      <SectionCard
        id="bsec-assets-refs"
        index="05"
        title="Asset Details & Business References"
        subtitle="Personal/family assets and supplier or customer business references"
        filledCount={progress.bySection['bsec-assets-refs'].filled}
        totalCount={progress.bySection['bsec-assets-refs'].total}
      >
        <div className="space-y-6">
          <DynamicTable
            title="Assets And Investments — Personal Assets and Household And Family Assets"
            addLabel="Add Asset"
            emptyMessage="No assets added."
            indexHeader="Sr."
            columns={PERSONAL_ASSET_COLUMNS}
            rows={data.personalAssets}
            minTableWidthClass="min-w-[460px]"
            onAddRow={() => onAddRow('personalAssets')}
            onRemoveRow={(id) => onRemoveRow('personalAssets', id)}
            onUpdateRow={(id, key, val) => onUpdateRow('personalAssets', id, key, val)}
            footer={
              financials.totalPersonalAssets > 0 ? (
                <tr>
                  <td colSpan={2} className="px-3 py-2.5 text-slate-600">
                    Total Expected Value
                  </td>
                  <td className="px-2.5 py-2.5 text-right font-mono text-slate-900 tabular-nums">
                    {formatINR(financials.totalPersonalAssets)}
                  </td>
                  <td />
                </tr>
              ) : undefined
            }
          />

          <div className="border-t border-slate-100 pt-5">
            <DynamicTable
              title="Business References"
              addLabel="Add Reference"
              emptyMessage="No business references added."
              indexHeader="Sr."
              columns={BUSINESS_REF_COLUMNS}
              rows={data.businessReferences}
              minTableWidthClass="min-w-[660px]"
              onAddRow={() => onAddRow('businessReferences')}
              onRemoveRow={(id) => onRemoveRow('businessReferences', id)}
              onUpdateRow={(id, key, val) => onUpdateRow('businessReferences', id, key, val)}
            />
          </div>
        </div>
      </SectionCard>

      {/* 06. Property Details & TPC */}
      <SectionCard
        id="bsec-property"
        index="06"
        title="Property Details & TPC"
        subtitle="Property cost, OCR source breakdown, and Third Party Confirmation checks"
        filledCount={progress.bySection['bsec-property'].filled}
        totalCount={progress.bySection['bsec-property'].total}
      >
        <div className="space-y-6">
          <SubSection title="Property Details" bordered={false}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id="b_propertyIdentified" label="Property Identified">
                <SelectInput
                  id="b_propertyIdentified"
                  value={data.propertyIdentified}
                  onChange={(v) => onUpdateField('propertyIdentified', v)}
                  placeholder="Select"
                  options={['Yes', 'No']}
                />
              </Field>
              <Field id="b_endUseOfLoan" label="End use of Loan">
                <TextInput
                  id="b_endUseOfLoan"
                  value={data.endUseOfLoan}
                  onChange={(v) => onUpdateField('endUseOfLoan', v)}
                  placeholder="e.g., Self-Occupied Home / Commercial Purchase"
                />
              </Field>
              <Field
                id="b_propertyAddress"
                label="Property Address"
                spanClass="sm:col-span-2"
              >
                <TextAreaInput
                  id="b_propertyAddress"
                  value={data.propertyAddress}
                  onChange={(v) => onUpdateField('propertyAddress', v)}
                  placeholder="Complete address of collateral property"
                  rows={2}
                />
              </Field>
            </div>
          </SubSection>

          <SubSection title="Property Cost (Rs.)">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                id="b_agreementSaleDeedValue"
                label="Agreement/ Sale Deed Value (Estimate Value in case of Self-Construction/Renovation)"
              >
                <TextInput
                  id="b_agreementSaleDeedValue"
                  value={data.agreementSaleDeedValue}
                  onChange={(v) => onUpdateField('agreementSaleDeedValue', v)}
                  placeholder="e.g., 75,00,000"
                  mono
                />
              </Field>
              <Field
                id="b_stampDutyRegistrationCost"
                label="Stamp Duty + Registration Cost"
              >
                <TextInput
                  id="b_stampDutyRegistrationCost"
                  value={data.stampDutyRegistrationCost}
                  onChange={(v) => onUpdateField('stampDutyRegistrationCost', v)}
                  placeholder="e.g., 4,50,000"
                  mono
                />
              </Field>
              <Field
                id="b_repairRenovationAgreement"
                label="Repair & Renovation Agreement (if any)"
              >
                <TextInput
                  id="b_repairRenovationAgreement"
                  value={data.repairRenovationAgreement}
                  onChange={(v) => onUpdateField('repairRenovationAgreement', v)}
                  placeholder="e.g., 3,50,000"
                  mono
                />
              </Field>
              <Field
                id="b_totalCostOfPurchaseConstruction"
                label="Total Cost of Purchase/Construction"
              >
                <TextInput
                  id="b_totalCostOfPurchaseConstruction"
                  value={data.totalCostOfPurchaseConstruction}
                  onChange={(v) => onUpdateField('totalCostOfPurchaseConstruction', v)}
                  placeholder="e.g., 83,00,000"
                  mono
                />
              </Field>
              <Field id="b_loanApplied" label="Loan Applied">
                <TextInput
                  id="b_loanApplied"
                  value={data.loanApplied}
                  onChange={(v) => onUpdateField('loanApplied', v)}
                  placeholder="e.g., 60,00,000"
                  mono
                />
              </Field>
              <Field id="b_remainingOcr" label="Remaining OCR">
                <TextInput
                  id="b_remainingOcr"
                  value={data.remainingOcr}
                  onChange={(v) => onUpdateField('remainingOcr', v)}
                  placeholder="e.g., 23,00,000"
                  mono
                />
              </Field>
            </div>
          </SubSection>

          {/* Fixed OCR Source Details table with live Total */}
          <SubSection title="OCR Source Details">
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[460px] border-collapse text-left">
                <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="border-b border-slate-200 px-3 py-2.5">
                      OCR Source Details
                    </th>
                    <th className="w-52 border-b border-slate-200 px-3 py-2.5 text-right">
                      OCR Amount (Rs.)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white text-xs">
                  <tr>
                    <td className="px-3 py-2 font-medium text-slate-700">
                      Bank Balance + FD
                    </td>
                    <td className="px-2.5 py-1.5">
                      <input
                        type="text"
                        aria-label="Bank Balance + FD OCR Amount"
                        value={data.ocrBankBalanceFd}
                        onChange={(e) => onUpdateField('ocrBankBalanceFd', e.target.value)}
                        placeholder="0"
                        className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-right font-mono text-xs text-slate-900 tabular-nums focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium text-slate-700">
                      Mutual Funds
                    </td>
                    <td className="px-2.5 py-1.5">
                      <input
                        type="text"
                        aria-label="Mutual Funds OCR Amount"
                        value={data.ocrMutualFunds}
                        onChange={(e) => onUpdateField('ocrMutualFunds', e.target.value)}
                        placeholder="0"
                        className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-right font-mono text-xs text-slate-900 tabular-nums focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium text-slate-700">
                      EPFO/ NPS Balance
                    </td>
                    <td className="px-2.5 py-1.5">
                      <input
                        type="text"
                        aria-label="EPFO/ NPS Balance OCR Amount"
                        value={data.ocrEpfoNps}
                        onChange={(e) => onUpdateField('ocrEpfoNps', e.target.value)}
                        placeholder="0"
                        className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-right font-mono text-xs text-slate-900 tabular-nums focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium text-slate-700">
                      Family Support from Father and/or mother
                    </td>
                    <td className="px-2.5 py-1.5">
                      <input
                        type="text"
                        aria-label="Family Support OCR Amount"
                        value={data.ocrFamilySupport}
                        onChange={(e) => onUpdateField('ocrFamilySupport', e.target.value)}
                        placeholder="0"
                        className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-right font-mono text-xs text-slate-900 tabular-nums focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-2.5 py-1.5">
                      <input
                        type="text"
                        aria-label="Any Other OCR Source specification"
                        value={data.ocrAnyOtherLabel}
                        onChange={(e) => onUpdateField('ocrAnyOtherLabel', e.target.value)}
                        placeholder="Any Other (please specify)"
                        className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                      />
                    </td>
                    <td className="px-2.5 py-1.5">
                      <input
                        type="text"
                        aria-label="Any Other OCR Amount"
                        value={data.ocrAnyOtherAmount}
                        onChange={(e) => onUpdateField('ocrAnyOtherAmount', e.target.value)}
                        placeholder="0"
                        className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-right font-mono text-xs text-slate-900 tabular-nums focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                      />
                    </td>
                  </tr>
                </tbody>
                <tfoot className="border-t border-slate-200 bg-slate-50 text-xs font-semibold text-slate-900">
                  <tr>
                    <td className="px-3 py-2.5">Total</td>
                    <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                      {formatINR(financials.ocrTotal)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </SubSection>

          <div className="border-t border-slate-100 pt-5">
            <DynamicTable
              title="Third Party Confirmation (TPC)/ Neighbour Check for business ownership and continuity"
              addLabel="Add TPC Row"
              emptyMessage="No TPC / neighbour checks added."
              indexHeader="Sr."
              columns={TPC_COLUMNS}
              rows={data.tpcChecks}
              minTableWidthClass="min-w-[620px]"
              onAddRow={() => onAddRow('tpcChecks')}
              onRemoveRow={(id) => onRemoveRow('tpcChecks', id)}
              onUpdateRow={(id, key, val) => onUpdateRow('tpcChecks', id, key, val)}
            />
          </div>
        </div>
      </SectionCard>

      {/* 07. Final PD Status */}
      <SectionCard
        id="bsec-status"
        index="07"
        title="Final PD Status"
        subtitle="PD decision, officer details, branch distance, date, and time spent"
        filledCount={progress.bySection['bsec-status'].filled}
        totalCount={progress.bySection['bsec-status'].total}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field
            id="b_pdDecision"
            label="PD Decision (Positive/Recommended OR Negative/Rejected)"
            spanClass="sm:col-span-2 lg:col-span-3"
          >
            <SelectInput
              id="b_pdDecision"
              value={data.pdDecision}
              onChange={(v) => onUpdateField('pdDecision', v)}
              placeholder="Select decision"
              options={['Positive / Recommended', 'Negative / Rejected']}
            />
          </Field>
          <Field id="b_distanceBranch" label="Distance Branch">
            <TextInput
              id="b_distanceBranch"
              value={data.distanceBranch}
              onChange={(v) => onUpdateField('distanceBranch', v)}
              placeholder="e.g., 4.5 km from branch"
            />
          </Field>
          <Field id="b_pdOfficerName" label="Name of The PD Officer">
            <TextInput
              id="b_pdOfficerName"
              value={data.pdOfficerName}
              onChange={(v) => onUpdateField('pdOfficerName', v)}
              placeholder="Officer full name"
            />
          </Field>
          <Field id="b_employeeCode" label="Employee Code">
            <TextInput
              id="b_employeeCode"
              value={data.employeeCode}
              onChange={(v) => onUpdateField('employeeCode', v)}
              placeholder="e.g., EMP-51804"
              mono
            />
          </Field>
          <Field id="b_pdOfficerDesignation" label="Designation of PD Officer">
            <TextInput
              id="b_pdOfficerDesignation"
              value={data.pdOfficerDesignation}
              onChange={(v) => onUpdateField('pdOfficerDesignation', v)}
              placeholder="e.g., Area Credit Manager"
            />
          </Field>
          <Field id="b_dateOfPd" label="Date of PD">
            <TextInput
              id="b_dateOfPd"
              type="date"
              value={data.dateOfPd}
              onChange={(v) => onUpdateField('dateOfPd', v)}
              mono
            />
          </Field>
          <Field
            id="b_totalTimeSpent"
            label="Total Time Spent at customer's business place"
          >
            <TextInput
              id="b_totalTimeSpent"
              value={data.totalTimeSpent}
              onChange={(v) => onUpdateField('totalTimeSpent', v)}
              placeholder="e.g., 55 Minutes"
            />
          </Field>
        </div>
      </SectionCard>
    </div>
  );
};
