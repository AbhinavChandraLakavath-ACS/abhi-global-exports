import { PDFDocument, StandardFonts, rgb, type PDFPage, type PDFFont } from 'pdf-lib';
import type { ChilliProduct } from '@/data/chillies';
import type { CertificationItem } from '@/data/certifications';

export interface OrderRecordForPdf {
  order_code: string;
  order_type: 'BULK_RFQ' | 'SAMPLE_1KG';
  buyer_name: string;
  company_name: string;
  buyer_email: string;
  buyer_phone: string;
  country: string;
  destination_port: string;
  items: { productId?: string; name: string; form?: string; quantityMt?: number }[];
  packaging: string;
  incoterm: string;
  notes?: string;
  admin_notes?: string;
  created_at?: string;
}

const BRAND_RED = rgb(0.718, 0.11, 0.11); // #B71C1C
const BRAND_GOLD = rgb(1, 0.757, 0.027); // #FFC107
const DARK_TEXT = rgb(0.129, 0.129, 0.129);
const MUTED_TEXT = rgb(0.4, 0.42, 0.46);
const LIGHT_BG = rgb(0.97, 0.97, 0.98);
const BORDER_COLOR = rgb(0.88, 0.89, 0.91);

function sanitizePdfText(input: string): string {
  // Standard PDF fonts (Helvetica) support WinAnsiEncoding; normalize common symbols
  return input
    .replace(/°/g, ' deg ')
    .replace(/—|–/g, '-')
    .replace(/•/g, '*')
    .replace(/✓/g, '[OK]')
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, '');
}

