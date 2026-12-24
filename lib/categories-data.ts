import type { FaqItem } from './faq';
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
  relatedCategories: { name: string; slug: string; desc: string }[];
  faqs: FaqItem[];
  keywords: string[];
}

export const CATEGORY_REGISTRY: Record<string, CategoryConfig> = {
  'pdf-tools': {
    slug: 'pdf-tools',
    title: 'PDF Tools Hub — Compress, Merge, Edit & Convert',
    metaTitle: 'PDF Tools Online — Compress, Merge & Edit',
    metaDescription:
      'Merge, split and compress PDFs, check page dimensions or resize pages to A4 and Letter. Extract text and tables or convert files to Word and Excel.',
    h1: 'Free PDF tools to merge, compress and convert',
    intro:
      'Merge and split PDFs, reduce file size, or prepare a document for printing. Check for mixed paper sizes, separate drawings from reports, and fit scans to A4 or Letter in your browser.',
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
          { name: 'Remove Blank PDF Pages', slug: '/pdf/remove-blank-pages', description: 'Review likely blank scan pages or split a batch at separator sheets.', badge: 'Scan cleanup', iconName: 'FileCheck' },
          { name: 'Organize & Rotate PDF', slug: '/pdf/organize', description: 'Reorder pages visually, rotate sideways scans 90°, and drop blank sheets.', iconName: 'Grid' },
          { name: 'Edit, Sign & Whiteout PDF', slug: '/pdf/edit', description: 'Add typed fields, signatures, drawings, and visual whiteout boxes.', isPopular: true, badge: 'Editor', iconName: 'Edit3' },
        ],
      },
      {
        title: 'Paper Size & Printing',
        description: 'Measure the pages in a merged PDF, sort sheets for different print trays or fit them all to the same paper.',
        tools: [
          { name: 'PDF Page Size Checker', slug: '/pdf/page-size-checker', description: 'See dimensions in mm, inches and points for every page. Save a CSV for the print shop.', iconName: 'Table' },
          { name: 'Split PDF by Paper Size', slug: '/pdf/split-by-paper-size', description: 'Separate A3 and A4 drawings or Letter and Legal sheets. Download the groups and print order.', iconName: 'Split' },
          { name: 'Resize PDF Pages', slug: '/pdf/resize-pages', description: 'Fit mixed sheets to one paper size without cropping. Choose orientation and margins.', iconName: 'Grid' },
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
          { name: 'PDF to JPG / PNG', slug: '/pdf/to-image', description: 'Save individual JPG or PNG pages or download a ZIP.', iconName: 'FileImage' },
          { name: 'PDF OCR Text Extractor', slug: '/pdf/ocr', description: 'Recognize text from scans via local Tesseract WASM (fetches script traineddata from CDN).', badge: 'OCR', iconName: 'FileCheck' },
          { name: 'PDF to Kindle AZW3', slug: '/pdf/pdf-to-azw3', description: 'Compile text PDFs into reflowable .azw3 e-books for USB Kindle sideloading.', badge: 'Kindle', iconName: 'FileCode' },
          { name: 'Password Protect PDF', slug: '/pdf/protect', description: 'Encrypt private PDFs locally with an open password.', iconName: 'Lock' },
          { name: 'Remove PDF Password', slug: '/pdf/remove-password', description: 'Save unlocked PDFs when you hold the valid open password.', iconName: 'Unlock' },
        ],
      },
    ],
    relatedCategories: [
      { name: 'Image & JPG Tools', slug: '/image-tools', desc: 'JPG to PDF converter, HEIC to JPG, 20KB/50KB compression, and passport sheets.' },
      { name: 'Office & Apple Tools', slug: '/utility-tools', desc: 'Word to Pages, Pages to Word, Numbers to Excel, and online signatures.' },
    ],
    faqs: [
      {
        question: "Which PDF tool should I use to combine files and remove pages?",
        answer: "Use Merge PDF to combine the files in the correct order. Then open Organize PDF to move, rotate or delete individual sheets. Review the new page count before sending it.",
        related: { href: "/pdf/merge", label: "Combine PDF documents" },
      },
      {
        question: "How can I tell if my PDF needs OCR or a Word converter?",
        answer: "Try to select one sentence. If you can, PDF to Word can work with that text. If you can select only a full-page image, start with OCR to read the scan.",
        related: { href: "/pdf/ocr", label: "Recognize scanned text" },
      },
      {
        question: "Which tool can fix mixed A4, A3 and Letter pages?",
        answer: "Check the page dimensions first. For printing at original size, split the pages by paper size. For a reading copy on one paper stock, resize a copy instead.",
        related: { href: "/pdf/page-size-checker", label: "Check the paper sizes" },
      },
      {
        question: "How can I prepare a PDF for an upload limit?",
        answer: "Keep only the required pages, combine them if the form expects one file, then set the KB target on the final PDF. Confirm that the smallest printed numbers remain readable.",
        related: { href: "/pdf/compress", label: "Choose a PDF compression target" },
      },
      {
        question: "Why does my phone reload when I open a large PDF?",
        answer: "Page previews and scanned images can need much more memory than the saved PDF occupies. Close other tabs, work in smaller batches or try a computer for long scans.",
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
    h1: 'Convert, resize and compress images',
    intro:
      'Turn iPhone photos into JPGs, combine scans into one PDF or shrink a photo for an online form. You can also prepare passport photos for printing.',
    subgroups: [
      {
        title: 'JPG to PDF, Format Conversion & Compression',
        description:
          'Convert photos to clean multi-page PDFs, convert modern Apple/Web formats to universal JPG, and hit exact KB limits.',
        tools: [
          { name: 'JPG to PDF Converter', slug: '/image/pics-to-pdf', description: 'Convert JPG to PDF free online—merge JPG, PNG, WebP, and HEIC scans into a sorted A4 PDF.', isPopular: true, badge: 'Popular', iconName: 'Camera' },
          { name: 'Exam Photo and Signature Resizer', slug: '/tools/exam-photo-resizer', description: 'Fit a JPG to a form’s pixel dimensions and maximum KB in one step.', iconName: 'Camera' },
          { name: 'Photo and Signature Joiner', slug: '/tools/photo-signature-joiner', description: 'Save a photo and signature together as one JPG for a single upload field.', iconName: 'FileImage' },
          { name: 'Photo Size Checker', slug: '/image/photo-size-checker', description: 'Check pixels, exact KB and format against a form’s rules.', badge: 'Upload check', iconName: 'FileCheck' },
          { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', description: 'Shrink portraits cleanly between 20KB and 50KB in baseline JPEG.', isPopular: true, badge: '50KB', iconName: 'Minimize2' },
          { name: 'Compress Image to 20KB', slug: '/image/compress-to-20kb', description: 'Target strict 10–20KB JPEG weights for signatures and small thumbnails.', badge: '20KB', iconName: 'Minimize2' },
          { name: 'Compress Image (Custom KB)', slug: '/image/compress', description: 'Compress JPG, PNG, or WebP with live KB feedback and GPS removal.', iconName: 'Sliders' },
          { name: 'HEIC to JPG Converter', slug: '/image/convert-heic', description: 'Convert iPhone HEIC and HEIF files to JPG.', isPopular: true, badge: 'iOS HEIC', iconName: 'Smartphone' },
          { name: 'WebP to JPG Converter', slug: '/image/webp-to-jpg', description: 'Convert .webp images onto solid white #ffffff baseline JPG files.', iconName: 'FileImage' },
          { name: 'JPG to PNG Converter', slug: '/image/jpg-to-png', description: 'Convert JPEG photos to PNG locally in your browser.', iconName: 'FileImage' },
          { name: 'JPG to WebP Converter', slug: '/image/jpg-to-webp', description: 'Convert JPEG photos to WebP locally in your browser.', iconName: 'FileImage' },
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
          { name: 'YouTube Thumbnail Downloader', slug: '/social/youtube-thumbnail-downloader', description: 'Compare thumbnail dimensions and download available JPGs from videos and Shorts.', iconName: 'Camera' },
        ],
      },
    ],
    relatedCategories: [
      { name: 'PDF Tools', slug: '/pdf-tools', desc: 'Compress PDFs to 100KB/200KB, merge, split, edit, OCR, and unlock files.' },
      { name: 'Office & Apple Tools', slug: '/utility-tools', desc: 'Word to Pages, Pages to Word, Numbers to Excel, and online signatures.' },
    ],
    faqs: [
      {
        question: "Should I crop, resize or compress a photo first?",
        answer: "Crop to the required shape first. Resize to the required pixels, then compress only if the file is still too large. Check the final width, height and file size together.",
        related: { href: "/image/crop", label: "Choose the crop ratio" },
      },
      {
        question: "Which tool can make a photo fit an online application?",
        answer: "For a KB limit, use image compression. For a width and height in pixels, use Resize Image. If you need a printed portrait of a specific physical size, use Passport Photo Maker.",
        related: { href: "/image/resize", label: "Set the pixel dimensions" },
      },
      {
        question: "How do I make an iPhone photo work on a site that only accepts JPG?",
        answer: "If the filename ends in .heic or .heif, convert it to JPG and try the new copy. Check for a separate file-size limit before uploading.",
        related: { href: "/image/convert-heic", label: "Convert HEIC to JPG" },
      },
      {
        question: "Which image format should I use to keep a transparent background?",
        answer: "Use PNG for a transparent cutout. JPG fills the transparent area with a solid color. Check the saved PNG on a contrasting background before placing it in a document.",
        related: { href: "/image/remove-background", label: "Create a transparent cutout" },
      },
      {
        question: "Can I combine several phone scans into one document?",
        answer: "Yes. Arrange the photos in reading order, rotate any sideways scans and choose a paper size. Check the corners of each page in the final PDF.",
        related: { href: "/image/pics-to-pdf", label: "Combine scans as a PDF" },
      },
    ],
    keywords: ['jpg to pdf free online', 'heic to jpg', 'webp to jpg', 'compress image 50kb', 'passport photo maker'],
  },

  'utility-tools': {
    slug: 'utility-tools',
    title: 'Apple Office converters and document tools',
    metaTitle: 'Word to Pages, Pages to Word & Tools',
    metaDescription:
      'Convert Word (.docx) to Apple Pages RTF, Apple Pages or Numbers to Word/Excel, draw signatures, scrub EXIF metadata, and print clean PDFs.',
    h1: 'Apple Office converters and document tools',
    intro:
      'Open Apple Pages in Word, move a Numbers spreadsheet to Excel or make a signature for a form. You can also save a webpage as a PDF and remove file metadata.',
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
          { name: 'Strong Password Generator', slug: '/utility/password-generator', description: 'Create random passwords and memorable word passphrases locally via Web Crypto.', iconName: 'Lock' },
        ],
      },
    ],
    relatedCategories: [
      { name: 'PDF Tools', slug: '/pdf-tools', desc: 'Compress PDFs to 100KB/200KB, merge, split, edit, OCR, and unlock files.' },
      { name: 'Image & JPG Tools', slug: '/image-tools', desc: 'JPG to PDF converter, HEIC to JPG, 20KB/50KB compression, and passport sheets.' },
    ],
    faqs: [
      {
        question: "Which converter do I need for an Apple file on a Windows computer?",
        answer: "Use Pages to Word for a .pages document and Numbers to Excel for a .numbers spreadsheet. Check the extension on the original attachment before choosing a tool.",
        related: { href: "/utility/pages-to-word", label: "Convert a Pages attachment" },
      },
      {
        question: "Can I open an Apple spreadsheet without installing Numbers?",
        answer: "Choose the original .numbers workbook and export it to XLSX. Open the file in a spreadsheet editor and compare totals, dates and sheet names.",
        related: { href: "/utility/numbers-to-excel", label: "Convert Numbers to Excel" },
      },
      {
        question: "How do I put a signature on an invoice?",
        answer: "Download a transparent PNG from Signature Maker, then add it to a copy of the invoice using a PDF editor. Check that the mark does not cover a line item or the total.",
        related: { href: "/tools/online-signature-maker", label: "Create a signature image" },
      },
      {
        question: "How can I check a document for hidden personal information?",
        answer: "Inspect the metadata for author names and other document properties. After saving a cleaned copy, also review the visible content and filename before sharing it.",
        related: { href: "/utility/metadata-remover", label: "Inspect file metadata" },
      },
      {
        question: "Which tool turns a webpage into a printable document?",
        answer: "Use HTML to PDF for a public URL, HTML file or pasted code. If the page requires a login, print it from the browser where you are already signed in.",
        related: { href: "/tools/html-to-pdf", label: "Prepare a webpage for printing" },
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
  const ogImageUrl = `${siteUrl}/filezenith-og.png`;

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
