import React from 'react';
import {
  SALARY_RECORD_FORMAT_OPTIONS,
  computeCashSalaryProgress,
} from '../data/cashSalarySampleData';
import type {
  CashSalaryFormData,
  SalaryRecordFormat,
} from '../types/cashSalaryForm';
import {
  Field,
  SectionCard,
  SelectInput,
  TextAreaInput,
  TextInput,
} from './FormPrimitives';

export type CashSalaryScalarKey = Exclude<
  keyof CashSalaryFormData,
  'salaryRecordFormats'
>;

interface CashSalaryFormProps {
  data: CashSalaryFormData;
  progress: ReturnType<typeof computeCashSalaryProgress>;
  onUpdateField: (key: CashSalaryScalarKey, value: string) => void;
  onToggleSalaryFormat: (format: SalaryRecordFormat) => void;
}

export const CashSalaryForm: React.FC<CashSalaryFormProps> = ({
  data,
  progress,
  onUpdateField,
  onToggleSalaryFormat,
}) => {
  return (
    <div className="space-y-6">
      {/* 00. Visit & Application Overview */}
      <SectionCard
        id="csec-overview"
        index="00"
        title="Visit & Application Overview"
        subtitle="Application number, branch, visit schedule, and applicant name"
        filledCount={progress.bySection['csec-overview'].filled}
        totalCount={progress.bySection['csec-overview'].total}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="c_appNo" label="Application No.">
            <TextInput
              id="c_appNo"
              value={data.appNo}
              onChange={(v) => onUpdateField('appNo', v)}
              placeholder="e.g., CS-2026-003194"
              mono
            />
          </Field>
          <Field id="c_branch" label="Branch">
            <TextInput
              id="c_branch"
              value={data.branch}
              onChange={(v) => onUpdateField('branch', v)}
              placeholder="Branch name"
            />
          </Field>
          <Field id="c_dateOfVisit" label="Date of Visit">
            <TextInput
              id="c_dateOfVisit"
              type="date"
              value={data.dateOfVisit}
              onChange={(v) => onUpdateField('dateOfVisit', v)}
              mono
            />
          </Field>
          <Field id="c_timeOfVisit" label="Time of Visit">
            <input
              id="c_timeOfVisit"
              name="c_timeOfVisit"
              type="time"
              value={data.timeOfVisit}
              onChange={(e) => onUpdateField('timeOfVisit', e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums transition-colors duration-150 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
            />
          </Field>
          <Field
            id="c_applicantName"
            label="Applicant Name"
            spanClass="sm:col-span-2"
          >
            <TextInput
              id="c_applicantName"
              value={data.applicantName}
              onChange={(v) => onUpdateField('applicantName', v)}
              placeholder="Full legal name of applicant"
            />
          </Field>
        </div>
      </SectionCard>

      {/* 01. Employer & Office Premises */}
      <SectionCard
        id="csec-employer"
        index="01"
        title="Employer & Office Premises"
        subtitle="Employer profile, address confirmation, landmark, locality, and office type"
        filledCount={progress.bySection['csec-employer'].filled}
        totalCount={progress.bySection['csec-employer'].total}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            id="c_employerName"
            label="Name of the Employer"
            spanClass="sm:col-span-2"
          >
            <TextInput
              id="c_employerName"
              value={data.employerName}
              onChange={(v) => onUpdateField('employerName', v)}
              placeholder="Employer / firm / company name"
            />
          </Field>
          <Field
            id="c_natureOfBusiness"
            label="Nature of Business of Employer"
          >
            <TextInput
              id="c_natureOfBusiness"
              value={data.natureOfBusiness}
              onChange={(v) => onUpdateField('natureOfBusiness', v)}
              placeholder="e.g., Manufacturing / Trading / Services"
            />
          </Field>
          <Field
            id="c_employerVintageSamePlace"
            label="Employer Business at same place (in Years)"
          >
            <TextInput
              id="c_employerVintageSamePlace"
              value={data.employerVintageSamePlace}
              onChange={(v) => onUpdateField('employerVintageSamePlace', v)}
              placeholder="e.g., 14 Years"
              mono
            />
          </Field>
          <Field
            id="c_productsServicesProvided"
            label="Product/Services Provided by Employer"
            spanClass="sm:col-span-2"
          >
            <TextInput
              id="c_productsServicesProvided"
              value={data.productsServicesProvided}
              onChange={(v) => onUpdateField('productsServicesProvided', v)}
              placeholder="Key products manufactured, traded, or services provided"
            />
          </Field>
          <Field
            id="c_employerAddress"
            label="Employer Address"
            spanClass="sm:col-span-2"
          >
            <TextAreaInput
              id="c_employerAddress"
              value={data.employerAddress}
              onChange={(v) => onUpdateField('employerAddress', v)}
              placeholder="Full employer office / factory address"
              rows={3}
            />
          </Field>
          <Field id="c_employerTelephoneNo" label="Employer Telephone No.">
            <TextInput
              id="c_employerTelephoneNo"
              type="tel"
              value={data.employerTelephoneNo}
              onChange={(v) => onUpdateField('employerTelephoneNo', v)}
              placeholder="Landline or office contact number"
              mono
            />
          </Field>
          <Field
            id="c_employerAddressConfirmed"
            label="Employer Address Confirmed"
          >
            <SelectInput
              id="c_employerAddressConfirmed"
              value={data.employerAddressConfirmed}
              onChange={(v) => onUpdateField('employerAddressConfirmed', v)}
              placeholder="Select confirmation"
              options={['Easily Located', 'Difficult to Locate', 'Not Found']}
            />
          </Field>
          <Field
            id="c_prominentLandmark"
            label="Prominent Landmark"
            spanClass="sm:col-span-2"
          >
            <TextInput
              id="c_prominentLandmark"
              value={data.prominentLandmark}
              onChange={(v) => onUpdateField('prominentLandmark', v)}
              placeholder="Nearby well-known landmark"
            />
          </Field>
          <Field id="c_localityOfOffice" label="Locality of Office">
            <SelectInput
              id="c_localityOfOffice"
              value={data.localityOfOffice}
              onChange={(v) => onUpdateField('localityOfOffice', v)}
              placeholder="Select locality"
              options={[
                'Commercial Complex',
                'Plant / Factory',
                'Residential Colony',
                'Shops / Office Complex',
                'Small Scale Industrial Area',
                'Slum Area',
              ]}
            />
          </Field>
          <Field id="c_typeOfOffice" label="Type of Office">
            <SelectInput
              id="c_typeOfOffice"
              value={data.typeOfOffice}
              onChange={(v) => onUpdateField('typeOfOffice', v)}
              placeholder="Select office type"
              options={[
                'Independent Office',
                'Shop',
                'Industry / Factory',
                'Shared Office',
                'Residential cum office',
                'Office Complex',
                'Small Scale / Shed',
                'Clinic',
                'Business Centre',
              ]}
            />
          </Field>
          <Field
            id="c_approxOfficeAreaSqFt"
            label="Approx Area of the Office (Sq.ft.)"
          >
            <TextInput
              id="c_approxOfficeAreaSqFt"
              value={data.approxOfficeAreaSqFt}
              onChange={(v) => onUpdateField('approxOfficeAreaSqFt', v)}
              placeholder="e.g., 3,200"
              mono
            />
          </Field>
        </div>
      </SectionCard>

      {/* 02. Official Met & Business Activity */}
      <SectionCard
        id="csec-official"
        index="02"
        title="Official Met & Business Activity"
        subtitle="Contacted official details, visiting card, activity level, and online presence"
        filledCount={progress.bySection['csec-official'].filled}
        totalCount={progress.bySection['csec-official'].total}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="c_officialMetName" label="Name of the Official Met">
            <TextInput
              id="c_officialMetName"
              value={data.officialMetName}
              onChange={(v) => onUpdateField('officialMetName', v)}
              placeholder="Full name of official met"
            />
          </Field>
          <Field
            id="c_officialMetDesignation"
            label="Designation of the official Met"
          >
            <TextInput
              id="c_officialMetDesignation"
              value={data.officialMetDesignation}
              onChange={(v) => onUpdateField('officialMetDesignation', v)}
              placeholder="e.g., Proprietor / HR Manager / Accountant"
            />
          </Field>
          <Field id="c_officialDirectNo" label="Direct No of Official">
            <TextInput
              id="c_officialDirectNo"
              type="tel"
              value={data.officialDirectNo}
              onChange={(v) => onUpdateField('officialDirectNo', v)}
              placeholder="Direct office number"
              mono
            />
          </Field>
          <Field id="c_officialMobileNo" label="Mobile No of Official">
            <TextInput
              id="c_officialMobileNo"
              type="tel"
              value={data.officialMobileNo}
              onChange={(v) => onUpdateField('officialMobileNo', v)}
              placeholder="10-digit mobile number"
              mono
            />
          </Field>
          <Field id="c_visitingCardObtained" label="Visiting Card Obtained">
            <SelectInput
              id="c_visitingCardObtained"
              value={data.visitingCardObtained}
              onChange={(v) => onUpdateField('visitingCardObtained', v)}
              placeholder="Select"
              options={['Yes', 'No']}
            />
          </Field>
          <Field id="c_businessActivityLevel" label="Business Activity Level">
            <SelectInput
              id="c_businessActivityLevel"
              value={data.businessActivityLevel}
              onChange={(v) => onUpdateField('businessActivityLevel', v)}
              placeholder="Select level"
              options={['High', 'Medium', 'Low']}
            />
          </Field>
          <Field
            id="c_employeesSightedCount"
            label="No. of Employee sighted in office premises"
          >
            <TextInput
              id="c_employeesSightedCount"
              type="number"
              min="0"
              value={data.employeesSightedCount}
              onChange={(v) => onUpdateField('employeesSightedCount', v)}
              placeholder="e.g., 16"
              mono
            />
          </Field>
          <Field
            id="c_clientsSightedCount"
            label="No of Clients / customer sighted in premises"
          >
            <TextInput
              id="c_clientsSightedCount"
              type="number"
              min="0"
              value={data.clientsSightedCount}
              onChange={(v) => onUpdateField('clientsSightedCount', v)}
              placeholder="e.g., 3"
              mono
            />
          </Field>
          <Field
            id="c_employerOnlinePresence"
            label="Any Online Presence of Employer (You-Tube/Insta/Google etc.)"
            spanClass="sm:col-span-2"
          >
            <TextInput
              id="c_employerOnlinePresence"
              value={data.employerOnlinePresence}
              onChange={(v) => onUpdateField('employerOnlinePresence', v)}
              placeholder="Google Business, Website, IndiaMART, Instagram, YouTube, or None"
            />
          </Field>
        </div>
      </SectionCard>

      {/* 03. Applicant / Employee Details */}
      <SectionCard
        id="csec-employee"
        index="03"
        title="Applicant / Employee Details"
        subtitle="Role, drawn salary, tenure, job type, and verified salary/attendance records"
        filledCount={progress.bySection['csec-employee'].filled}
        totalCount={progress.bySection['csec-employee'].total}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="c_designation" label="Designation">
            <TextInput
              id="c_designation"
              value={data.designation}
              onChange={(v) => onUpdateField('designation', v)}
              placeholder="Applicant designation"
            />
          </Field>
          <Field id="c_department" label="Department">
            <TextInput
              id="c_department"
              value={data.department}
              onChange={(v) => onUpdateField('department', v)}
              placeholder="Department"
            />
          </Field>
          <Field id="c_applicantGrade" label="Applicant's Grade">
            <TextInput
              id="c_applicantGrade"
              value={data.applicantGrade}
              onChange={(v) => onUpdateField('applicantGrade', v)}
              placeholder="e.g., Supervisor / Staff / Executive"
            />
          </Field>
          <Field id="c_salaryDrawn" label="Salary Drawn">
            <TextInput
              id="c_salaryDrawn"
              value={data.salaryDrawn}
              onChange={(v) => onUpdateField('salaryDrawn', v)}
              placeholder="e.g., 34,500"
              mono
            />
          </Field>
          <Field id="c_dateOfJoining" label="Date of joining">
            <TextInput
              id="c_dateOfJoining"
              type="date"
              value={data.dateOfJoining}
              onChange={(v) => onUpdateField('dateOfJoining', v)}
              mono
            />
          </Field>
          <Field
            id="c_yearsOfServiceCompleted"
            label="Years of Service completed"
          >
            <TextInput
              id="c_yearsOfServiceCompleted"
              value={data.yearsOfServiceCompleted}
              onChange={(v) => onUpdateField('yearsOfServiceCompleted', v)}
              placeholder="e.g., 5.5 Years"
              mono
            />
          </Field>
          <Field
            id="c_pfAccountNumber"
            label="PF A/c. Number of applicant (if Any)"
            spanClass="sm:col-span-2"
          >
            <TextInput
              id="c_pfAccountNumber"
              value={data.pfAccountNumber}
              onChange={(v) => onUpdateField('pfAccountNumber', v)}
              placeholder="PF / UAN number if available"
              mono
            />
          </Field>
          <Field id="c_typeOfJob" label="Type of Job">
            <SelectInput
              id="c_typeOfJob"
              value={data.typeOfJob}
              onChange={(v) => onUpdateField('typeOfJob', v)}
              placeholder="Select job type"
              options={[
                'Permanent',
                'Contract Worker',
                'Probation',
                'Temporary Worker',
                'Consultant',
              ]}
            />
          </Field>
          <Field id="c_natureOfJob" label="Nature of Job">
            <SelectInput
              id="c_natureOfJob"
              value={data.natureOfJob}
              onChange={(v) => onUpdateField('natureOfJob', v)}
              placeholder="Select nature of job"
              options={['Transferable', 'Non Transferable']}
            />
          </Field>
          <Field id="c_attendanceRecordsFound" label="Attendance records Found">
            <SelectInput
              id="c_attendanceRecordsFound"
              value={data.attendanceRecordsFound}
              onChange={(v) => onUpdateField('attendanceRecordsFound', v)}
              placeholder="Select"
              options={['Yes', 'No']}
            />
          </Field>
          <Field id="c_salaryRecordsMaintained" label="Salary records Maintained">
            <SelectInput
              id="c_salaryRecordsMaintained"
              value={data.salaryRecordsMaintained}
              onChange={(v) => onUpdateField('salaryRecordsMaintained', v)}
              placeholder="Select"
              options={['Yes', 'No']}
            />
          </Field>
          <Field
            id="c_salaryAsPerRecordsVerified"
            label="If Yes, Salary as per Records verified (Rs.)"
          >
            <TextInput
              id="c_salaryAsPerRecordsVerified"
              value={data.salaryAsPerRecordsVerified}
              onChange={(v) => onUpdateField('salaryAsPerRecordsVerified', v)}
              placeholder="e.g., 34,500"
              mono
            />
          </Field>
          <Field
            id="c_salaryRecordsMaintainedSince"
            label="Salary records Maintained since"
          >
            <TextInput
              id="c_salaryRecordsMaintainedSince"
              value={data.salaryRecordsMaintainedSince}
              onChange={(v) => onUpdateField('salaryRecordsMaintainedSince', v)}
              placeholder="e.g., April 2020"
            />
          </Field>

          {/* Salary Records Format Multi-select */}
          <div className="sm:col-span-2">
            <span className="mb-2 block text-xs font-medium text-slate-600">
              Salary records Maintained in the form of:
            </span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {SALARY_RECORD_FORMAT_OPTIONS.map((option) => {
                const checked = data.salaryRecordFormats.includes(option);
                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors ${
                      checked
                        ? 'border-blue-700 bg-blue-50 text-blue-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleSalaryFormat(option)}
                      className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                    />
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </SectionCard>

      {/* 04. Employment Verification & Sign-off */}
      <SectionCard
        id="csec-outcome"
        index="04"
        title="Employment Verification & Sign-off"
        subtitle="Verification decision, comments, verifier name, and signature"
        filledCount={progress.bySection['csec-outcome'].filled}
        totalCount={progress.bySection['csec-outcome'].total}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            id="c_employmentVerification"
            label="Employment Verification"
            spanClass="sm:col-span-2"
          >
            <SelectInput
              id="c_employmentVerification"
              value={data.employmentVerification}
              onChange={(v) => onUpdateField('employmentVerification', v)}
              placeholder="Select verification result"
              options={['Satisfied', 'Not-Satisfied']}
            />
          </Field>
          <Field id="c_comments" label="Comments" spanClass="sm:col-span-2">
            <TextAreaInput
              id="c_comments"
              value={data.comments}
              onChange={(v) => onUpdateField('comments', v)}
              placeholder="Enter detailed verification observations and comments"
              rows={5}
            />
          </Field>
          <Field id="c_verifierName" label="Name of the Verifier">
            <TextInput
              id="c_verifierName"
              value={data.verifierName}
              onChange={(v) => onUpdateField('verifierName', v)}
              placeholder="Verifier full name"
            />
          </Field>
          <Field id="c_verifierSignature" label="Signature of the Verifier">
            <TextInput
              id="c_verifierSignature"
              value={data.verifierSignature}
              onChange={(v) => onUpdateField('verifierSignature', v)}
              placeholder="Verifier name / signature"
            />
          </Field>
        </div>
      </SectionCard>
    </div>
  );
};