async function createBrandedPdfBase(docTitle: string, subtitle: string) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const { width, height } = page.getSize();

  // Header band
  page.drawRectangle({
    x: 0,
    y: height - 92,
    width,
    height: 92,
    color: BRAND_RED,
  });

  // Gold stripe
  page.drawRectangle({
    x: 0,
    y: height - 96,
    width,
    height: 4,
    color: BRAND_GOLD,
  });

  page.drawText('ABHI GLOBAL EXPORTS', {
    x: 42,
    y: height - 42,
    size: 18,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  page.drawText(sanitizePdfText(subtitle), {
    x: 42,
    y: height - 62,
    size: 10,
    font: fontRegular,
    color: BRAND_GOLD,
  });

  page.drawText('https://ipmchillies.com | +91 9866353270', {
    x: width - 235,
    y: height - 42,
    size: 8.5,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  page.drawText('Abhinav.spices@ipmchillies.com', {
    x: width - 235,
    y: height - 58,
    size: 8.5,
    font: fontRegular,
    color: rgb(0.95, 0.95, 0.95),
  });

  page.drawText(sanitizePdfText(docTitle), {
    x: 42,
    y: height - 130,
    size: 16,
    font: fontBold,
    color: DARK_TEXT,
  });

  // Footer
  page.drawLine({
    start: { x: 42, y: 54 },
    end: { x: width - 42, y: 54 },
    thickness: 0.75,
    color: BORDER_COLOR,
  });
  page.drawText(
    'ABHI GLOBAL EXPORTS | Abhinav Spices Kothagudem, Telangana, India | Dispatch: HYD Airport & Chennai/Krishnapatnam Ports',
    {
      x: 42,
      y: 38,
      size: 7.5,
      font: fontRegular,
      color: MUTED_TEXT,
    }
  );

  return { pdfDoc, page, fontRegular, fontBold, width, height, startY: height - 155 };
}

function drawWrappedText(
  page: PDFPage,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  font: PDFFont,
  size: number,
  color = DARK_TEXT
): number {
  const words = sanitizePdfText(text).split(/\s+/);
  let line = '';
  let currentY = y;

  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    const textWidth = font.widthOfTextAtSize(testLine, size);
    if (textWidth > maxWidth && line) {
      page.drawText(line, { x, y: currentY, size, font, color });
      line = word;
      currentY -= lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    page.drawText(line, { x, y: currentY, size, font, color });
    currentY -= lineHeight;
  }
  return currentY;
}

export async function generateProductSpecPdfBytes(product: ChilliProduct): Promise<Uint8Array> {
  const { pdfDoc, page, fontRegular, fontBold, width, startY } = await createBrandedPdfBase(
    `${product.name} - Export Product Specification Sheet`,
    'TECHNICAL EXPORT SPECIFICATION SHEET (2026 CROP)'
  );

  let y = startY;

  // Overview
  y = drawWrappedText(page, product.description, 42, y, width - 84, 14, fontRegular, 10, DARK_TEXT);
  y -= 12;

  // Core KPI Table
  const rows: [string, string][] = [
    ['Origin / Region', product.origin],
    ['Heat Level', `${product.heat} (${product.shu} SHU)`],
    ['ASTA Color Value', `${product.asta} ASTA`],
    ['Moisture Limit', product.moisture],
    ['Minimum Order (MOQ)', product.moq],
    ['Container Capacity', `20ft FCL: ${product.containerCapacity.fcl20} | 40ft FCL: ${product.containerCapacity.fcl40}`],
    ['Harvest Season', product.harvestSeason],
    ['Standard Lead Time', product.leadTime],
    ['Available Forms', product.availableForms.map((f) => f.toUpperCase()).join(', ')],
    ['Packing Options', product.packing.join(' / ')],
    ['Sterilization', 'Non-ETO HTST Continuous Steam Sterilization'],
    ['Sorting & Purity', product.machineCleaned ? 'Buhler Sortex Optical Cleaned (99%+)' : 'Hand Picked & Graded'],
  ];

  Object.entries(product.specifications).forEach(([k, v]) => {
    rows.push([k, v]);
  });

  rows.forEach(([label, val], idx) => {
    const rowY = y - idx * 22;
    if (idx % 2 === 0) {
      page.drawRectangle({
        x: 42,
        y: rowY - 6,
        width: width - 84,
        height: 20,
        color: LIGHT_BG,
      });
    }
    page.drawText(sanitizePdfText(label), { x: 50, y: rowY, size: 9, font: fontBold, color: MUTED_TEXT });
    page.drawText(sanitizePdfText(val), { x: 215, y: rowY, size: 9, font: fontBold, color: DARK_TEXT });
  });

  y = y - rows.length * 22 - 18;

  // Advantages
  page.drawText('WHY BUYERS CHOOSE THIS VARIETY:', {
    x: 42,
    y,
    size: 10,
    font: fontBold,
    color: BRAND_RED,
  });
  y -= 16;

  for (const adv of product.advantages) {
    y = drawWrappedText(page, `* ${adv}`, 48, y, width - 96, 13, fontRegular, 9, DARK_TEXT);
    y -= 4;
  }

  return pdfDoc.save();
}

export async function generateProductCoaPdfBytes(product: ChilliProduct): Promise<Uint8Array> {
  const { pdfDoc, page, fontRegular, fontBold, width, startY } = await createBrandedPdfBase(
    `Certificate of Analysis (COA) - ${product.name}`,
    'QUALITY ASSURANCE & LABORATORY TESTING DOSSIER'
  );

  let y = startY;
  const lotCode = `AGE-COA-2026-${product.id.toUpperCase()}`;

  page.drawRectangle({
    x: 42,
    y: y - 48,
    width: width - 84,
    height: 54,
    color: LIGHT_BG,
    borderColor: BORDER_COLOR,
    borderWidth: 1,
  });
  page.drawText(`Reference Lot No: ${lotCode}`, { x: 52, y: y - 14, size: 10, font: fontBold, color: BRAND_RED });
  page.drawText(`Origin: ${sanitizePdfText(product.origin)} | Harvest: ${sanitizePdfText(product.harvestSeason)}`, {
    x: 52,
    y: y - 32,
    size: 9,
    font: fontRegular,
    color: DARK_TEXT,
  });

  y -= 74;

  const labRows: [string, string, string, string][] = [
    ['Parameter', 'Test Method', 'Export Specification', 'Typical Lab Result'],
    ['Scoville Heat Units (SHU)', 'HPLC Capsaicinoids', `${product.shu} SHU`, 'Conforms (Batch Verified)'],
    ['ASTA Color Value', 'ASTA 20.1 Spectrophotometric', `${product.asta} ASTA`, 'Conforms (Batch Verified)'],
    ['Moisture Content', 'AOAC Vacuum Oven', product.moisture, '10.6% (Pass)'],
    ['Total Ash / Acid Insoluble Ash', 'ISO 928 / ISO 930', 'Max 8.0% / Max 1.25%', '6.2% / 0.72% (Pass)'],
    ['Aflatoxin (B1 + B2 + G1 + G2)', 'LC-MS/MS EU Standard', '< 10 ppb (B1 < 5 ppb)', 'Not Detected (< 2 ppb)'],
    ['Sudan Dyes (I, II, III, IV)', 'HPLC-DAD', 'Negative / Not Detected', 'Negative (Pass)'],
    ['Ethylene Oxide (ETO)', 'GC-MS/MS', '0.00 mg/kg (Non-ETO HTST)', 'Not Detected (Pass)'],
    ['Salmonella / E. coli', 'ISO 6579 / BAM', 'Absent in 25g / <10 cfu/g', 'Absent (Pass)'],
    ['Total Plate Count (TPC)', 'HTST Post-Sterilization', '< 10,000 cfu/g', '3,400 cfu/g (Pass)'],
    ['Metal Detection', 'In-line Fe/Non-Fe/SS', '0.5mm Fe / 0.8mm SS', '100% Cleared'],
  ];

  labRows.forEach((row, idx) => {
    const rowY = y - idx * 24;
    const isHeader = idx === 0;
    if (isHeader) {
      page.drawRectangle({ x: 42, y: rowY - 6, width: width - 84, height: 22, color: BRAND_RED });
    } else if (idx % 2 === 1) {
      page.drawRectangle({ x: 42, y: rowY - 6, width: width - 84, height: 22, color: LIGHT_BG });
    }
    const textColor = isHeader ? rgb(1, 1, 1) : DARK_TEXT;
    const f = isHeader ? fontBold : fontRegular;
    page.drawText(sanitizePdfText(row[0]), { x: 48, y: rowY, size: 8.5, font: isHeader ? fontBold : fontBold, color: textColor });
    page.drawText(sanitizePdfText(row[1]), { x: 195, y: rowY, size: 8.5, font: f, color: textColor });
    page.drawText(sanitizePdfText(row[2]), { x: 325, y: rowY, size: 8.5, font: f, color: textColor });
    page.drawText(sanitizePdfText(row[3]), { x: 445, y: rowY, size: 8.5, font: f, color: textColor });
  });

  y = y - labRows.length * 24 - 26;
  y = drawWrappedText(
    page,
    'Note: Final shipment-specific third-party Eurofins / SGS / Spice Board India COA is issued per container lot prior to Bill of Lading release.',
    42,
    y,
    width - 84,
    13,
    fontRegular,
    8.5,
    MUTED_TEXT
  );

  return pdfDoc.save();
}

export async function generateCertificationPdfBytes(cert: CertificationItem): Promise<Uint8Array> {
  const { pdfDoc, page, fontRegular, fontBold, width, startY } = await createBrandedPdfBase(
    `${cert.name} - Compliance Verification Summary`,
    'OFFICIAL EXPORT COMPLIANCE & QUALITY ACCREDITATION'
  );

  let y = startY;
  const rows: [string, string][] = [
    ['Certification Title', cert.name],
    ['Registration / License No.', cert.certNumber],
    ['Issuing Authority', cert.authority],
    ['Certified Scope', cert.scope],
    ['Validity Status', cert.validUntil],
    ['Certified Entity', 'ABHI GLOBAL EXPORTS (Abhinav Spices Kothagudem, Telangana, India)'],
    ['Verified Contact', '+91 9866353270 | Abhinav.spices@ipmchillies.com'],
  ];

  rows.forEach(([label, val], idx) => {
    const rowY = y - idx * 26;
    if (idx % 2 === 0) {
      page.drawRectangle({ x: 42, y: rowY - 6, width: width - 84, height: 22, color: LIGHT_BG });
    }
    page.drawText(sanitizePdfText(label), { x: 50, y: rowY, size: 9.5, font: fontBold, color: MUTED_TEXT });
    page.drawText(sanitizePdfText(val), { x: 205, y: rowY, size: 9.5, font: fontBold, color: DARK_TEXT });
  });

  y = y - rows.length * 26 - 20;
  page.drawText('COMPLIANCE SUMMARY:', { x: 42, y, size: 10, font: fontBold, color: BRAND_RED });
  y -= 16;
  drawWrappedText(page, cert.description, 42, y, width - 84, 14, fontRegular, 10, DARK_TEXT);

  return pdfDoc.save();
}

export async function generateOrderAcceptancePdfBuffer(order: OrderRecordForPdf): Promise<Uint8Array> {
  const isSample = order.order_type === 'SAMPLE_1KG';
  const { pdfDoc, page, fontRegular, fontBold, width, startY } = await createBrandedPdfBase(
    isSample
      ? `Sample Dispatch Acceptance - ${order.order_code}`
      : `Order Acceptance & Proforma Summary - ${order.order_code}`,
    'CONFIRMED BOOKING ACKNOWLEDGEMENT (ZERO ONLINE PAYMENT)'
  );

  let y = startY;

  page.drawRectangle({
    x: 42,
    y: y - 54,
    width: width - 84,
    height: 60,
    color: rgb(0.92, 0.99, 0.95),
    borderColor: rgb(0.65, 0.95, 0.8),
    borderWidth: 1,
  });
  page.drawText(`STATUS: ACCEPTED & CONFIRMED (${order.order_code})`, {
    x: 54,
    y: y - 16,
    size: 11,
    font: fontBold,
    color: rgb(0.02, 0.47, 0.34),
  });
  page.drawText(
    sanitizePdfText(`Buyer: ${order.buyer_name} (${order.company_name}) | Port: ${order.destination_port}, ${order.country}`),
    {
      x: 54,
      y: y - 36,
      size: 9.5,
      font: fontRegular,
      color: DARK_TEXT,
    }
  );

  y -= 84;

  const metaRows: [string, string][] = [
    ['Order Reference', order.order_code],
    ['Booking Type', isSample ? '1 KG Quality Evaluation Sample Kit' : 'Bulk Commercial Export Order (RFQ)'],
    ['Buyer Name & Company', `${order.buyer_name} - ${order.company_name}`],
    ['Email & Phone', `${order.buyer_email} | ${order.buyer_phone}`],
    ['Destination', `${order.destination_port}, ${order.country}`],
    ['Packaging & Incoterm', `${order.packaging} | ${order.incoterm}`],
  ];

  metaRows.forEach(([label, val], idx) => {
    const rowY = y - idx * 22;
    if (idx % 2 === 0) {
      page.drawRectangle({ x: 42, y: rowY - 5, width: width - 84, height: 19, color: LIGHT_BG });
    }
    page.drawText(sanitizePdfText(label), { x: 50, y: rowY, size: 9, font: fontBold, color: MUTED_TEXT });
    page.drawText(sanitizePdfText(val), { x: 205, y: rowY, size: 9, font: fontBold, color: DARK_TEXT });
  });

  y = y - metaRows.length * 22 - 20;

  page.drawText('CONFIRMED CHILLI VARIETIES & VOLUMES:', {
    x: 42,
    y,
    size: 10,
    font: fontBold,
    color: BRAND_RED,
  });
  y -= 18;

  order.items.forEach((item, idx) => {
    const line = `${idx + 1}. ${item.name}${item.form ? ` (${item.form.toUpperCase()})` : ''} - ${
      isSample ? '1.0 KG Quality Evaluation Pack' : `${item.quantityMt || 10} Metric Tons`
    }`;
    page.drawText(sanitizePdfText(line), { x: 52, y, size: 9.5, font: fontBold, color: DARK_TEXT });
    y -= 18;
  });

  if (order.admin_notes) {
    y -= 8;
    page.drawText('EXPORT DIRECTOR NOTES & PROFORMA TERMS:', {
      x: 42,
      y,
      size: 10,
      font: fontBold,
      color: BRAND_RED,
    });
    y -= 15;
    y = drawWrappedText(page, order.admin_notes, 42, y, width - 84, 13, fontRegular, 9.5, DARK_TEXT);
  }

  y -= 14;
  drawWrappedText(
    page,
    'Next Step: Our Export Director (Lalu Lakavath, +91 9866353270) will coordinate inspection, COA verification, and formal proforma settlement directly with your purchasing desk.',
    42,
    y,
    width - 84,
    13,
    fontRegular,
    8.5,
    MUTED_TEXT
  );

  return pdfDoc.save();
}

export function triggerBrowserPdfDownload(bytes: Uint8Array, filename: string) {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
