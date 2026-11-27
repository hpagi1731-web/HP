import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { computeFinancialSummary, formatINR } from '../data/sampleData';
import type { PDFormData } from '../types/pdForm';

interface JsPDFWithAutoTable extends jsPDF {
  lastAutoTable?: { finalY: number };
}

const valOrDash = (v: string | undefined): string => {
  const trimmed = (v ?? '').trim();
  return trimmed.length > 0 ? trimmed : '—';
};

const formatDateTime = (raw: string): string => {
  if (!raw) return '—';
  return raw.replace('T', ' ');
};

const NAVY: [number, number, number] = [15, 23, 42];
const COBALT: [number, number, number] = [29, 78, 216];
const SLATE_TEXT: [number, number, number] = [30, 41, 59];
const MUTED_TEXT: [number, number, number] = [100, 116, 139];
const SUBTLE_BG: [number, number, number] = [248, 250, 252];
const BORDER_COLOR: [number, number, number] = [226, 232, 240];

export function exportPDReportPdf(data: PDFormData): string {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  }) as JsPDFWithAutoTable;

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let cursorY = 14;

  const ensureSpace = (neededMm: number) => {
    if (cursorY + neededMm > pageHeight - 18) {
      doc.addPage();
      cursorY = 16;
    }
  };

  const addSectionHeading = (num: string, title: string) => {
    ensureSpace(16);
    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(...BORDER_COLOR);
    doc.rect(margin, cursorY, contentWidth, 7.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...NAVY);
    doc.text(`${num}   ${title.toUpperCase()}`, margin + 3, cursorY + 5.1);
    cursorY += 10;
  };

  const addSubHeading = (label: string) => {
    ensureSpace(10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COBALT);
    doc.text(label, margin, cursorY + 3);
    cursorY += 5;
  };

  const addKeyValueGrid = (pairs: [string, string][]) => {
    const rows: string[][] = [];
    for (let i = 0; i < pairs.length; i += 2) {
      const left = pairs[i];
      const right = pairs[i + 1];
      rows.push([
        left[0],
        valOrDash(left[1]),
        right ? right[0] : '',
        right ? valOrDash(right[1]) : '',
      ]);
    }

    autoTable(doc, {
      startY: cursorY,
      margin: { left: margin, right: margin },
      body: rows,
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 8,
        cellPadding: { top: 2.2, right: 2.8, bottom: 2.2, left: 2.8 },
        textColor: SLATE_TEXT,
        lineColor: BORDER_COLOR,
        lineWidth: 0.2,
        overflow: 'linebreak',
      },
      columnStyles: {
        0: { cellWidth: 38, fontStyle: 'bold', fillColor: SUBTLE_BG, textColor: NAVY },
        1: { cellWidth: (contentWidth - 76) / 2 },
        2: { cellWidth: 38, fontStyle: 'bold', fillColor: SUBTLE_BG, textColor: NAVY },
        3: { cellWidth: (contentWidth - 76) / 2 },
      },
    });

    cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 4;
  };

  const addWideFieldTable = (items: [string, string][], labelWidth = 68) => {
    const rows = items.map(([label, value]) => [label, valOrDash(value)]);
    autoTable(doc, {
      startY: cursorY,
      margin: { left: margin, right: margin },
      body: rows,
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 8,
        cellPadding: { top: 2.3, right: 3, bottom: 2.3, left: 3 },
        textColor: SLATE_TEXT,
        lineColor: BORDER_COLOR,
        lineWidth: 0.2,
        overflow: 'linebreak',
      },
      columnStyles: {
        0: { cellWidth: labelWidth, fontStyle: 'bold', fillColor: SUBTLE_BG, textColor: NAVY },
        1: { cellWidth: contentWidth - labelWidth },
      },
    });
    cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 4;
  };

  // Document Banner
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageWidth, 26, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(255, 255, 255);
  doc.text('Personal Discussion – Bank Credited Salaried', margin, 11.5);

  const generatedStamp = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  doc.text(`Application No: ${valOrDash(data.appNo)}`, margin, 18.5);
  doc.text(`Generated: ${generatedStamp}`, pageWidth - margin, 18.5, { align: 'right' });

  doc.setFillColor(...COBALT);
  doc.rect(0, 26, pageWidth, 1.2, 'F');
  cursorY = 32;

  // Section 0: Overview
  addSectionHeading('00', 'Application Overview');
  addKeyValueGrid([
    ['Application No.', data.appNo],
    ['Login Date', data.loginDate],
    ['Applicant Name', data.applicantName],
    ['Mobile No Applicant', data.mobileNo],
    ['Email ID', data.emailId],
    ['Alternate Mobile No (if any)', data.altMobileNo],
  ]);
  addWideFieldTable(
    [['Property Address (if already finalised)', data.headerPropertyAddress]],
    54,
  );

  // Section 1: Applicant Details
  addSectionHeading('01', 'Applicant Details');
  addKeyValueGrid([
    ['Loan Amount Requested', data.loanAmountRequested],
    ['Loan Tenure Requested', data.loanTenureRequested],
    ['Loan Purpose', data.loanPurpose],
    ['', ''],
  ]);

  const coAppRows = data.coApplicants.map((r, i) => [
    `Co-app ${i + 1}`,
    valOrDash(r.name),
    valOrDash(r.relation),
    valOrDash(r.propertyOwner),
  ]);

  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Co-app', 'Name', 'Relation with App', 'Property Owner (Yes/No)']],
    body: coAppRows.length > 0 ? coAppRows : [['—', '—', '—', '—']],
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 8, fontStyle: 'bold' },
    styles: { fontSize: 8, cellPadding: 2.2, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
    columnStyles: { 0: { cellWidth: 24 }, 3: { cellWidth: 38 } },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  // Section 2: Personal Details
  addSectionHeading('02', 'Personal Details');
  addSubHeading('Basic Details');
  addWideFieldTable([['Current Residence Address', data.currentResidenceAddress]], 50);
  addKeyValueGrid([
    ['Residence Status (owned/rented/parental)', data.residenceStatus],
    ['Marital Status', data.maritalStatus],
    ['Educational Background', data.educationalBackground],
    ['No of dependents', data.noOfDependents],
  ]);

  addSubHeading('Employment and Experience Details');
  addWideFieldTable([['Name and address of current employer', data.employerNameAddress]], 54);
  addKeyValueGrid([
    ['Designation', data.designation],
    ['Department', data.department],
    ['Date of Joining', data.dateOfJoining],
    ['Reporting Manager Name', data.reportingManagerName],
    ['Designation of Reporting Manager', data.reportingManagerDesignation],
    ["Reporting Manager's Contact No.", data.reportingManagerContact],
  ]);

  addSubHeading('Work Experience');
  addWideFieldTable(
    [
      [
        'Total Work Experience (in Years)',
        data.totalWorkExperience ? `${data.totalWorkExperience} Years` : '',
      ],
    ],
    54,
  );

  addSubHeading('Prior Work Experience (For Latest 3 yrs)');
  const priorRows = data.priorWork
    .filter((r) => r.employerName.trim() || r.periodOfEmployment.trim() || r.designation.trim() || r.remarks.trim())
    .map((r, i) => [
      String(i + 1),
      valOrDash(r.employerName),
      valOrDash(r.periodOfEmployment),
      valOrDash(r.designation),
      valOrDash(r.remarks),
    ]);

  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Sr. No', 'Employer Name', 'Period of Employment', 'Designation', 'Remarks']],
    body: priorRows.length > 0 ? priorRows : [['1', '—', '—', '—', '—']],
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 8, fontStyle: 'bold' },
    styles: { fontSize: 8, cellPadding: 2.2, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
    columnStyles: { 0: { cellWidth: 14, halign: 'center' } },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  addSubHeading('Other Income Details');
  const incomeRows = data.otherIncome
    .filter((r) => r.incomeType.trim() || r.source.trim() || r.amount.trim() || r.remarks.trim())
    .map((r, i) => [
      String(i + 1),
      valOrDash(r.incomeType),
      valOrDash(r.source),
      valOrDash(r.amount),
      valOrDash(r.remarks),
    ]);

  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Sr. No', 'Income Type', 'Source', 'Amount', 'Remarks']],
    body: incomeRows.length > 0 ? incomeRows : [['1', '—', '—', '—', '—']],
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 8, fontStyle: 'bold' },
    styles: { fontSize: 8, cellPadding: 2.2, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
    columnStyles: { 0: { cellWidth: 14, halign: 'center' } },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  addSubHeading('Personal Details');
  addWideFieldTable(
    [
      ['For how many years are you residing in the same location?', data.yearsAtCurrentLocation],
      ['Has the customer given any personal guarantee for someone?', data.personalGuaranteeGiven],
      ['Are there any dependant family members above 50 yrs of age?', data.dependantsAbove50],
      ['Are there any critical Medical history of customer or any family members?', data.criticalMedicalHistory],
      ['Do you own any 2-wheeler vehicle?', data.ownsTwoWheeler],
      ['Do you own any 4-wheeler vehicle?', data.ownsFourWheeler],
      ['What is the mobile type that you are using?', data.mobileTypeUsed],
      ['Since when are you using this phone?', data.usingPhoneSince],
      ['Please let us know if you are using any social media platforms:', data.socialMediaPlatforms],
      ['Other interests (if any)', data.otherInterests],
    ],
    84,
  );

  // Section 3: Financial Details
  addSectionHeading('03', 'Financial Details');
  const summary = computeFinancialSummary(data);

  addSubHeading('Banking Details');
  const bankingRows = data.bankingDetails
    .filter(
      (r) =>
        r.bankName.trim() ||
        r.accountNumber.trim() ||
        r.accountType.trim() ||
        r.repaymentBank.trim() ||
        r.clarification.trim(),
    )
    .map((r, i) => [
      String(i + 1),
      valOrDash(r.bankName),
      valOrDash(r.accountNumber),
      valOrDash(r.accountType),
      valOrDash(r.repaymentBank),
      valOrDash(r.clarification),
    ]);

  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Sr.No', 'Name of Bank', 'Account Number', 'Type of Account', 'Repayment Bank', 'Clarification']],
    body: bankingRows.length > 0 ? bankingRows : [['1', '—', '—', '—', '—', '—']],
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 7.8, fontStyle: 'bold' },
    styles: { fontSize: 7.8, cellPadding: 2.2, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
    columnStyles: { 0: { cellWidth: 12, halign: 'center' } },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  addSubHeading('Other Loan/Liabilities – Not Reflecting in CRIF OR EMI not reflecting in Banking');
  const loanRows = data.otherLoans
    .filter(
      (r) =>
        r.loanType.trim() ||
        r.financier.trim() ||
        r.amount.trim() ||
        r.tenureYears.trim() ||
        r.monthlyEmi.trim() ||
        r.emiBounces.trim() ||
        r.bounceReason.trim(),
    )
    .map((r, i) => [
      String(i + 1),
      valOrDash(r.loanType),
      valOrDash(r.financier),
      valOrDash(r.amount),
      valOrDash(r.tenureYears),
      valOrDash(r.monthlyEmi),
      valOrDash(r.emiBounces),
      valOrDash(r.bounceReason),
    ]);

  const loanFoot =
    summary.otherLoansMonthlyEmi > 0
      ? [['', 'Total Monthly EMI', '', '', '', formatINR(summary.otherLoansMonthlyEmi), '', '']]
      : undefined;

  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [
      [
        'Sr.No',
        'Loan Type',
        'Financier',
        'Amount',
        'Tenure (Yrs)',
        'Monthly EMI',
        'No. of EMI Bounces',
        'Reason for EMI Bounces',
      ],
    ],
    body: loanRows.length > 0 ? loanRows : [['1', '—', '—', '—', '—', '—', '—', '—']],
    foot: loanFoot,
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 7.3, fontStyle: 'bold' },
    footStyles: { fillColor: SUBTLE_BG, textColor: NAVY, fontSize: 7.5, fontStyle: 'bold' },
    styles: { fontSize: 7.5, cellPadding: 2, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
    columnStyles: { 0: { cellWidth: 11, halign: 'center' } },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  addSubHeading('Assets and Investment');
  const assetRows = data.assetsAndInvestments
    .filter((r) => r.assetName.trim() || r.approxValue.trim() || r.remarks.trim())
    .map((r, i) => [
      String(i + 1),
      valOrDash(r.assetName),
      valOrDash(r.approxValue),
      valOrDash(r.remarks),
    ]);

  const assetFoot =
    summary.totalAssetsValue > 0
      ? [['', 'Total Approx. Value', formatINR(summary.totalAssetsValue), '']]
      : undefined;

  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Sr.No', 'Asset Name', 'Approx. Value', 'Remarks']],
    body: assetRows.length > 0 ? assetRows : [['1', '—', '—', '—']],
    foot: assetFoot,
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 8, fontStyle: 'bold' },
    footStyles: { fillColor: SUBTLE_BG, textColor: NAVY, fontSize: 8, fontStyle: 'bold' },
    styles: { fontSize: 8, cellPadding: 2.2, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
    columnStyles: { 0: { cellWidth: 14, halign: 'center' } },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  // Section 4: Property Details
  addSectionHeading('04', 'Property Details');
  addWideFieldTable([['Property Address', data.propertyAddress]], 50);
  addKeyValueGrid([
    ['Property Location', data.propertyLocation],
    ['End Use of Loan/ Property', data.endUseOfLoanProperty],
    ['Property Completion Status', data.propertyCompletionStatus],
    ['', ''],
  ]);

  addSubHeading('Property Cost');
  addWideFieldTable(
    [
      [
        'Total Cost of Property (Agreement/Sale Deed Value/Estimate Cost + Stamp Duty)',
        data.totalCostOfProperty,
      ],
      ['Loan Applied', data.loanApplied],
      ['OCR to be paid', data.ocrToBePaid],
    ],
    84,
  );

  addSubHeading('OCR Source Details');
  const ocrRows = data.ocrSources
    .filter((r) => r.source.trim() || r.amount.trim())
    .map((r, i) => [String(i + 1), valOrDash(r.source), valOrDash(r.amount)]);

  const ocrFoot =
    summary.ocrSourcesTotal > 0
      ? [['', 'Total OCR Sources', formatINR(summary.ocrSourcesTotal)]]
      : undefined;

  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Sr. No', 'Source of OCR', 'Amount']],
    body: ocrRows.length > 0 ? ocrRows : [['1', '—', '—']],
    foot: ocrFoot,
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 8, fontStyle: 'bold' },
    footStyles: { fillColor: SUBTLE_BG, textColor: NAVY, fontSize: 8, fontStyle: 'bold' },
    styles: { fontSize: 8, cellPadding: 2.2, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
    columnStyles: { 0: { cellWidth: 16, halign: 'center' }, 2: { cellWidth: 42 } },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  // Section 5: Reference Check
  addSectionHeading('05', 'Reference Check');
  const refRows = data.references
    .filter(
      (r) =>
        r.name.trim() ||
        r.relation.trim() ||
        r.mobileNo.trim() ||
        r.refCheckStatus.trim(),
    )
    .map((r, i) => [
      String(i + 1),
      valOrDash(r.name),
      valOrDash(r.relation),
      valOrDash(r.mobileNo),
      valOrDash(r.refCheckStatus),
    ]);

  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Sr. No', 'Name', 'Relation', 'Mobile No.', 'Ref. Check Status']],
    body: refRows.length > 0 ? refRows : [['1', '—', '—', '—', '—']],
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 8, fontStyle: 'bold' },
    styles: { fontSize: 8, cellPadding: 2.2, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
    columnStyles: { 0: { cellWidth: 14, halign: 'center' } },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  // Section 6: Final Status
  addSectionHeading('06', 'Final Status');
  addKeyValueGrid([
    ['Discussion completed by (Name & Designation)', data.discussionCompletedBy],
    ['Date & Time of Discussion', formatDateTime(data.discussionDateTime)],
    ['Final Status (Positive / Negative)', data.finalStatus],
    ['Signature', data.signature],
  ]);
  addWideFieldTable([['Overall Remarks', data.overallRemarks]], 42);

  // Signature Line
  ensureSpace(24);
  const sigTop = cursorY + 8;
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.3);
  doc.line(margin, sigTop + 10, margin + 68, sigTop + 10);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...NAVY);
  doc.text('Signature', margin, sigTop + 14.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...MUTED_TEXT);
  doc.text(valOrDash(data.signature || data.discussionCompletedBy), margin, sigTop + 18.5);

  // Footer with Page Numbers
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p += 1) {
    doc.setPage(p);
    doc.setDrawColor(...BORDER_COLOR);
    doc.setLineWidth(0.2);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED_TEXT);
    doc.text(
      `Personal Discussion – Bank Credited Salaried  |  App No: ${valOrDash(data.appNo)}`,
      margin,
      pageHeight - 7.5,
    );
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - margin, pageHeight - 7.5, {
      align: 'right',
    });
  }

  const safeApp = (data.appNo || 'Draft').replace(/[^a-zA-Z0-9_-]+/g, '_');
  const safeName = (data.applicantName || 'Applicant')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .join('_')
    .replace(/[^a-zA-Z0-9_-]+/g, '');
  const filename = `PD_Report_${safeApp}${safeName ? `_${safeName}` : ''}.pdf`;

  doc.save(filename);
  return filename;
}
