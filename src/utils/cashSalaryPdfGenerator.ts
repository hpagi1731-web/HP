import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { CashSalaryFormData } from '../types/cashSalaryForm';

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

export function exportCashSalaryReportPdf(data: CashSalaryFormData): string {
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

  const addWideFieldTable = (items: [string, string][], labelWidth = 66) => {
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
  doc.text('Cash Salary Verification Report', margin, 11.5);

  const generatedStamp = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  doc.text(
    `Application No: ${valOrDash(data.appNo)}  |  Branch: ${valOrDash(data.branch)}`,
    margin,
    18.5,
  );
  doc.text(`Generated: ${generatedStamp}`, pageWidth - margin, 18.5, { align: 'right' });

  doc.setFillColor(...COBALT);
  doc.rect(0, 26, pageWidth, 1.2, 'F');
  cursorY = 32;

  // 00. Visit & Application Overview
  addSectionHeading('00', 'Visit & Application Overview');
  addKeyValueGrid([
    ['Application No.', data.appNo],
    ['Branch', data.branch],
    ['Date of Visit', data.dateOfVisit],
    ['Time of Visit', data.timeOfVisit],
  ]);
  addWideFieldTable([['Applicant Name', data.applicantName]], 46);

  // 01. Employer & Office Premises
  addSectionHeading('01', 'Employer & Office Premises');
  addWideFieldTable(
    [
      ['Name of the Employer', data.employerName],
      ['Nature of Business of Employer', data.natureOfBusiness],
      ['Product/Services Provided by Employer', data.productsServicesProvided],
      ['Employer Address', data.employerAddress],
      ['Prominent Landmark', data.prominentLandmark],
    ],
    64,
  );
  addKeyValueGrid([
    ['Employer Business at same place (in Years)', data.employerVintageSamePlace],
    ['Employer Telephone No.', data.employerTelephoneNo],
    ['Employer Address Confirmed', data.employerAddressConfirmed],
    ['Locality of Office', data.localityOfOffice],
    ['Type of Office', data.typeOfOffice],
    ['Approx Area of the Office (Sq.ft.)', data.approxOfficeAreaSqFt],
  ]);

  // 02. Official Met & Business Activity
  addSectionHeading('02', 'Official Met & Business Activity');
  addKeyValueGrid([
    ['Name of the Official Met', data.officialMetName],
    ['Designation of the Official Met', data.officialMetDesignation],
    ['Direct No of Official', data.officialDirectNo],
    ['Mobile No of Official', data.officialMobileNo],
    ['Visiting Card Obtained', data.visitingCardObtained],
    ['Business Activity Level', data.businessActivityLevel],
    ['No. of Employee sighted in premises', data.employeesSightedCount],
    ['No. of Clients / customers sighted', data.clientsSightedCount],
  ]);
  addWideFieldTable(
    [['Any Online Presence of Employer (YouTube/Insta/Google etc.)', data.employerOnlinePresence]],
    76,
  );

  // 03. Applicant / Employee Details
  addSectionHeading('03', 'Applicant / Employee Details');
  addKeyValueGrid([
    ['Designation', data.designation],
    ['Department', data.department],
    ["Applicant's Grade", data.applicantGrade],
    ['Salary Drawn', data.salaryDrawn],
    ['Date of joining', data.dateOfJoining],
    ['Years of Service completed', data.yearsOfServiceCompleted],
    ['Type of Job', data.typeOfJob],
    ['Nature of Job', data.natureOfJob],
    ['Attendance records Found', data.attendanceRecordsFound],
    ['Salary records Maintained', data.salaryRecordsMaintained],
    ['If Yes, Salary as per Records verified (Rs.)', data.salaryAsPerRecordsVerified],
    ['Salary records Maintained since', data.salaryRecordsMaintainedSince],
  ]);
  addWideFieldTable(
    [
      ['PF A/c. Number of applicant (if Any)', data.pfAccountNumber],
      [
        'Salary records Maintained in the form of',
        data.salaryRecordFormats.length > 0
          ? data.salaryRecordFormats.join(', ')
          : '',
      ],
    ],
    66,
  );

  // 04. Employment Verification & Sign-off
  addSectionHeading('04', 'Employment Verification & Sign-off');
  addKeyValueGrid([
    ['Employment Verification', data.employmentVerification],
    ['Name of the Verifier', data.verifierName],
  ]);
  addWideFieldTable([['Comments', data.comments]], 38);

  // Signature Block
  ensureSpace(24);
  const sigTop = cursorY + 8;
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.3);
  doc.line(margin, sigTop + 10, margin + 70, sigTop + 10);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...NAVY);
  doc.text('Signature of the Verifier', margin, sigTop + 14.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...MUTED_TEXT);
  doc.text(valOrDash(data.verifierSignature || data.verifierName), margin, sigTop + 18.5);

  // Page Footer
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
      `Cash Salary Verification  |  App No: ${valOrDash(data.appNo)}`,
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
  const filename = `Cash_Salary_Verification_${safeApp}${safeName ? `_${safeName}` : ''}.pdf`;

  doc.save(filename);
  return filename;
}
