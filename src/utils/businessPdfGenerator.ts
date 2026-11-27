import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { computeBusinessFinancials } from '../data/businessSampleData';
import { formatINR } from '../data/sampleData';
import type { BusinessPDFormData } from '../types/businessPdForm';

interface JsPDFWithAutoTable extends jsPDF {
  lastAutoTable?: { finalY: number };
}

const valOrDash = (v: string | undefined): string => {
  const trimmed = (v ?? '').trim();
  return trimmed.length > 0 ? trimmed : '—';
};

const NAVY: [number, number, number] = [15, 23, 42];
const COBALT: [number, number, number] = [29, 78, 216];
const SLATE_TEXT: [number, number, number] = [30, 41, 59];
const MUTED_TEXT: [number, number, number] = [100, 116, 139];
const SUBTLE_BG: [number, number, number] = [248, 250, 252];
const BORDER_COLOR: [number, number, number] = [226, 232, 240];

export function exportBusinessPDReportPdf(data: BusinessPDFormData): string {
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
        fontSize: 7.8,
        cellPadding: { top: 2.1, right: 2.6, bottom: 2.1, left: 2.6 },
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

  const addWideFieldTable = (items: [string, string][], labelWidth = 82) => {
    const rows = items.map(([label, value]) => [label, valOrDash(value)]);
    autoTable(doc, {
      startY: cursorY,
      margin: { left: margin, right: margin },
      body: rows,
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 7.8,
        cellPadding: { top: 2.2, right: 2.8, bottom: 2.2, left: 2.8 },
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

  const fin = computeBusinessFinancials(data);

  // Banner
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageWidth, 26, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(255, 255, 255);
  doc.text('Personal Discussion – Business PD', margin, 11.5);

  const generatedStamp = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  doc.text(`Application No: ${valOrDash(data.appNo)}  |  Branch: ${valOrDash(data.branch)}`, margin, 18.5);
  doc.text(`Generated: ${generatedStamp}`, pageWidth - margin, 18.5, { align: 'right' });

  doc.setFillColor(...COBALT);
  doc.rect(0, 26, pageWidth, 1.2, 'F');
  cursorY = 32;

  // 00. Overview
  addSectionHeading('00', 'Application Overview');
  addKeyValueGrid([
    ['Application No.', data.appNo],
    ['Applicant Name', data.applicantName],
    ['Branch', data.branch],
    ['Contact Number', data.contactNumber],
  ]);
  addWideFieldTable([['Business Address Visited', data.businessAddressVisited]], 54);

  // 01. Contacted Person Details
  addSectionHeading('01', 'Contacted Person Details');
  addKeyValueGrid([
    ['Age (in Years)', data.personMetAge],
    ['Qualification', data.personMetQualification],
    ['Gender', data.personMetGender],
    ['Original PAN Seen (Y/N)', data.originalPanSeen],
    ['Original UIDAI/Aadhar Seen (Y/N)', data.originalAadharSeen],
    ['Total Business Vintage (in Years)', data.totalBusinessVintage],
    ['Business Ownership Type (Prop/Partnership/LLP)', data.businessOwnershipType],
    ['Same address for last 3 years+', data.sameAddressLast3Years],
  ]);
  addWideFieldTable([
    ['If not, for how many years business is running at this address', data.yearsAtCurrentBusinessAddress],
    ['Previous Business Place Address', data.previousBusinessAddress],
    ['If not prop., name and contact details of other partners', data.otherPartnersDetails],
    ['Is it the only business place or there are other business also', data.onlyBusinessPlace],
    ['If other business places, address of other business place/godown', data.otherBusinessPlaceAddress],
  ]);

  // 02. Business Details
  addSectionHeading('02', 'Business Details');
  addWideFieldTable([
    ['Business Entity Name', data.businessEntityName],
    ['Does Business place have Name/Sign Board', data.hasSignBoard],
    ['Does Name/Sign Board have customer name and mobile number', data.signBoardHasCustomerDetails],
    ['Is there any other name and/or mobile number on name/sign board', data.signBoardHasOtherDetails],
    ['Nature Of Business', data.natureOfBusiness],
    ['Locality Of Business Premises', data.localityOfPremises],
    ['Ownership of Business Premises', data.ownershipOfPremises],
    ['Describe the Business Model in detail', data.businessModelDetail],
    ['No. of Employees', data.noOfEmployees],
    ['High and Low Season Months', data.highLowSeasonMonths],
    ['Machinery/Equipment used to run business', data.machineryEquipmentUsed],
  ]);

  addSubHeading('Business Activity Details');
  addWideFieldTable([
    ['No. of Customers observed during visit', data.customersObservedDuringVisit],
    ['How many Purchase/Sale Bills verified', data.billsVerifiedCount],
    ['Daily footfall of customers on Normal Day and Weekend', data.dailyFootfallNormalWeekend],
    ['Business Activity Level', data.businessActivityLevel],
    ['Average number of billings done per day (No. of Bills)', data.avgBillingsPerDay],
    ['Average value per bill (In Rs.)', data.avgValuePerBill],
    ['Average sale per day on normal working day and Weekend', data.avgSaleNormalWeekend],
    ['Proportion of revenue from repeat customers', data.repeatCustomersRevenueProp],
    ['How much % of business increases in high season', data.highSeasonIncreasePct],
    ['How much % of business decreases in lower season', data.lowSeasonDecreasePct],
    ['GST turnover as a % of Business turnover in last one year', data.gstTurnoverPct],
    ['Proportion of sales on credit (Value in %)', data.creditSalesPropPct],
    ['Credit period offered to customers for credit sales (Months)', data.customerCreditPeriodMonths],
    ['Proportion of purchases on credit (Value in %)', data.creditPurchasesPropPct],
    ['Credit period offered by suppliers for payment (Months)', data.supplierCreditPeriodMonths],
    ['Operational bank accounts (Personal savings & Current/OD limit)', data.operationalBankAccountsCount],
  ]);

  addSubHeading('Registration Details');
  const regRows = data.registrations
    .filter((r) => r.natureOfLicense.trim() || r.licenseNo.trim() || r.issuedBy.trim())
    .map((r) => [
      valOrDash(r.natureOfLicense),
      valOrDash(r.licenseNo),
      valOrDash(r.issuedOn),
      valOrDash(r.validTill),
      valOrDash(r.issuedBy),
    ]);
  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Nature Of License', 'License No', 'Issued On', 'Valid Till', 'Issued By']],
    body: regRows.length > 0 ? regRows : [['—', '—', '—', '—', '—']],
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 7.8, fontStyle: 'bold' },
    styles: { fontSize: 7.8, cellPadding: 2.1, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  addSubHeading('Employee Details');
  addWideFieldTable([
    ['Does Borrower have Helper/labor/employee on Salary/Wages details to be updated', data.hasSalaryWagesEmployees],
    ['No Of Permanent Employees', data.permanentEmployeesCount],
    ['No Of Contractual Employees (if any)', data.contractualEmployeesCount],
    ['No Of Family members supporting in business (if any)', data.familyMembersSupportingCount],
  ]);

  // 03. Other Details & Documents Verified
  addSectionHeading('03', 'Other Details & Documents Verified');
  addWideFieldTable([
    ['Is Borrower physically fit', data.isPhysicallyFit],
    ['If No, please specify', data.notPhysicallyFitDetails],
    ['How Much Money Did Borrower invest in Asset?', data.moneyInvestedInAsset],
    ['Share of non-cash payments (cards/wallets/UPI) in revenues', data.nonCashPaymentsShare],
    ['Average length of relationship with distributors/suppliers (Years)', data.avgDistributorRelationshipYears],
    ['Number of top-suppliers contributing to 70% of overall purchase', data.topSuppliers70PctCount],
    ['Average years of experience of employees in current job role (Years)', data.avgEmployeeExperienceYears],
    ['For how many years are you residing in the same location?', data.residingSameLocationYears],
    ['Is your native place the same as the location of your operations?', data.nativePlaceSameAsOps],
    ['If no, from how many years are you staying at location of operations?', data.stayingAtOpsLocationYears],
    ['Has the customer given any personal guarantee for someone?', data.personalGuaranteeGiven],
    ['Are there any dependent family members above 50 yrs of age?', data.dependentsAbove50],
    ['Are there any critical medical history of customer or family members?', data.criticalMedicalHistory],
    ['Do you own any 2-wheeler vehicle?', data.ownsTwoWheeler],
    ['Do you own any 4-wheeler vehicle?', data.ownsFourWheeler],
    ['What is the mobile type that you are using?', data.mobileTypeUsed],
    ['Since when are you using this phone?', data.usingPhoneSince],
    ['Social media platforms used', data.socialMediaPlatforms],
    ['Other interests', data.otherInterests],
    ['What Are Assets Invested in Business and seen during PD?', data.businessAssetsSeenDuringPd],
    ['Utility bills verification (electricity/gas consumption alignment)', data.utilityBillsVerification],
    ['Family history for Alcohol, Frivolous Spending, Highly Leveraged, Unorganized Loans?', data.adverseFamilyHistory],
    ['If borrower is above 50 yrs, alternate/successor supporting business', data.successorAbove50Details],
  ]);

  addSubHeading('Documents Verified at Business Premises');
  const docRows = data.documentsVerified
    .filter((d) => d.documentName.trim() || d.documentType.trim())
    .map((d) => [valOrDash(d.documentName), valOrDash(d.documentType)]);
  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Document Name', 'Document Type']],
    body: docRows.length > 0 ? docRows : [['—', '—']],
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 7.8, fontStyle: 'bold' },
    styles: { fontSize: 7.8, cellPadding: 2.1, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
    columnStyles: { 0: { cellWidth: 56 } },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  // 04. Financial Details
  addSectionHeading('04', 'Financial Details');
  addSubHeading('Business Income');
  const bIncRows = data.businessIncomes
    .filter((r) => r.activityName.trim() || r.dailyAmount.trim() || r.monthlyAmount.trim())
    .map((r) => [valOrDash(r.activityName), valOrDash(r.dailyAmount), valOrDash(r.monthlyAmount)]);
  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Activities / Product / Job works Name', 'Daily (Rs 0.00)', 'Monthly (Rs 0.00)']],
    body: bIncRows.length > 0 ? bIncRows : [['—', '—', '—']],
    foot:
      fin.monthlyBusinessIncome > 0
        ? [['Total Monthly Business Income', '', formatINR(fin.monthlyBusinessIncome)]]
        : undefined,
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 7.8, fontStyle: 'bold' },
    footStyles: { fillColor: SUBTLE_BG, textColor: NAVY, fontSize: 7.8, fontStyle: 'bold' },
    styles: { fontSize: 7.8, cellPadding: 2.1, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  addSubHeading('Business Expenses');
  const bExpRows = data.businessExpenses
    .filter((r) => r.expenseName.trim() || r.dailyAmount.trim() || r.monthlyAmount.trim())
    .map((r) => [valOrDash(r.expenseName), valOrDash(r.dailyAmount), valOrDash(r.monthlyAmount)]);
  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Expenses', 'Daily (Rs 0.00)', 'Monthly (Rs 0.00)']],
    body: bExpRows.length > 0 ? bExpRows : [['—', '—', '—']],
    foot:
      fin.monthlyBusinessExpense > 0
        ? [['Total Monthly Business Expenses', '', formatINR(fin.monthlyBusinessExpense)]]
        : undefined,
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 7.8, fontStyle: 'bold' },
    footStyles: { fillColor: SUBTLE_BG, textColor: NAVY, fontSize: 7.8, fontStyle: 'bold' },
    styles: { fontSize: 7.8, cellPadding: 2.1, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  addSubHeading('Additional Income');
  const addIncRows = data.additionalIncomes
    .filter((r) => r.incomeType.trim() || r.verifiedThrough.trim() || r.monthlyAmount.trim())
    .map((r) => [valOrDash(r.incomeType), valOrDash(r.verifiedThrough), valOrDash(r.monthlyAmount)]);
  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Type Of Income', 'Verified Through', 'Monthly (Rs)']],
    body: addIncRows.length > 0 ? addIncRows : [['—', '—', '—']],
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 7.8, fontStyle: 'bold' },
    styles: { fontSize: 7.8, cellPadding: 2.1, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  addSubHeading('Co-Applicant Income Clubbed');
  const coIncRows = data.coAppClubbedIncomes
    .filter((r) => r.name.trim() || r.source.trim() || r.monthlyAmount.trim())
    .map((r) => [
      valOrDash(r.name),
      valOrDash(r.relation),
      valOrDash(r.source),
      valOrDash(r.verifiedThrough),
      valOrDash(r.monthlyAmount),
    ]);
  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Name', 'Relation', 'Source', 'Verified Through', 'Monthly (Rs.)']],
    body: coIncRows.length > 0 ? coIncRows : [['—', '—', '—', '—', '—']],
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 7.8, fontStyle: 'bold' },
    styles: { fontSize: 7.8, cellPadding: 2.1, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  addSubHeading('Household Expenses');
  const hhRows = data.householdExpenses
    .filter((r) => r.expenseName.trim() || r.monthlyAmount.trim())
    .map((r) => [valOrDash(r.expenseName), valOrDash(r.monthlyAmount)]);
  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Expenses', 'Monthly Amount (Rs.)']],
    body: hhRows.length > 0 ? hhRows : [['—', '—']],
    foot:
      fin.monthlyHouseholdExpense > 0
        ? [['Total Monthly Household Expenses', formatINR(fin.monthlyHouseholdExpense)]]
        : undefined,
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 7.8, fontStyle: 'bold' },
    footStyles: { fillColor: SUBTLE_BG, textColor: NAVY, fontSize: 7.8, fontStyle: 'bold' },
    styles: { fontSize: 7.8, cellPadding: 2.1, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  addSubHeading('Existing Loan Details Not Reflecting in Bureau Report / Banking');
  const bLoanRows = data.existingLoans
    .filter((r) => r.sourceName.trim() || r.amountTaken.trim() || r.emiAmount.trim())
    .map((r) => [
      valOrDash(r.sourceName),
      valOrDash(r.amountTaken),
      valOrDash(r.frequency),
      valOrDash(r.emiAmount),
      valOrDash(r.tenure),
      valOrDash(r.loanBalance),
      valOrDash(r.modeOfPayment),
      valOrDash(r.comment),
    ]);
  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [
      [
        'Source',
        'Amt Taken',
        'Frequency',
        'EMI Amt',
        'Tenure',
        'Balance',
        'Mode',
        'Comment',
      ],
    ],
    body: bLoanRows.length > 0 ? bLoanRows : [['—', '—', '—', '—', '—', '—', '—', '—']],
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 7.2, fontStyle: 'bold' },
    styles: { fontSize: 7.2, cellPadding: 1.9, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  // 05. Asset Details & Business References
  addSectionHeading('05', 'Asset Details & Business References');
  addSubHeading('Personal Assets, Household & Family Assets');
  const assetRows = data.personalAssets
    .filter((r) => r.assetName.trim() || r.expectedValue.trim())
    .map((r) => [valOrDash(r.assetName), valOrDash(r.expectedValue)]);
  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Asset Name', 'Expected Current Value (Rs.)']],
    body: assetRows.length > 0 ? assetRows : [['—', '—']],
    foot:
      fin.totalPersonalAssets > 0
        ? [['Total Expected Value', formatINR(fin.totalPersonalAssets)]]
        : undefined,
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 7.8, fontStyle: 'bold' },
    footStyles: { fillColor: SUBTLE_BG, textColor: NAVY, fontSize: 7.8, fontStyle: 'bold' },
    styles: { fontSize: 7.8, cellPadding: 2.1, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  addSubHeading('Business References');
  const refRows = data.businessReferences
    .filter((r) => r.name.trim() || r.contactNo.trim() || r.overallFeedback.trim())
    .map((r) => [
      valOrDash(r.name),
      valOrDash(r.relation),
      valOrDash(r.contactNo),
      valOrDash(r.overallFeedback),
    ]);
  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Name', 'Relation (Supplier/Customer)', 'Contact No', 'Overall Feedback from Reference']],
    body: refRows.length > 0 ? refRows : [['—', '—', '—', '—']],
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 7.8, fontStyle: 'bold' },
    styles: { fontSize: 7.8, cellPadding: 2.1, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  // 06. Property Details & TPC
  addSectionHeading('06', 'Property Details & TPC');
  addKeyValueGrid([
    ['Property Identified', data.propertyIdentified],
    ['End use of Loan', data.endUseOfLoan],
  ]);
  addWideFieldTable([['Property Address', data.propertyAddress]], 48);

  addSubHeading('Property Cost (Rs.)');
  addKeyValueGrid([
    ['Agreement/Sale Deed/Estimate Value', data.agreementSaleDeedValue],
    ['Stamp Duty + Registration Cost', data.stampDutyRegistrationCost],
    ['Repair & Renovation Agreement', data.repairRenovationAgreement],
    ['Total Cost of Purchase/Construction', data.totalCostOfPurchaseConstruction],
    ['Loan Applied', data.loanApplied],
    ['Remaining OCR', data.remainingOcr],
  ]);

  addSubHeading('OCR Source Details');
  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['OCR Source Details', 'OCR Amount (Rs.)']],
    body: [
      ['Bank Balance + FD', valOrDash(data.ocrBankBalanceFd)],
      ['Mutual Funds', valOrDash(data.ocrMutualFunds)],
      ['EPFO/ NPS Balance', valOrDash(data.ocrEpfoNps)],
      ['Family Support from Father and/or mother', valOrDash(data.ocrFamilySupport)],
      [
        data.ocrAnyOtherLabel.trim()
          ? `Any Other: ${data.ocrAnyOtherLabel.trim()}`
          : 'Any Other (please specify)',
        valOrDash(data.ocrAnyOtherAmount),
      ],
    ],
    foot: [['Total', fin.ocrTotal > 0 ? formatINR(fin.ocrTotal) : '—']],
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 7.8, fontStyle: 'bold' },
    footStyles: { fillColor: SUBTLE_BG, textColor: NAVY, fontSize: 7.8, fontStyle: 'bold' },
    styles: { fontSize: 7.8, cellPadding: 2.1, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  addSubHeading('Third Party Confirmation (TPC) / Neighbour Check');
  const tpcRows = data.tpcChecks
    .filter((r) => r.nameAddressContact.trim() || r.confirmingStatus || r.overallRemarks.trim())
    .map((r) => [
      valOrDash(r.nameAddressContact),
      valOrDash(r.confirmingStatus),
      valOrDash(r.overallRemarks),
    ]);
  autoTable(doc, {
    startY: cursorY,
    margin: { left: margin, right: margin },
    head: [['Name and Address / Contact No.', 'Confirming Status', 'Overall Remarks']],
    body: tpcRows.length > 0 ? tpcRows : [['—', '—', '—']],
    theme: 'grid',
    headStyles: { fillColor: NAVY, textColor: 255, fontSize: 7.8, fontStyle: 'bold' },
    styles: { fontSize: 7.8, cellPadding: 2.1, textColor: SLATE_TEXT, lineColor: BORDER_COLOR, lineWidth: 0.2 },
  });
  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 5;

  // 07. Final PD Status
  addSectionHeading('07', 'Final PD Status');
  addKeyValueGrid([
    ['PD Decision', data.pdDecision],
    ['Distance Branch', data.distanceBranch],
    ['Name of The PD Officer', data.pdOfficerName],
    ['Employee Code', data.employeeCode],
    ['Designation of PD Officer', data.pdOfficerDesignation],
    ['Date of PD', data.dateOfPd],
    ['Total Time Spent at business place', data.totalTimeSpent],
    ['', ''],
  ]);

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
      `Personal Discussion – Business PD  |  App No: ${valOrDash(data.appNo)}`,
      margin,
      pageHeight - 7.5,
    );
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - margin, pageHeight - 7.5, {
      align: 'right',
    });
  }

  const safeApp = (data.appNo || 'Draft').replace(/[^a-zA-Z0-9_-]+/g, '_');
  const safeName = (data.applicantName || 'Business')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .join('_')
    .replace(/[^a-zA-Z0-9_-]+/g, '');
  const filename = `Business_PD_Report_${safeApp}${safeName ? `_${safeName}` : ''}.pdf`;

  doc.save(filename);
  return filename;
}
