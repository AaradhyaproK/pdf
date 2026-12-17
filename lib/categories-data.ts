import type { Metadata } from 'next';
import { normalizeTitle } from './seo-title';

export interface CategoryToolItem {
  name: string;
  slug: string;
  description: string;
  isPopular?: boolean;
  badge?: string;
  iconName?: string;
}

export interface CategorySubgroup {
  title: string;
  description: string;
  tools: CategoryToolItem[];
}

export interface CategoryLinkItem {
  name: string;
  slug: string;
  desc: string;
}

export interface CategoryConfig {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  subgroups: CategorySubgroup[];
  popularTools: CategoryToolItem[];
  faqs: Array<{ question: string; answer: string }>;
  relatedCategories: CategoryLinkItem[];
  keywords?: string[];
}

export const CATEGORY_REGISTRY: Record<string, CategoryConfig> = {
  'pdf-tools': {
    slug: 'pdf-tools',
    title: 'Online PDF Tools: Merge, Split, Compress & Edit PDF Files',
    metaTitle: 'Online PDF Tools: Merge, Split & Compress | FileZenith',
    metaDescription: 'Compress PDFs to 100KB or 200KB, merge documents, split pages, extract tables to Excel, OCR scans, and mask Aadhaar locally in your browser.',
    h1: 'Browser PDF Tools & Document Converters',
    intro: 'Organize, compress, convert, and edit PDF files locally in your browser using WebAssembly and PDF-Lib. Routine PDF jobs stay on your device with no file upload queues or account wall.',
    subgroups: [
      {
        title: 'PDF Compression & Target-KB Presets',
        description: 'Reduce PDF byte size for scholarship portals, job applications, admissions, and email caps.',
        tools: [
          { name: 'Compress PDF', slug: '/pdf/compress', description: 'Shrink multi-page PDFs with custom byte targets including 300KB, 500KB, and 1MB.', isPopular: true, badge: 'Custom Target', iconName: 'Minimize2' },
          { name: 'Compress PDF to 100KB', slug: '/pdf/compress-to-100kb', description: 'Tight 100KB compressor tuned for strict scholarship, state PSC, and certificate upload slots.', isPopular: true, badge: '100KB Limit', iconName: 'Minimize2' },
          { name: 'Compress PDF to 200KB', slug: '/pdf/compress-to-200kb', description: 'Target 200KB compressor for college admissions, KYC forms, and recruitment portals.', isPopular: true, badge: '200KB Limit', iconName: 'Minimize2' },
        ],
      },
      {
        title: 'PDF Merging & Page Organization',
        description: 'Combine marksheets, split page ranges, rotate sideways scans, and reorder multi-page files.',
        tools: [
          { name: 'Merge PDF Files', slug: '/pdf/merge', description: 'Combine multiple PDF documents in exact order inside browser memory.', isPopular: true, badge: 'Merge', iconName: 'Combine' },
          { name: 'Combine Marksheets (<500KB)', slug: '/pdf/combine-marksheets', description: 'Merge 10th, 12th, and degree certificates onto uniform A4 pages under 500KB.', isPopular: true, badge: 'Admission', iconName: 'GraduationCap' },
          { name: 'Split PDF Pages', slug: '/pdf/split', description: 'Extract specific page ranges or split every page into separate PDF files.', isPopular: true, badge: 'Split', iconName: 'Split' },
          { name: 'Organize PDF Pages', slug: '/pdf/organize', description: 'Drag to reorder, rotate 90°/180°, or delete unwanted pages before saving.', iconName: 'Grid' },
        ],
      },
      {
        title: 'Document & Office Conversions',
        description: 'Move between PDF, Word DOCX, Excel XLSX, JPG/PNG images, HTML, and Kindle AZW3.',
        tools: [
          { name: 'PDF to Excel (XLSX / CSV)', slug: '/pdf/pdf-to-excel', description: 'Extract structured tables from bank statements and invoices into Excel XLSX or CSV.', isPopular: true, badge: 'Tables', iconName: 'FileSpreadsheet' },
          { name: 'PDF to Word (DOCX)', slug: '/pdf/pdf-to-word', description: 'Convert digital or scanned PDF text into editable Microsoft Word DOCX.', isPopular: true, badge: 'DOCX', iconName: 'FileText' },
          { name: 'Word to PDF', slug: '/pdf/word-to-pdf', description: 'Render DOCX documents cleanly into printable PDF pages.', iconName: 'FileCode' },
          { name: 'HTML & URL to PDF', slug: '/tools/html-to-pdf', description: 'Export HTML markup, templates, or fetched webpages into clean A4 or Letter PDFs.', iconName: 'Globe' },
          { name: 'PDF to JPG / PNG', slug: '/pdf/to-image', description: 'Render each PDF page out as high-DPI JPG or PNG images.', iconName: 'FileImage' },
          { name: 'Pics to PDF', slug: '/image/pics-to-pdf', description: 'Bundle camera photos and scans into a multi-page A4 PDF.', isPopular: true, badge: 'Image to PDF', iconName: 'Camera' },
          { name: 'PDF to AZW3 / EPUB', slug: '/pdf/pdf-to-azw3', description: 'Reflow text-based PDFs into readable e-ink Kindle books (.azw3 or .epub).', badge: 'Kindle', iconName: 'BookOpen' },
        ],
      },
      {
        title: 'Editing, Aadhaar Masking, OCR & Passwords',
        description: 'Annotate forms, mask Aadhaar digits locally, extract text with OCR, and lock/unlock PDFs.',
        tools: [
          { name: 'Edit PDF Online', slug: '/pdf/edit', description: 'Place text boxes, whiteout boxes, signatures, stamps, and page annotations.', isPopular: true, badge: 'Editor', iconName: 'Edit3' },
          { name: 'Mask Aadhaar Card', slug: '/pdf/mask-aadhaar', description: 'Hide the first 8 Aadhaar digits (XXXX-XXXX-1234) offline before KYC sharing.', isPopular: true, badge: 'KYC Safety', iconName: 'ShieldCheck' },
          { name: 'PDF OCR Text Extractor', slug: '/pdf/ocr', description: 'Recognize selectable text from scanned PDFs and camera shots via Tesseract WASM.', badge: 'Local OCR', iconName: 'FileCheck' },
          { name: 'Password Protect PDF', slug: '/pdf/protect', description: 'Encrypt user-owned PDFs locally before sending or archiving.', iconName: 'Lock' },
          { name: 'Remove PDF Password', slug: '/pdf/remove-password', description: 'Save an unlocked copy of bank statements or e-Aadhaar PDFs once you enter your password.', isPopular: true, badge: 'Unlock', iconName: 'Unlock' },
        ],
      },
    ],
    popularTools: [
      { name: 'PDF to Excel (XLSX)', slug: '/pdf/pdf-to-excel', description: 'Extract PDF tables and bank statements into Excel spreadsheets.' },
      { name: 'Compress PDF to 200KB', slug: '/pdf/compress-to-200kb', description: 'Shrink documents strictly under 200KB for portal uploads.' },
      { name: 'Merge PDF Files', slug: '/pdf/merge', description: 'Combine multiple PDFs cleanly in browser memory.' },
      { name: 'Mask Aadhaar Card', slug: '/pdf/mask-aadhaar', description: 'Conceal the first 8 digits before sharing KYC copies.' },
      { name: 'Remove PDF Password', slug: '/pdf/remove-password', description: 'Decrypt user-owned e-Aadhaar or statement PDFs locally.' },
      { name: 'Pics to PDF', slug: '/image/pics-to-pdf', description: 'Turn mobile scans and photos into an A4 PDF.' },
    ],
    faqs: [
      {
        question: 'Are PDFs uploaded to a server during compression, merging, or editing?',
        answer: 'Core PDF tools—compression, merging, splitting, organizing, editing, Aadhaar masking, encryption, password unlocking, and PDF-to-Word/Excel—run inside your browser using JavaScript and WebAssembly. The exception is URL-to-PDF mode inside /tools/html-to-pdf, where only a user-submitted public URL is fetched server-side.',
      },
      {
        question: 'What is the maximum file size I can open in browser PDF tools?',
        answer: 'There is no artificial server upload cap, though real browser RAM limits apply. Desktop browsers comfortably handle multi-hundred-page PDFs (often 100MB+), whereas mid-range mobile devices can hit out-of-memory slowdowns above 50–80MB of heavy bitmap scans.',
      },
      {
        question: 'How should I compress a certificate under 300KB, 500KB, or 1MB?',
        answer: 'Use /pdf/compress and enter a custom target KB size, or choose /pdf/compress-to-100kb and /pdf/compress-to-200kb for common recruitment and college limits.',
      },
      {
        question: 'Why does PDF to Word keep vector fonts editable while scanned PDFs need OCR?',
        answer: 'Digital PDFs created from Word contain selectable Unicode text streams that map directly to DOCX paragraphs. Image-only scans have no text layer, so OCR recognition is needed to turn pixels back into editable characters.',
      },
    ],
    relatedCategories: [
      { name: 'Image Tools', slug: '/image-tools', desc: 'Compress to 20KB/50KB, convert HEIC/WebP, crop passport prints.' },
      { name: 'Govt Exam Tools', slug: '/govt-job-tools', desc: 'SSC, UPSC, IBPS, RRB, NEET, JEE, and Aadhaar formats.' },
      { name: 'CSC & Cyber Cafe Tools', slug: '/csc-cyber-cafe-tools', desc: 'A4/PVC Aadhaar cropping, PAN 213×213, and marksheet bundling.' },
      { name: 'Utility Tools', slug: '/utility-tools', desc: 'Metadata scrubbers, iWork converters, invoices, and exam age math.' },
    ],
    keywords: [
      'browser pdf tools',
      'compress pdf 100kb 200kb',
      'merge split pdf locally',
      'pdf to excel word docx',
      'mask aadhaar card pdf',
      'remove bank statement pdf password',
    ],
  },

  'image-tools': {
    slug: 'image-tools',
    title: 'Online Image Tools: Compress, Convert, Crop & Passport Maker',
    metaTitle: 'Online Image Tools: Compress, Crop & Convert | FileZenith',
    metaDescription: 'Compress photos to 20KB or 50KB, convert HEIC, WebP, and PNG to JPG, crop passport photos, and remove backgrounds directly in your browser.',
    h1: 'Browser Image Tools, Compressors & Converters',
    intro: 'Compress JPEGs to exact KB limits, decode iPhone HEIC photos, crop biometric passport sizes, and remove backgrounds inside HTML5 Canvas without sending private photos to a file server.',
    subgroups: [
      {
        title: 'Image Compression by Target KB',
        description: 'Control file size directly in kilobytes without guessing abstract percentage sliders.',
        tools: [
          { name: 'Compress Image', slug: '/image/compress', description: 'Tune JPG, PNG, and WebP quality and target KB size with live file-size readout.', isPopular: true, badge: 'Custom KB', iconName: 'Minimize2' },
          { name: 'Compress Image to 20KB', slug: '/image/compress-to-20kb', description: 'Shrink signatures and form thumbnails under the strict 20KB cap.', isPopular: true, badge: '20KB Cap', iconName: 'Minimize2' },
          { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', description: 'Fit passport photos cleanly below 50KB for exam and ID uploads.', isPopular: true, badge: '50KB Cap', iconName: 'Minimize2' },
        ],
      },
      {
        title: 'Format Conversion & Photo Utilities',
        description: 'Turn mobile HEIC, WebP, or transparent PNG files into standard sRGB JPEGs or PDFs.',
        tools: [
          { name: 'Apple HEIC to JPG', slug: '/image/convert-heic', description: 'Decode iPhone .heic and .heif photos to universal JPG in Chrome, Edge, or Firefox.', isPopular: true, badge: 'iOS Photos', iconName: 'Smartphone' },
          { name: 'WebP to JPG', slug: '/image/webp-to-jpg', description: 'Convert WebP downloads to standard JPG with clean white alpha fill.', isPopular: true, badge: 'WebP', iconName: 'FileImage' },
          { name: 'PNG to JPG', slug: '/image/png-to-jpg', description: 'Flatten PNG screenshots and transparent cutouts onto white JPG backgrounds.', iconName: 'FileImage' },
          { name: 'Pics to PDF', slug: '/image/pics-to-pdf', description: 'Combine multiple camera photos into an organized A4 PDF.', isPopular: true, badge: 'Multi-Page', iconName: 'Camera' },
        ],
      },
      {
        title: 'Cropping, Resizing & Background Removal',
        description: 'Prepare exact pixel sizes, aspect ratios, printable passport sheets, and subject cutouts.',
        tools: [
          { name: 'Passport Photo Maker', slug: '/image/passport-maker', description: 'Crop 3.5×4.5 cm (India/Schengen) or 2×2" (US) photos and build printable 4×6 sheets.', isPopular: true, badge: 'Passport', iconName: 'UserCheck' },
          { name: 'Resize Image Pixels', slug: '/image/resize', description: 'Set exact width × height pixels or scale images for specific portal dimension rules.', iconName: 'Sliders' },
          { name: 'Crop & Aspect Ratio', slug: '/image/crop', description: 'Crop images cleanly to 1:1, 3:4, 4:3, 16:9, or freeform dimensions.', iconName: 'Crop' },
          { name: 'Background Remover', slug: '/image/remove-background', description: 'Cut subjects onto transparent PNGs in browser (downloads ~40MB ONNX model once into cache).', isPopular: true, badge: 'Local Cutout', iconName: 'Scissors' },
        ],
      },
      {
        title: 'Exam & ID Size Presets',
        description: 'Dedicated presets pairing exact pixel frames with target kilobyte bounds.',
        tools: [
          { name: 'PAN Card Photo Resizer (213×213)', slug: '/tools/pan-card-photo-resizer', description: 'NSDL & UTIITSL 213×213 px @ 300 DPI under 50KB JPEG crop.', isPopular: true, badge: 'PAN Form', iconName: 'UserCheck' },
          { name: 'Aadhaar Card Print Tool', slug: '/tools/aadhaar-card-print', description: 'Crop e-Aadhaar to ISO 85.6×54 mm PVC or A4 lamination layout.', isPopular: true, badge: 'A4 & PVC', iconName: 'Printer' },
          { name: 'SSC Photo Resizer (20–50KB)', slug: '/tools/ssc-photo-resizer', description: '3.5×4.5 cm crop with optional Candidate Name & DOP strip.', isPopular: true, badge: 'SSC', iconName: 'UserCheck' },
          { name: 'Signature Resizer (10–20KB)', slug: '/tools/signature-resizer-10-to-20kb', description: 'Resize paper signature photos to 10–20KB with B&W shadow cleanup.', isPopular: true, badge: '10–20KB', iconName: 'Stamp' },
          { name: 'Online Signature Maker', slug: '/tools/online-signature-maker', description: 'Draw with mouse/touch or type a signature and save PNG or 10–20KB JPG.', iconName: 'PenTool' },
        ],
      },
    ],
    popularTools: [
      { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', description: 'Fit passport photos below 50KB for recruitment portals.' },
      { name: 'Compress Image to 20KB', slug: '/image/compress-to-20kb', description: 'Shrink signatures and small thumbnails under 20KB.' },
      { name: 'Apple HEIC to JPG', slug: '/image/convert-heic', description: 'Convert iPhone HEIC shots into standard JPEG files.' },
      { name: 'Passport Photo Maker', slug: '/image/passport-maker', description: 'Crop 3.5×4.5 cm or 2×2" prints onto a 4×6" sheet.' },
      { name: 'PAN Card Photo Resizer', slug: '/tools/pan-card-photo-resizer', description: 'Exact 213×213 px NSDL/UTIITSL photo formatting.' },
      { name: 'Background Remover', slug: '/image/remove-background', description: 'Local ONNX subject cutout with transparent PNG output.' },
    ],
    faqs: [
      {
        question: 'Are photos sent to remote servers during compression or background removal?',
        answer: 'No. Image resizing, HEIC decoding, JPEG binary compression, and ONNX segmentation run in your browser tab after page assets load. Background Remover fetches open-weight segmentation files from a static CDN once on first use and processes your pixels locally.',
      },
      {
        question: 'How does FileZenith hit strict 20KB or 50KB JPEG targets?',
        answer: 'Instead of exporting at a single guessed quality slider, the compressor runs binary search across JPEG quality steps inside HTML5 Canvas—and scales oversized camera dimensions when needed—so the resulting file lands cleanly below your target ceiling.',
      },
      {
        question: 'Why do transparent PNG signatures turn black when converted to JPG elsewhere?',
        answer: 'The JPEG format has no alpha channel. FileZenith composites transparent pixels over solid white (#FFFFFF) before JPEG encoding so dark pen signatures remain clear.',
      },
      {
        question: 'What passport dimensions does Passport Photo Maker support?',
        answer: 'It covers Indian/Schengen/UK 3.5×4.5 cm (413×531 px at 300 DPI) and US 2×2" (600×600 px), plus optional multi-copy 4×6" photo paper grids.',
      },
    ],
    relatedCategories: [
      { name: 'Govt Exam Tools', slug: '/govt-job-tools', desc: 'SSC, UPSC OTR, IBPS, RRB, NEET, JEE, and CUET presets.' },
      { name: 'PDF Tools', slug: '/pdf-tools', desc: 'Compress to 100KB/200KB, merge marksheets, and mask Aadhaar.' },
      { name: 'CSC & Cyber Cafe Tools', slug: '/csc-cyber-cafe-tools', desc: 'Aadhaar A4/PVC print layout and PAN 213×213 resizing.' },
      { name: 'Utility Tools', slug: '/utility-tools', desc: 'EXIF metadata scrubbers, invoices, and exam age calculators.' },
    ],
    keywords: [
      'compress image 20kb 50kb',
      'heic to jpg converter',
      'webp png to jpg',
      'passport photo maker 3.5x4.5',
      'local background remover',
    ],
  },

  'utility-tools': {
    slug: 'utility-tools',
    title: 'Browser Utility Tools: Metadata Scrub, Apple iWork, Invoice & Age',
    metaTitle: 'Online Utility Tools: iWork, Invoice & Age | FileZenith',
    metaDescription: 'Strip EXIF and PDF metadata, convert Apple Pages or Numbers files, generate HRA rent receipts and invoices, and check exam cutoff age in browser.',
    h1: 'Document & Everyday Browser Utilities',
    intro: 'Focused utilities for privacy hygiene, cross-platform Apple iWork documents, tax-season HRA rent receipts, client invoices, and exact date-of-birth cutoffs—executed inside your browser.',
    subgroups: [
      {
        title: 'Document Privacy, Billing & Student Utilities',
        description: 'Remove hidden GPS/camera metadata, generate printable HRA rent receipts, convert Apple iWork files, and verify exam age limits.',
        tools: [
          { name: 'PDF & EXIF Metadata Remover', slug: '/utility/metadata-remover', description: 'Strip GPS coordinates, camera make/model, software tags, and PDF author properties before sharing.', isPopular: true, badge: 'Privacy', iconName: 'EyeOff' },
          { name: 'Invoice & HRA Rent Receipt Maker', slug: '/utility/invoice-generator', description: 'Create print-ready client invoices and monthly HRA Section 10(13A) rent receipts as clean vector PDFs.', isPopular: true, badge: 'HRA & Billing', iconName: 'Receipt' },
          { name: 'Apple Pages to Word (DOCX)', slug: '/utility/pages-to-word', description: 'Convert macOS/iOS .pages documents into editable Word (.docx) on Windows or Android.', isPopular: true, badge: 'Apple .pages', iconName: 'FileText' },
          { name: 'Apple Numbers to Excel (XLSX)', slug: '/utility/numbers-to-excel', description: 'Extract sheets from Apple .numbers workbooks into Excel .xlsx or CSV.', isPopular: true, badge: 'Apple .numbers', iconName: 'Table' },
          { name: 'Exam Cutoff & Age Calculator', slug: '/utility/age-calculator', description: 'Compute exact age in years, months, and days against SSC, UPSC, or PSC notification cutoff dates.', isPopular: true, badge: 'Eligibility', iconName: 'Calendar' },
        ],
      },
    ],
    popularTools: [
      { name: 'Invoice & HRA Rent Receipt Maker', slug: '/utility/invoice-generator', description: 'Print monthly HRA rent receipts and client invoices.' },
      { name: 'PDF & EXIF Metadata Remover', slug: '/utility/metadata-remover', description: 'Remove hidden GPS tags and PDF properties locally.' },
      { name: 'Apple Pages to Word (DOCX)', slug: '/utility/pages-to-word', description: 'Open .pages files on Windows as DOCX.' },
      { name: 'Apple Numbers to Excel (XLSX)', slug: '/utility/numbers-to-excel', description: 'Convert .numbers spreadsheets into .xlsx.' },
      { name: 'Exam Cutoff & Age Calculator', slug: '/utility/age-calculator', description: 'Verify exact years/months/days on form cutoff dates.' },
    ],
    faqs: [
      {
        question: 'Can I open Apple .pages or .numbers files on a Windows PC without iCloud?',
        answer: 'Windows does not support Apple iWork packages natively. FileZenith unpacks the internal ZIP container and embedded preview/index data in browser memory to build standard DOCX or XLSX files.',
      },
      {
        question: 'What metadata can /utility/metadata-remover strip from photos and PDFs?',
        answer: 'It removes EXIF GPS latitude/longitude, phone model, shutter timestamps, IPTC/XMP tags from JPEG/PNG/WebP files, and Author, Producer, Title, and Creator properties from PDFs.',
      },
      {
        question: 'How should I use the HRA Rent Receipt mode in Invoice Generator?',
        answer: 'Switch the template selector inside /utility/invoice-generator to HRA Rent Receipt, enter tenant name, landlord name, optional landlord PAN, monthly rent, and period, then export the printable PDF.',
      },
      {
        question: 'How accurate is the Age Calculator for SSC or UPSC notification cutoffs?',
        answer: 'Enter your date of birth and the exact cut-off date stated in your recruitment notice (e.g., 01/08/2026) to see elapsed calendar years, months, and days calculated precisely across leap years.',
      },
    ],
    relatedCategories: [
      { name: 'PDF Tools', slug: '/pdf-tools', desc: 'Compress, merge, split, and extract tables from PDFs.' },
      { name: 'Image Tools', slug: '/image-tools', desc: 'Compress photos, convert HEIC, and make passport prints.' },
      { name: 'Govt Exam Tools', slug: '/govt-job-tools', desc: 'Photo, signature, and Aadhaar formatting tools.' },
    ],
    keywords: [
      'exif metadata remover pdf',
      'hra rent receipt generator pdf',
      'pages to word converter windows',
      'numbers to excel xlsx converter',
      'exam cutoff age calculator',
    ],
  },

  'govt-job-tools': {
    slug: 'govt-job-tools',
    title: 'Govt Exam Photo, Signature & Aadhaar Tools: SSC, UPSC, IBPS, RRB',
    metaTitle: 'Govt Exam Photo, Signature & Aadhaar Tools | FileZenith',
    metaDescription: 'Resize photos and signatures for SSC, UPSC OTR, IBPS, SBI, RRB NTPC, NEET, and CUET, or format e-Aadhaar prints locally in your browser.',
    h1: 'Govt Exam Photo, Signature & ID Sizing Tools',
    intro: 'Prepare photographs, paper signatures, and supporting PDF documents for Indian central and state application portals directly in your browser. Always verify current cycle dimensions against your active notification PDF.',
    subgroups: [
      {
        title: 'Recruitment & Entrance Exam Presets',
        description: 'Portal-calibrated pixel crops and KB ranges for SSC, UPSC, Banking, Railways, and NTA exams.',
        tools: [
          { name: 'SSC Photo Resizer (20–50KB)', slug: '/tools/ssc-photo-resizer', description: '3.5×4.5 cm (413×531 px) photo with optional Name & Date strip for SSC forms.', isPopular: true, badge: 'SSC', iconName: 'UserCheck' },
          { name: 'Signature Resizer 10 to 20KB', slug: '/tools/signature-resizer-10-to-20kb', description: 'Crop paper signature scans, lift grey shadows to white, and target 10–20KB JPG.', isPopular: true, badge: '10–20KB', iconName: 'Stamp' },
          { name: 'UPSC OTR Photo Resizer (350×350)', slug: '/tools/upsc-photo-resizer', description: '1:1 square crop (350×350 min, 20–300KB) with optional Name & DOP strip.', isPopular: true, badge: 'UPSC OTR', iconName: 'UserCheck' },
          { name: 'IBPS & SBI Photo Resizer', slug: '/tools/ibps-sbi-photo-resizer', description: '200×230 px (20–50KB) passport preset for IBPS PO, Clerk, RRB, and SBI.', isPopular: true, badge: 'Banking', iconName: 'UserCheck' },
          { name: 'RRB Railway Photo Resizer', slug: '/tools/rrb-railway-photo-resizer', description: '30–50KB photo sizing preset for RRB NTPC, ALP, and Group D forms.', isPopular: true, badge: 'Railways', iconName: 'UserCheck' },
          { name: 'NEET UG Photo Resizer', slug: '/tools/neet-photo-resizer', description: 'Passport (10–200KB) and 4"×6" postcard framing with Name & DOP bar.', isPopular: true, badge: 'NEET UG', iconName: 'UserCheck' },
          { name: 'JEE & CUET Photo Resizer', slug: '/tools/jee-cuet-photo-resizer', description: 'NTA 10–200KB white-background portrait resizer with 80% face framing.', isPopular: true, badge: 'NTA', iconName: 'UserCheck' },
          { name: 'Photo Name & Date Generator', slug: '/tools/photo-name-date-generator', description: 'Overlay uppercase Candidate Name and Date of Photo (DOP) on a clean bottom bar.', badge: 'Name & DOP', iconName: 'Calendar' },
          { name: 'Online Signature Maker', slug: '/tools/online-signature-maker', description: 'Draw or type a signature and download clean PNG or 10–20KB JPG.', badge: 'Draw & Type', iconName: 'PenTool' },
        ],
      },
      {
        title: 'Identity Cards, Eligibility & Certificate PDFs',
        description: 'Prepare Aadhaar printouts, PAN photos, merged marksheets, and age checks.',
        tools: [
          { name: 'Aadhaar Card Print Tool (A4 & PVC)', slug: '/tools/aadhaar-card-print', description: 'Crop front/back e-Aadhaar to ISO 85.6×54 mm PVC or multi-card A4 sheets.', isPopular: true, badge: 'A4 & PVC', iconName: 'Printer' },
          { name: 'PAN Card Photo Resizer (213×213)', slug: '/tools/pan-card-photo-resizer', description: 'NSDL & UTIITSL 213×213 px @ 300 DPI crop under 50KB JPEG.', isPopular: true, badge: 'PAN Form', iconName: 'UserCheck' },
          { name: 'Combine Marksheets (<500KB)', slug: '/pdf/combine-marksheets', description: 'Bundle 10th, 12th, and degree certificates into one A4 PDF under 500KB.', badge: 'PDF Bundle', iconName: 'GraduationCap' },
          { name: 'Compress PDF to 200KB', slug: '/pdf/compress-to-200kb', description: 'Shrink category, domicile, or income certificates strictly under 200KB.', badge: '200KB Limit', iconName: 'Minimize2' },
          { name: 'Compress PDF to 100KB', slug: '/pdf/compress-to-100kb', description: 'Tight 100KB PDF compression for strict state portal certificate fields.', badge: '100KB Limit', iconName: 'Minimize2' },
          { name: 'Exam Cutoff & Age Calculator', slug: '/utility/age-calculator', description: 'Verify exact years, months, and days against notification cut-off dates.', badge: 'Eligibility', iconName: 'Calendar' },
        ],
      },
    ],
    popularTools: [
      { name: 'SSC Photo Resizer (20–50KB)', slug: '/tools/ssc-photo-resizer', description: '3.5×4.5 cm portrait with optional Name & DOP bar.' },
      { name: 'Signature Resizer 10 to 20KB', slug: '/tools/signature-resizer-10-to-20kb', description: 'B&W shadow cleanup and 10–20KB compression.' },
      { name: 'Aadhaar Card Print Tool', slug: '/tools/aadhaar-card-print', description: 'ISO 85.6×54 mm PVC and A4 lamination sheets.' },
      { name: 'UPSC OTR Photo Resizer', slug: '/tools/upsc-photo-resizer', description: 'Square 350×350 px OTR photo preparation.' },
    ],
    faqs: [
      {
        question: 'Why do Indian exam portals reject photos that look fine on a phone?',
        answer: 'Form validators inspect three things automatically: file size brackets (such as 20–50KB or 30–50KB), pixel width × height or aspect ratio (1:1 for UPSC OTR vs 3.5:4.5 for SSC/IBPS), and plain .jpg encoding without hidden PNG/WebP extensions.',
      },
      {
        question: 'Do SSC, UPSC, and JEE still require Name and Date printed on the photograph?',
        answer: 'Requirements vary by exam and recruitment cycle. Several SSC forms now rely on live webcam capture, while UPSC CSE and certain state notifications ask for Name and Date of Photo within a strict freshness window. Always read your active PDF brochure before printing the banner.',
      },
      {
        question: 'How do I fix a dark grey paper signature photo under 20KB?',
        answer: 'Use /tools/signature-resizer-10-to-20kb and enable B&W Cleanup. Raising paper pixels to #FFFFFF cuts background noise so the ink strokes retain sharpness cleanly inside 14–18 KB.',
      },
      {
        question: 'Where do my biometric photos and e-Aadhaar PDFs get processed?',
        answer: 'Inside local browser memory via HTML5 Canvas and PDF.js. Identity documents, passwords, and portraits are not sent to FileZenith servers.',
      },
    ],
    relatedCategories: [
      { name: 'CSC & Cyber Cafe Tools', slug: '/csc-cyber-cafe-tools', desc: 'Aadhaar PVC print, PAN 213×213, and marksheet merging.' },
      { name: 'Image Tools', slug: '/image-tools', desc: 'General 20KB/50KB compression and passport sizing.' },
      { name: 'PDF Tools', slug: '/pdf-tools', desc: 'Mask Aadhaar, unlock PDFs, and shrink documents.' },
      { name: 'Hindi Govt Guides (/hi)', slug: '/hi', desc: 'SSC, RRB, PAN, and Aadhaar guides in Hindi.' },
    ],
  },

  'csc-cyber-cafe-tools': {
    slug: 'csc-cyber-cafe-tools',
    title: 'CSC & Cyber Cafe Toolkit: Aadhaar Print, PAN 213x213 & PDFs',
    metaTitle: 'CSC & Cyber Cafe Tools: Aadhaar, PAN & PDF | FileZenith',
    metaDescription: 'Format e-Aadhaar A4 and PVC prints, PAN 213x213 photos, combined marksheet PDFs, and 10-20KB signatures in your browser without desktop apps.',
    h1: 'CSC & Cyber Cafe Workstation Tools',
    intro: 'Daily browser workflows for CSC VLEs, Jan Seva Kendras, Setu offices, and cyber cafes: crop customer e-Aadhaar cards for PVC or A4 lamination, format NSDL/UTIITSL PAN photos, unlock bank statements, and merge marksheets locally without Photoshop.',
    subgroups: [
      {
        title: 'Customer ID Printing, PAN & Aadhaar Workflows',
        description: 'Prepare walk-in Aadhaar printouts, masked KYC PDFs, PAN Form 49A images, and customer passport sheets.',
        tools: [
          { name: 'Aadhaar Card Print Tool (A4 & PVC)', slug: '/tools/aadhaar-card-print', description: 'Decrypt user e-Aadhaar PDF in browser and arrange 85.6×54 mm cards on A4 or PVC tray.', isPopular: true, badge: 'A4 & PVC', iconName: 'Printer' },
          { name: 'PAN Card Photo Resizer (213×213)', slug: '/tools/pan-card-photo-resizer', description: 'Exact 213×213 px @ 300 DPI crop under 50KB JPEG for NSDL and UTIITSL PAN.', isPopular: true, badge: 'PAN Form', iconName: 'UserCheck' },
          { name: 'Mask Aadhaar Card PDF', slug: '/pdf/mask-aadhaar', description: 'Conceal the first 8 Aadhaar digits (XXXX-XXXX-1234) offline before customer KYC sharing.', isPopular: true, badge: 'KYC Safety', iconName: 'ShieldCheck' },
          { name: 'Remove PDF Password', slug: '/pdf/remove-password', description: 'Save unlocked copies of customer e-Aadhaar PDFs and bank statements once unlocked.', isPopular: true, badge: 'Unlock PDF', iconName: 'Unlock' },
          { name: 'Passport Photo Maker', slug: '/image/passport-maker', description: 'Arrange 3.5×4.5 cm or 2×2" customer photos onto printable 4×6" grids.', isPopular: true, badge: 'Print Grid', iconName: 'UserCheck' },
        ],
      },
      {
        title: 'Exam Application Photo & Signature Tools',
        description: 'Match recruitment form pixel dimensions and strict KB bounds on walk-in smartphones scans.',
        tools: [
          { name: 'Signature Resizer 10 to 20KB', slug: '/tools/signature-resizer-10-to-20kb', description: 'Strip yellow phone-camera paper tint with B&W Cleanup and export 10–20KB JPEGs.', isPopular: true, badge: '10–20KB', iconName: 'Stamp' },
          { name: 'Online Signature Maker', slug: '/tools/online-signature-maker', description: 'Capture stylus/mouse signatures or cursive text onto white or transparent backgrounds.', isPopular: true, badge: 'Draw & Type', iconName: 'PenTool' },
          { name: 'Photo Name & Date Generator', slug: '/tools/photo-name-date-generator', description: 'Add Candidate Name & Date of Photo strip at the base of passport prints.', isPopular: true, badge: 'Name & DOP', iconName: 'Calendar' },
          { name: 'SSC Photo Resizer (20–50KB)', slug: '/tools/ssc-photo-resizer', description: 'Format 3.5×4.5 cm SSC portraits between 20KB and 50KB.', isPopular: true, badge: 'SSC', iconName: 'UserCheck' },
          { name: 'UPSC OTR Photo Resizer (350×350)', slug: '/tools/upsc-photo-resizer', description: 'Square 350×350 px crop (20–300KB) for UPSC OTR uploads.', badge: 'UPSC OTR', iconName: 'UserCheck' },
        ],
      },
      {
        title: 'Marksheet PDFs, Table Extraction & Billing',
        description: 'Bundle student documents, extract statement tables, and print customer receipts.',
        tools: [
          { name: 'Combine Marksheets (<500KB)', slug: '/pdf/combine-marksheets', description: 'Merge 10th, 12th, and degree scans onto A4 pages kept under 500KB.', isPopular: true, badge: 'Admission', iconName: 'GraduationCap' },
          { name: 'Compress PDF to 200KB', slug: '/pdf/compress-to-200kb', description: 'Shrink caste, income, and domicile PDFs below 200KB.', isPopular: true, badge: '200KB Limit', iconName: 'Minimize2' },
          { name: 'Compress PDF to 100KB', slug: '/pdf/compress-to-100kb', description: 'Tight 100KB compression for state scholarship and recruitment boxes.', isPopular: true, badge: '100KB Limit', iconName: 'Minimize2' },
          { name: 'Compress PDF (Custom Target)', slug: '/pdf/compress', description: 'Choose 300KB, 500KB, or 1MB caps for UPSC, Passport Sewa, or court filings.', badge: '300KB–1MB', iconName: 'Minimize2' },
          { name: 'Pics to PDF Converter', slug: '/image/pics-to-pdf', description: 'Convert flatbed scanner or phone document photos into a single A4 PDF.', isPopular: true, badge: 'Scan to PDF', iconName: 'Camera' },
          { name: 'PDF to Excel (Bank Statements)', slug: '/pdf/pdf-to-excel', description: 'Extract customer bank statement or invoice tables into Excel XLSX/CSV.', isPopular: true, badge: 'XLSX', iconName: 'FileSpreadsheet' },
          { name: 'Invoice & HRA Rent Receipt Maker', slug: '/utility/invoice-generator', description: 'Generate print-ready customer service bills and HRA rent receipts.', isPopular: true, badge: 'Receipts', iconName: 'FileText' },
          { name: 'PDF OCR Text Extractor', slug: '/pdf/ocr', description: 'Extract selectable Hindi/English text from scanned customer notices in browser.', badge: 'Local OCR', iconName: 'FileCheck' },
        ],
      },
    ],
    popularTools: [
      { name: 'Aadhaar Card Print Tool', slug: '/tools/aadhaar-card-print', description: 'PVC (85.6×54 mm) and multi-copy A4 e-Aadhaar layouts.' },
      { name: 'PAN Card Photo Resizer', slug: '/tools/pan-card-photo-resizer', description: '213×213 px @ 300 DPI NSDL/UTIITSL photo crop under 50KB.' },
      { name: 'Combine Marksheets (<500KB)', slug: '/pdf/combine-marksheets', description: 'Merge academic certificates into one A4 PDF under 500KB.' },
      { name: 'Signature Resizer 10 to 20KB', slug: '/tools/signature-resizer-10-to-20kb', description: 'Clean phone signature photos onto pure white paper.' },
    ],
    faqs: [
      {
        question: 'How should cyber cafes print customer e-Aadhaar cards at true PVC size?',
        answer: 'Open /tools/aadhaar-card-print, unlock the customer PDF in browser memory, choose either Direct PVC Tray or multi-card A4 Layout, and in your browser print dialog set Scale to 100% (Actual Size)—not Fit to Page—so cuts align with standard 65×95 mm pouches and CR80 cards (85.60 × 53.98 mm).',
      },
      {
        question: 'What dimensions do NSDL (Protean) and UTIITSL PAN Form 49A accept?',
        answer: 'PAN photo guidelines require 213 × 213 pixels (2.5 × 2.5 cm) at 300 DPI under 50KB in JPEG, and signatures at roughly 444 × 205 pixels (600 DPI 4.5 × 2 cm) under 60KB.',
      },
      {
        question: 'How do I merge multiple customer marksheets under 500KB without Photoshop?',
        answer: 'Drop scanned certificates or phone photos into /pdf/combine-marksheets. It standardizes orientation onto A4 pages and compresses the merged PDF under 500KB inside browser memory.',
      },
      {
        question: 'How is customer privacy handled on shared counter computers?',
        answer: 'Files stay inside active tab RAM during formatting and are cleared when the tab closes or resets. Still, always delete any local Downloads folder copies created for a walk-in customer once printed.',
      },
    ],
    relatedCategories: [
      { name: 'Govt Exam Tools', slug: '/govt-job-tools', desc: 'SSC, UPSC, IBPS, RRB, NEET, and JEE sizing presets.' },
      { name: 'PDF Tools', slug: '/pdf-tools', desc: 'Merge, split, compress, and unlock PDF documents.' },
      { name: 'Image Tools', slug: '/image-tools', desc: 'Compress to 20KB/50KB and convert mobile HEIC/WebP files.' },
      { name: 'Marathi & Hindi Tools (/mr, /hi)', slug: '/mr', desc: 'MPSC, Satbara PDF, and Hindi counter instructions.' },
    ],
    keywords: [
      'csc aadhaar print online',
      'pan card photo 213x213 resizer',
      'combine marksheets pdf under 500kb',
      'cyber cafe document tools',
    ],
  },
};

export function getCategoryMetadata(slug: string): Metadata {
  const category = CATEGORY_REGISTRY[slug];
  if (!category) return {};
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com';
  const url = `${siteUrl}/${slug}`;
  const ogImageUrl = `${siteUrl}/api/og?title=${encodeURIComponent(category.h1 || category.title)}&category=${encodeURIComponent('Tool Directory')}&desc=${encodeURIComponent(category.metaDescription)}&badge=${encodeURIComponent('Browser Utilities')}`;

  const languages =
    slug === 'govt-job-tools' || slug === 'csc-cyber-cafe-tools'
      ? {
          'en-IN': url,
          'hi-IN': `${siteUrl}/hi`,
          'mr-IN': `${siteUrl}/mr`,
          'x-default': url,
        }
      : undefined;

  return {
    title: {
      absolute: normalizeTitle(category.metaTitle),
    },
    description: category.metaDescription,
    keywords: category.keywords,
    alternates: {
      canonical: url,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title: normalizeTitle(category.metaTitle),
      description: category.metaDescription,
      url: url,
      siteName: 'FileZenith',
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: category.metaTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: normalizeTitle(category.metaTitle),
      description: category.metaDescription,
      images: [ogImageUrl],
    },
  };
}
