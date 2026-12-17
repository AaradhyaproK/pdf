import type { Metadata } from 'next';
import { metadataTitle, normalizeTitle, stripBrandSuffix } from './seo-title';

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

export interface CategoryConfig {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  subgroups: CategorySubgroup[];
  popularTools: CategoryToolItem[];
  relatedCategories: { name: string; slug: string; desc: string }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  keywords: string[];
}

export const CATEGORY_REGISTRY: Record<string, CategoryConfig> = {
  'pdf-tools': {
    slug: 'pdf-tools',
    title: 'PDF Tools Hub — Compress, Merge, Edit & Convert',
    metaTitle: 'PDF Tools Online — Compress, Merge & Edit',
    metaDescription:
      'Compress PDFs to 100KB or 200KB, merge, split, edit, OCR, unlock, and convert PDFs to Excel, Word, or Kindle AZW3 locally in browser.',
    h1: 'Browser PDF Tools — Compress, Merge & Convert',
    intro:
      'Sixteen PDF tools running directly inside your browser via pdf-lib, PDF.js, and Tesseract WASM. Shrink scans, organize pages, extract spreadsheet tables, and convert Office documents without sending drafts to external servers.',
    subgroups: [
      {
        title: 'Compress, Assemble & Clean PDFs',
        description:
          'Fit upload caps cleanly, reorder chapters, split pages, and rotate upside-down scans without server queues.',
        tools: [
          { name: 'Compress PDF (100KB–1MB)', slug: '/pdf/compress', description: 'Shrink PDFs cleanly using quality modes or exact 100KB, 200KB, 300KB, 500KB, and 1MB presets.', isPopular: true, badge: 'Target KB', iconName: 'Minimize2' },
          { name: 'Compress PDF to 200KB', slug: '/pdf/compress-to-200kb', description: 'Calibrated iterative compression targeting under 200KB for portal and email uploads.', isPopular: true, badge: '200KB', iconName: 'Minimize2' },
          { name: 'Compress PDF to 100KB', slug: '/pdf/compress-to-100kb', description: 'Compress single-page certificates and scanned forms under strict 100KB upload caps.', badge: '100KB', iconName: 'Minimize2' },
          { name: 'Merge PDFs', slug: '/pdf/merge', description: 'Join multiple PDFs in custom sequence directly inside browser memory.', isPopular: true, iconName: 'Combine' },
          { name: 'Merge Transcripts to A4 PDF', slug: '/pdf/combine-marksheets', description: 'Combine academic transcripts and camera scans into uniform A4 sheets under 500KB.', badge: 'A4 Align', iconName: 'Grid' },
          { name: 'Split PDF', slug: '/pdf/split', description: 'Extract exact page ranges or export every page into individual PDFs.', iconName: 'Split' },
          { name: 'Organize & Rotate PDF', slug: '/pdf/organize', description: 'Reorder pages visually, rotate sideways scans 90°, and drop blank sheets.', iconName: 'Grid' },
          { name: 'Edit, Sign & Whiteout PDF', slug: '/pdf/edit', description: 'Add typed fields, signatures, drawings, and visual whiteout boxes.', isPopular: true, badge: 'Editor', iconName: 'Edit3' },
        ],
      },
      {
        title: 'Convert, OCR & Password Tools',
        description:
          'Extract text and tables from PDFs, convert DOCX/JPG files cleanly, and encrypt or unlock user PDFs.',
        tools: [
          { name: 'JPG to PDF Converter', slug: '/image/pics-to-pdf', description: 'Convert JPG to PDF online free—merge photos and scans into an A4 PDF.', isPopular: true, badge: 'JPG to PDF', iconName: 'Camera' },
          { name: 'PDF to Excel (XLSX)', slug: '/pdf/pdf-to-excel', description: 'Extract structured table columns from digital statements into .xlsx spreadsheets.', isPopular: true, badge: 'XLSX', iconName: 'Table' },
          { name: 'PDF to Word (DOCX)', slug: '/pdf/pdf-to-word', description: 'Reconstruct selectable text PDFs into editable Word documents.', badge: 'DOCX', iconName: 'FileText' },
          { name: 'Word to PDF (DOCX)', slug: '/pdf/word-to-pdf', description: 'Paginate Microsoft Word .docx documents into clean A4 PDFs.', iconName: 'FileCode' },
          { name: 'PDF to JPG / PNG', slug: '/pdf/to-image', description: 'Export pages as 72–300 DPI images or ZIP bundles.', iconName: 'FileImage' },
          { name: 'PDF OCR Text Extractor', slug: '/pdf/ocr', description: 'Recognize text from scans via local Tesseract WASM (fetches script traineddata from CDN).', badge: 'OCR', iconName: 'FileCheck' },
          { name: 'PDF to Kindle AZW3', slug: '/pdf/pdf-to-azw3', description: 'Compile text PDFs into reflowable .azw3 e-books for USB Kindle sideloading.', badge: 'Kindle', iconName: 'FileCode' },
          { name: 'Password Protect PDF', slug: '/pdf/protect', description: 'Encrypt private PDFs locally with an open password.', iconName: 'Lock' },
          { name: 'Remove PDF Password', slug: '/pdf/remove-password', description: 'Save unlocked PDFs when you hold the valid open password.', iconName: 'Unlock' },
        ],
      },
    ],
    popularTools: [
      { name: 'JPG to PDF Free Online', slug: '/image/pics-to-pdf', description: 'Combine multiple JPG photos into a single A4 PDF without uploads.', badge: 'JPG to PDF', iconName: 'Camera' },
      { name: 'Compress PDF (200KB Preset)', slug: '/pdf/compress-to-200kb', description: 'Shrink large PDFs cleanly under common 200KB limits.', badge: '200KB', iconName: 'Minimize2' },
      { name: 'PDF to Excel (XLSX)', slug: '/pdf/pdf-to-excel', description: 'Pull tables out of digital bank or billing PDFs locally.', badge: 'XLSX', iconName: 'Table' },
      { name: 'Remove PDF Password', slug: '/pdf/remove-password', description: 'Unlock statements you own before merging or printing.', badge: 'Unlock', iconName: 'Unlock' },
    ],
    relatedCategories: [
      { name: 'Image & JPG Tools', slug: '/image-tools', desc: 'JPG to PDF converter, HEIC to JPG, 20KB/50KB compression, and passport sheets.' },
      { name: 'Office & Apple Tools', slug: '/utility-tools', desc: 'Word to Pages, Pages to Word, Numbers to Excel, and online signatures.' },
    ],
    faqs: [
      {
        question: 'Are PDF files uploaded to remote servers?',
        answer:
          'Standard PDF compression, merging, splitting, and conversion run locally inside your browser RAM without uploading files. Tools with optional external requests (like OCR language weights from CDN) disclose that transparently on the page.',
      },
      {
        question: 'How large a PDF can a phone or laptop browser handle?',
        answer:
          'Desktop Chrome/Edge comfortably handles multi-hundred-MB files; on 4GB mobile phones, keeping combined batch sizes under 80–100MB avoids tab out-of-memory errors.',
      },
    ],
    keywords: ['compress pdf online', 'jpg to pdf', 'merge pdf', 'pdf to excel', 'pdf to word', 'edit pdf'],
  },

  'image-tools': {
    slug: 'image-tools',
    title: 'JPG to PDF & Image Converter Tools',
    metaTitle: 'JPG to PDF & Browser Image Tools Online',
    metaDescription:
      'Convert JPG to PDF online free, compress photos to 20KB or 50KB, decode HEIC or WebP to JPG, remove backgrounds, and crop passport photos.',
    h1: 'JPG to PDF, Resize & Image Converter Tools',
    intro:
      'Eleven browser-based image utilities built on HTML5 Canvas and client-side WebAssembly. Convert JPGs to A4 PDFs, hit exact KB ceilings, turn iPhone HEIC or WebP files into JPG, and prepare printable visa photo sheets privately.',
    subgroups: [
      {
        title: 'JPG to PDF, Format Conversion & Compression',
        description:
          'Convert photos to clean multi-page PDFs, convert modern Apple/Web formats to universal JPG, and hit exact KB limits.',
        tools: [
          { name: 'JPG to PDF Converter', slug: '/image/pics-to-pdf', description: 'Convert JPG to PDF free online—merge JPG, PNG, WebP, and HEIC scans into a sorted A4 PDF.', isPopular: true, badge: 'Popular', iconName: 'Camera' },
          { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', description: 'Shrink portraits cleanly between 20KB and 50KB in baseline JPEG.', isPopular: true, badge: '50KB', iconName: 'Minimize2' },
          { name: 'Compress Image to 20KB', slug: '/image/compress-to-20kb', description: 'Target strict 10–20KB JPEG weights for signatures and small thumbnails.', badge: '20KB', iconName: 'Minimize2' },
          { name: 'Compress Image (Custom KB)', slug: '/image/compress', description: 'Compress JPG, PNG, or WebP with live KB feedback and GPS removal.', iconName: 'Sliders' },
          { name: 'HEIC to JPG Converter', slug: '/image/convert-heic', description: 'Decode Apple iPhone .heic/.heif images cleanly into standard JPG or PNG.', isPopular: true, badge: 'iOS HEIC', iconName: 'Smartphone' },
          { name: 'WebP to JPG Converter', slug: '/image/webp-to-jpg', description: 'Convert .webp images onto solid white #ffffff baseline JPG files.', iconName: 'FileImage' },
          { name: 'PNG to JPG Converter', slug: '/image/png-to-jpg', description: 'Flatten transparent PNG scans onto white JPGs to cut file weight.', iconName: 'FileImage' },
        ],
      },
      {
        title: 'Crop, Resize, Cutout & Passport Studio',
        description:
          'Precise pixel sizing, aspect-ratio cropping, local background segmentation, and international passport cut sheets.',
        tools: [
          { name: 'Passport & Visa Photo Maker', slug: '/image/passport-maker', description: 'Format US/OCI (2x2"), UK/Schengen (35x45mm) & Canada photos with 4x6 and A4 sheets.', isPopular: true, badge: 'Print Sheet', iconName: 'UserCheck' },
          { name: 'Background Remover', slug: '/image/remove-background', description: 'Cut out subjects locally via ONNX segmentation for transparent PNG or solid white/blue JPG.', isPopular: true, badge: 'Local Cutout', iconName: 'Scissors' },
          { name: 'Resize Image Pixels', slug: '/image/resize', description: 'Set exact width/height pixel counts or locked aspect ratio scaling.', iconName: 'Sliders' },
          { name: 'Crop & Rotate Image', slug: '/image/crop', description: 'Crop 1:1, 3.5:4.5, 4:3, or 16:9 ratios and bake upright orientation cleanly.', iconName: 'Crop' },
        ],
      },
    ],
    popularTools: [
      { name: 'JPG to PDF Online Free', slug: '/image/pics-to-pdf', description: 'Arrange JPG scans into an A4 PDF with B&W scan filter options.', badge: 'JPG to PDF', iconName: 'Camera' },
      { name: 'HEIC to JPG Converter', slug: '/image/convert-heic', description: 'Convert iPhone photos without paid Windows codecs.', badge: 'iPhone', iconName: 'Smartphone' },
      { name: 'Passport Photo Maker', slug: '/image/passport-maker', description: 'Build printable 4x6 and A4 photo sheets at 300 DPI.', badge: 'Print Sheet', iconName: 'UserCheck' },
      { name: 'Background Remover', slug: '/image/remove-background', description: 'Replace busy room backgrounds with solid white locally.', badge: 'Local Cutout', iconName: 'Scissors' },
    ],
    relatedCategories: [
      { name: 'PDF Tools', slug: '/pdf-tools', desc: 'Compress PDFs to 100KB/200KB, merge, split, edit, OCR, and unlock files.' },
      { name: 'Office & Apple Tools', slug: '/utility-tools', desc: 'Word to Pages, Pages to Word, Numbers to Excel, and online signatures.' },
    ],
    faqs: [
      {
        question: 'Does Background Remover send my photos to an API?',
        answer:
          'No. Your photo pixels remain strictly in local browser memory; only the ONNX segmentation model weights download from static CDN once on first run.',
      },
      {
        question: 'Can JPG to PDF combine multiple photos into a compact file under 1MB?',
        answer:
          'Yes. Inside /image/pics-to-pdf you can sort photos into order and select Compact (<1MB) or Ultra Small (<500KB) image quality presets.',
      },
    ],
    keywords: ['jpg to pdf free online', 'heic to jpg', 'webp to jpg', 'compress image 50kb', 'passport photo maker'],
  },

  'utility-tools': {
    slug: 'utility-tools',
    title: 'Apple Office Converters, Signatures & Utilities',
    metaTitle: 'Word to Pages, Pages to Word & Tools',
    metaDescription:
      'Convert Word (.docx) to Apple Pages RTF, Apple Pages or Numbers to Word/Excel, draw signatures, scrub EXIF metadata, and print clean PDFs.',
    h1: 'Apple Office Converters, Signatures & Utilities',
    intro:
      'Cross-platform converters bridging Microsoft Office, Apple iWork (Pages & Numbers), HTML, and local privacy utilities without cloud accounts or macOS/Windows lock-in.',
    subgroups: [
      {
        title: 'Apple iWork ↔ Microsoft Office Converters',
        description:
          'Open Mac Pages/Numbers spreadsheets on Windows or prepare Windows Word files cleanly for Apple Pages on macOS and iPad.',
        tools: [
          { name: 'Word to Pages (.docx to RTF)', slug: '/utility/word-to-pages', description: 'Convert Word .docx into clean Apple Pages-ready Rich Text (.rtf) or stripped DOCX in browser.', isPopular: true, badge: 'Word → Pages', iconName: 'FileText' },
          { name: 'Pages to Word (.pages to DOCX)', slug: '/utility/pages-to-word', description: 'Unpack Apple .pages files on Windows/Android directly into editable Word .docx.', isPopular: true, badge: 'Pages → Word', iconName: 'FileText' },
          { name: 'Numbers to Excel (.xlsx)', slug: '/utility/numbers-to-excel', description: 'Extract tables from Apple .numbers containers locally into standard .xlsx workbooks.', isPopular: true, badge: 'Numbers → XLSX', iconName: 'Table' },
        ],
      },
      {
        title: 'Signatures, Privacy Scrubbing & PDF Generators',
        description:
          'Draw transparent signatures, convert HTML/URLs to PDF, remove GPS/author tags, build PDF invoices, and calculate exact date spans.',
        tools: [
          { name: 'Online Signature Maker', slug: '/tools/online-signature-maker', description: 'Draw or type crisp signatures and save transparent PNG, SVG, or white-paper JPG.', isPopular: true, badge: 'Signatures', iconName: 'Edit3' },
          { name: 'HTML & URL to PDF', slug: '/tools/html-to-pdf', description: 'Render pasted HTML locally or fetch public URLs into printable A4 PDFs.', badge: 'HTML/URL', iconName: 'Code2' },
          { name: 'EXIF & PDF Metadata Remover', slug: '/utility/metadata-remover', description: 'Inspect and wipe camera GPS coordinates and PDF author/creator strings locally.', isPopular: true, badge: 'EXIF Scrub', iconName: 'FileCheck' },
          { name: 'Invoice & Rent Receipt PDF', slug: '/utility/invoice-generator', description: 'Generate clean A4 tax invoices, proforma quotes, and rent receipts locally.', iconName: 'Printer' },
          { name: 'Exact Age & Date Calculator', slug: '/utility/age-calculator', description: 'Calculate exact years, months, days, and upcoming birthday or target date spans.', iconName: 'Calendar' },
        ],
      },
    ],
    popularTools: [
      { name: 'Word to Apple Pages Converter', slug: '/utility/word-to-pages', description: 'Convert .docx into editable Apple Pages-ready .rtf files.', badge: 'Word → Pages', iconName: 'FileText' },
      { name: 'Apple Pages to Word (DOCX)', slug: '/utility/pages-to-word', description: 'Open Mac .pages containers as standard Word documents on Windows.', badge: 'Pages → Word', iconName: 'FileText' },
      { name: 'Apple Numbers to Excel', slug: '/utility/numbers-to-excel', description: 'Export .numbers tables into .xlsx without iCloud.', badge: 'Numbers → XLSX', iconName: 'Table' },
      { name: 'Online Signature Maker', slug: '/tools/online-signature-maker', description: 'Draw smooth transparent signatures for PDFs and contracts.', badge: 'Signatures', iconName: 'Edit3' },
    ],
    relatedCategories: [
      { name: 'PDF Tools', slug: '/pdf-tools', desc: 'Compress PDFs to 100KB/200KB, merge, split, edit, OCR, and unlock files.' },
      { name: 'Image & JPG Tools', slug: '/image-tools', desc: 'JPG to PDF converter, HEIC to JPG, 20KB/50KB compression, and passport sheets.' },
    ],
    faqs: [
      {
        question: 'Why does Word to Pages export clean .rtf instead of binary .pages?',
        answer:
          'Modern .pages bundles store proprietary binary protobuf (.iwa) structures that browsers cannot author reliably offline. Standard Rich Text (.rtf) opens natively inside Apple Pages with headings, bold/italic styles, and lists ready to edit and save as .pages.',
      },
      {
        question: 'Can Windows users open .pages and .numbers files directly here?',
        answer:
          'Yes. Both Pages to Word (/utility/pages-to-word) and Numbers to Excel (/utility/numbers-to-excel) unpack the Apple archive locally in Chrome or Edge on Windows without iCloud.',
      },
    ],
    keywords: ['word to pages', 'docx to pages', 'pages to word', 'numbers to excel', 'online signature maker'],
  },
};

export function getCategoryMetadata(slug: string): Metadata {
  const cfg = CATEGORY_REGISTRY[slug];
  if (!cfg) {
    return {
      title: 'Category Not Found | FileZenith',
      robots: { index: false, follow: false },
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com';
  const url = `${siteUrl}/${cfg.slug}`;
  const cleanStem = stripBrandSuffix(cfg.metaTitle || cfg.title);
  const fullTitle = normalizeTitle(cleanStem, true);
  const ogImageUrl = `${siteUrl}/api/og?title=${encodeURIComponent(cleanStem)}&category=${encodeURIComponent('Hub Directory')}&desc=${encodeURIComponent(cfg.metaDescription)}&badge=${encodeURIComponent('Browser Tools')}`;

  return {
    title: metadataTitle(cleanStem),
    description: cfg.metaDescription,
    keywords: cfg.keywords,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description: cfg.metaDescription,
      url,
      siteName: 'FileZenith',
      type: 'website',
      locale: 'en_US',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: cleanStem,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: cfg.metaDescription,
      images: [ogImageUrl],
    },
  };
}
