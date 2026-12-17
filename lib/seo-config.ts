import type { Metadata } from 'next';
import { TOOL_DEEP_DIVES } from './tool-deep-dives';
import { metadataTitle, normalizeTitle, stripBrandSuffix } from './seo-title';
import { NOINDEX_SLUGS } from './noindex-slugs';

export interface ComparisonRow {
  feature: string;
  filezenith: string;
  standardCloud: string;
}

export interface ToolSEO {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  keywords: string[];
  category: 'pdf' | 'image' | 'utility';
  howToSteps: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  comparisonTable?: ComparisonRow[];
}

export const SEO_REGISTRY: Record<string, ToolSEO> = {
  '/pdf/compress': {
    slug: '/pdf/compress',
    title: 'Compress PDF Online Without Uploading',
    metaTitle: 'Compress PDF to Target KB Size Online',
    description:
      'Reduce PDF file size in your browser for 100KB, 200KB, 300KB, 500KB, or 1MB upload limits without sending documents to remote servers.',
    keywords: [
      'compress pdf online',
      'reduce pdf size',
      'compress pdf under 500kb',
      'compress pdf 300kb',
      'shrink pdf in browser',
    ],
    category: 'pdf',
    howToSteps: [
      { title: 'Select PDF file', text: 'Drop or pick any local PDF document up to your browser memory limit.' },
      { title: 'Pick compression target', text: 'Choose Standard, Strong, or type an exact KB ceiling such as 200KB or 500KB.' },
      { title: 'Preview & download', text: 'Check legible text sharpness and estimated output size before saving.' },
    ],
    faqs: [
      {
        question: 'Can I compress a PDF under 300KB, 500KB, or 1MB here?',
        answer:
          'You can either click a quick preset (100KB, 200KB, 300KB, 500KB, or 1MB) or drag the quality and DPI sliders manually to fit a specific portal or email cap.',
      },
      {
        question: 'Why do scanned PDFs shrink more than digital text PDFs?',
        answer:
          'Digital text PDFs store compact font glyphs, whereas scanner PDFs embed full-resolution bitmap pages. Lowering render DPI (for example 150 DPI to 110 DPI) dramatically reduces scanned file bytes.',
      },
      {
        question: 'Does heavy compression remove selectable text?',
        answer:
          'Rasterizing pages to hit a strict KB target flattens text into JPEG images. For text-heavy contracts where copy-paste must remain active, keep vector streams enabled and use standard stream cleanup.',
      },
    ],
    comparisonTable: [
      { feature: 'Processing Location', filezenith: 'Local browser engine', standardCloud: 'Uploaded to remote server' },
      { feature: 'Target KB Slider', filezenith: 'Exact KB & DPI presets', standardCloud: 'Fixed Low / Medium / High' },
      { feature: 'Login & Watermark', filezenith: 'None required', standardCloud: 'Daily limits or account wall' },
    ],
  },

  '/pdf/compress-to-100kb': {
    slug: '/pdf/compress-to-100kb',
    title: 'Compress PDF to 100KB or Less',
    metaTitle: 'Compress PDF to 100KB Online Cleanly',
    description:
      'Shrink 1-to-2 page PDF certificates, forms, and receipts under 100KB directly in your browser without sending files to cloud servers.',
    keywords: ['compress pdf to 100kb', 'pdf reducer under 100kb', '100kb pdf compressor'],
    category: 'pdf',
    howToSteps: [
      { title: 'Load your PDF', text: 'Select your scanned form, receipt, or single-page certificate PDF.' },
      { title: 'Auto-fit under 100KB', text: 'Balances page resolution and JPEG quality toward 90-100KB.' },
      { title: 'Inspect & save', text: 'Zoom in on signatures and numbers before saving the final PDF.' },
    ],
    faqs: [
      {
        question: 'Why does a 10-page PDF look blurry under 100KB?',
        answer:
          'Fitting 10 image pages inside 100KB leaves less than 10KB per page. For multi-page bundles over 4 sheets, split unneeded pages first using Split PDF or choose a 200KB-500KB target.',
      },
      {
        question: 'What DPI works best for 100KB single-page scans?',
        answer:
          'Most single-page A4 black-and-white or lightly colored documents remain clearly readable at 96-120 DPI in grayscale.',
      },
    ],
    comparisonTable: [
      { feature: 'Target Calibration', filezenith: 'Iterative loop under 100KB', standardCloud: 'Single rough pass' },
      { feature: 'Server Upload', filezenith: 'Stays on your device', standardCloud: 'Uploaded to external servers' },
      { feature: 'Readability Check', filezenith: 'Preview output bytes first', standardCloud: 'Download blind' },
    ],
  },

  '/pdf/compress-to-200kb': {
    slug: '/pdf/compress-to-200kb',
    title: 'Compress PDF to 200KB Online',
    metaTitle: 'Compress PDF to 200KB Online Free',
    description:
      'Compress PDFs under 200KB locally in Chrome or mobile browsers for college applications, web forms, resumes, and tax attachments.',
    keywords: ['compress pdf to 200kb', 'reduce pdf below 200kb', '200kb pdf converter'],
    category: 'pdf',
    howToSteps: [
      { title: 'Choose PDF document', text: 'Open your 1-4 page certificate or application PDF in the drop zone.' },
      { title: 'Run 200KB target pass', text: 'Adjusts raster DPI and chroma sampling cleanly without uploading files.' },
      { title: 'Download final file', text: 'Verify the exact kilobyte count stays below 200KB before upload.' },
    ],
    faqs: [
      {
        question: 'Is 200KB safe for 2-to-3 page scanned documents?',
        answer:
          'Two or three A4 scanned pages usually look crisp between 150KB and 195KB at 120-150 DPI. Larger 6+ page PDFs may require grayscale mode.',
      },
      {
        question: 'Why does Windows show 201 KB while the browser shows 196 KB?',
        answer:
          'Operating systems differ between binary KiB (1024 bytes) and decimal KB (1000 bytes). Upload validators may check either, so aiming for 185-190 KB prevents edge-case rejections.',
      },
    ],
    comparisonTable: [
      { feature: 'Byte Target', filezenith: 'Strict sub-200KB output', standardCloud: 'Variable percentage drop' },
      { feature: 'File Handling', filezenith: 'Processed locally in RAM', standardCloud: 'Server-side queue' },
      { feature: 'Cost', filezenith: 'Free without page caps', standardCloud: 'Two-file hourly limit' },
    ],
  },

  '/pdf/merge': {
    slug: '/pdf/merge',
    title: 'Merge Multiple PDF Files in Order',
    metaTitle: 'Merge PDF Files Online in Browser Order',
    description:
      'Combine two or more PDFs into one ordered document inside your browser. Reorder sheets before exporting without remote file uploads.',
    keywords: ['merge pdf online', 'combine pdf files', 'join pdf pages local'],
    category: 'pdf',
    howToSteps: [
      { title: 'Add PDF files', text: 'Pick multiple PDFs from your computer or phone storage in any order.' },
      { title: 'Sort file order', text: 'Drag cards up or down to set the exact sequence of chapters or documents.' },
      { title: 'Merge & download', text: 'Join all page trees locally using pdf-lib and save the combined PDF.' },
    ],
    faqs: [
      {
        question: 'Is there a hard file count limit when merging?',
        answer:
          'There is no server limit because merging happens in browser RAM. On 4GB mobile phones, keep total combined inputs under 80-100MB to avoid tab crashes.',
      },
      {
        question: 'Can password-protected PDFs be merged?',
        answer:
          'Encrypted PDFs must be unlocked first with Remove PDF Password (using your known open password) so pdf-lib can read the page dictionary.',
      },
    ],
    comparisonTable: [
      { feature: 'Upload Privacy', filezenith: 'Merged in local memory', standardCloud: 'Documents uploaded to cloud' },
      { feature: 'Page Ordering', filezenith: 'Drag-and-drop sequence', standardCloud: 'Fixed upload order or paid' },
      { feature: 'Vector Quality', filezenith: 'Preserves original streams', standardCloud: 'May re-compress text' },
    ],
  },

  '/pdf/combine-marksheets': {
    slug: '/pdf/combine-marksheets',
    title: 'Merge Academic Transcripts into One A4 PDF',
    metaTitle: 'Merge Transcripts & Marksheets to A4 PDF',
    description:
      'Combine semester transcripts, diplomas, and camera scans into one uniform A4 PDF sized under 500KB for university admission portals.',
    keywords: ['combine transcripts into one pdf', 'merge semester marksheets pdf', 'university pdf merger'],
    category: 'pdf',
    howToSteps: [
      { title: 'Upload transcript files', text: 'Add semester PDFs or smartphone photos together.' },
      { title: 'Order chronologically', text: 'Place diplomas and semester sheets in application sequence.' },
      { title: 'Normalize & export', text: 'Align page widths to A4 portrait and compress under 500KB or 1MB if needed.' },
    ],
    faqs: [
      {
        question: 'Why do phone scans and official PDFs look uneven when merged normally?',
        answer:
          'Camera scans are often 3000px wide while downloaded PDFs are 595pt A4. Normalizing every page width prevents sudden zoom jumps inside portal viewers.',
      },
      {
        question: 'What target size do university portals normally require?',
        answer:
          'Most academic application portals cap combined transcript packets between 300KB and 2MB; check your university upload instructions before submitting.',
      },
    ],
    comparisonTable: [
      { feature: 'Mixed PDF + JPG', filezenith: 'Unified in one pass', standardCloud: 'Requires separate converter' },
      { feature: 'Page Scaling', filezenith: 'Uniform A4 normalization', standardCloud: 'Mismatched page widths' },
      { feature: 'Document Privacy', filezenith: 'Browser-local processing', standardCloud: 'Academic files stored remotely' },
    ],
  },

  '/pdf/split': {
    slug: '/pdf/split',
    title: 'Split PDF Pages or Extract Ranges',
    metaTitle: 'Split PDF & Extract Specific Pages',
    description:
      'Extract exact page numbers, split a large PDF into individual files, or save specific ranges locally in your browser without watermarks.',
    keywords: ['split pdf online', 'extract pdf pages', 'separate pdf pages free'],
    category: 'pdf',
    howToSteps: [
      { title: 'Open PDF file', text: 'Load any multi-page PDF to inspect total page count.' },
      { title: 'Choose range or mode', text: 'Type exact pages (for example 1-3, 5, 8-10) or split every page into separate PDFs.' },
      { title: 'Download result', text: 'Save a single extracted PDF or a ZIP bundle of separated sheets.' },
    ],
    faqs: [
      {
        question: 'How do I extract non-consecutive pages like 1, 4, and 7-9?',
        answer:
          'Use comma-separated page numbers and hyphenated ranges (1, 4, 7-9) to produce a clean new PDF containing only those sheets.',
      },
      {
        question: 'Does splitting re-compress text or embedded images?',
        answer:
          'Page extraction copies the underlying PDF page objects verbatim without re-encoding images or downgrading text sharpness.',
      },
    ],
    comparisonTable: [
      { feature: 'Output Quality', filezenith: 'Lossless page copying', standardCloud: 'Often re-renders pages' },
      { feature: 'Range Selection', filezenith: 'Custom ranges or all pages', standardCloud: 'Fixed splits on free tier' },
      { feature: 'Confidentiality', filezenith: 'Zero server upload', standardCloud: 'File parsed remotely' },
    ],
  },

  '/pdf/organize': {
    slug: '/pdf/organize',
    title: 'Reorder, Rotate & Delete PDF Pages',
    metaTitle: 'Organize, Reorder & Rotate PDF Pages',
    description:
      'Rearrange PDF pages visually, rotate sideways scanner sheets, and remove blank or duplicate pages directly inside your browser.',
    keywords: ['organize pdf pages', 'rotate pdf pages', 'delete pages from pdf', 'reorder pdf'],
    category: 'pdf',
    howToSteps: [
      { title: 'Load pages grid', text: 'Render thumbnails of all pages locally in your browser.' },
      { title: 'Drag, rotate, or delete', text: 'Reorder cards, fix upside-down scans in 90-degree steps, or drop extra sheets.' },
      { title: 'Export clean PDF', text: 'Rebuild the PDF catalog in your updated order and save immediately.' },
    ],
    faqs: [
      {
        question: 'Are rotated pages saved permanently?',
        answer:
          'Yes. Page rotation flags are written directly into each page dictionary in the exported PDF so Adobe Acrobat, Chrome, and Preview open pages upright.',
      },
      {
        question: 'Can I preview scanned thumbnails before deleting a page?',
        answer:
          'Yes, page thumbnails render cleanly in a grid first so you do not remove an important annexure by mistake.',
      },
    ],
    comparisonTable: [
      { feature: 'Thumbnails', filezenith: 'Rendered via local PDF.js', standardCloud: 'Generated on remote server' },
      { feature: 'Page Rotation', filezenith: 'Per-page 90-degree steps', standardCloud: 'Often document-wide only' },
      { feature: 'File Caps', filezenith: 'Bounded only by device RAM', standardCloud: 'Restricted free page counts' },
    ],
  },

  '/pdf/edit': {
    slug: '/pdf/edit',
    title: 'Edit PDF Text, Sign & Whiteout Online',
    metaTitle: 'Edit PDF, Sign & Whiteout in Browser',
    description:
      'Type text on PDF forms, draw handwritten signatures, highlight lines, or add whiteout boxes in your browser without server uploads.',
    keywords: ['edit pdf online', 'sign pdf browser', 'whiteout pdf free', 'annotate pdf'],
    category: 'pdf',
    howToSteps: [
      { title: 'Open PDF canvas', text: 'Load any editable or scanned form into the browser page editor.' },
      { title: 'Add annotations', text: 'Place text fields, insert your signature image or drawing, or mask mistakes with whiteout.' },
      { title: 'Save edited copy', text: 'Bake annotations into the PDF and save the updated document.' },
    ],
    faqs: [
      {
        question: 'Does whiteout delete underlying PDF text completely?',
        answer:
          'Standard whiteout patches draw opaque rectangles over content; for irreversible removal of sensitive numbers on text PDFs, flatten the pages via PDF to Image and back to PDF.',
      },
      {
        question: 'Can I add a transparent signature to a PDF?',
        answer:
          'Draw with mouse or touch directly on the sheet or insert a clean transparent PNG generated with our Online Signature Maker.',
      },
    ],
    comparisonTable: [
      { feature: 'Form Privacy', filezenith: 'Signed locally in browser', standardCloud: 'Document cached on cloud' },
      { feature: 'Watermarks', filezenith: 'Clean unbranded export', standardCloud: 'Paywall removes watermark' },
      { feature: 'Account Requirement', filezenith: 'Immediate browser editor', standardCloud: 'Forced sign-up at save' },
    ],
  },

  '/pdf/pdf-to-excel': {
    slug: '/pdf/pdf-to-excel',
    title: 'Convert PDF Tables to Excel (XLSX)',
    metaTitle: 'PDF to Excel Converter Online (XLSX)',
    description:
      'Extract text rows and structured columns from bank statements, invoices, and reports into editable XLSX spreadsheets inside your browser.',
    keywords: ['pdf to excel converter', 'convert pdf table to xlsx', 'pdf statement to excel'],
    category: 'pdf',
    howToSteps: [
      { title: 'Upload digital PDF', text: 'Select a PDF containing selectable text tables, invoices, or statements.' },
      { title: 'Detect rows & columns', text: 'Coordinate grouping aligns X/Y text positions into clean spreadsheet cells.' },
      { title: 'Download XLSX', text: 'Open the generated Excel workbook in Microsoft Excel, Numbers, or Google Sheets.' },
    ],
    faqs: [
      {
        question: 'Why did a scanned photo PDF produce empty Excel rows?',
        answer:
          'Scanned PDFs contain flat images with zero embedded text coordinates. Run image scans through PDF OCR first to extract raw text.',
      },
      {
        question: 'Are multi-page bank statements kept confidential?',
        answer:
          'Parsing uses PDF.js coordinate extraction and SheetJS inside browser memory; account numbers and balances are never sent over the network.',
      },
    ],
    comparisonTable: [
      { feature: 'Financial Data Privacy', filezenith: 'Parsed inside browser RAM', standardCloud: 'Statements sent to servers' },
      { feature: 'Output Format', filezenith: 'Native .xlsx workbook', standardCloud: 'Often CSV-only on free tier' },
      { feature: 'Page Quotas', filezenith: 'No daily quota walls', standardCloud: '2 conversions per day limit' },
    ],
  },

  '/pdf/pdf-to-word': {
    slug: '/pdf/pdf-to-word',
    title: 'Convert PDF to Editable Word (DOCX)',
    metaTitle: 'PDF to Word Converter (DOCX) in Browser',
    description:
      'Turn selectable text PDFs into clean Word DOCX documents in your browser without sending resumes, legal drafts, or contracts to cloud servers.',
    keywords: ['pdf to word converter', 'convert pdf to docx', 'editable docx from pdf'],
    category: 'pdf',
    howToSteps: [
      { title: 'Choose your PDF', text: 'Load a text-based PDF resume, agreement, or article locally.' },
      { title: 'Reconstruct paragraphs', text: 'Extracts text lines and groups blocks into editable DOCX paragraphs.' },
      { title: 'Download Word file', text: 'Save the generated .docx document and refine layout in Word or Pages.' },
    ],
    faqs: [
      {
        question: 'Can scanned PDF images convert cleanly to editable Word text?',
        answer:
          'Pure scanned image PDFs have no embedded text layer. Extract the text using PDF OCR first, or expect slight layout differences on dense multi-column forms.',
      },
      {
        question: 'Do fonts match 100% after conversion?',
        answer:
          'Paragraph structure and text content transfer accurately; custom embedded print fonts fall back cleanly to editable system fonts inside Word.',
      },
    ],
    comparisonTable: [
      { feature: 'Draft Privacy', filezenith: 'Local text extraction', standardCloud: 'Uploaded to third-party API' },
      { feature: 'Result Format', filezenith: 'Standard .docx XML file', standardCloud: 'Restricted free downloads' },
      { feature: 'Account Wall', filezenith: 'Zero login needed', standardCloud: 'Sign-in after processing' },
    ],
  },

  '/pdf/word-to-pdf': {
    slug: '/pdf/word-to-pdf',
    title: 'Convert Word (DOCX) to PDF Online',
    metaTitle: 'Word to PDF Converter (DOCX to PDF)',
    description:
      'Convert Microsoft Word DOCX documents into fixed-layout PDFs inside your browser for job applications, contracts, and client sharing.',
    keywords: ['word to pdf converter', 'docx to pdf browser', 'convert docx to pdf free'],
    category: 'pdf',
    howToSteps: [
      { title: 'Select DOCX file', text: 'Pick any .docx resume, cover letter, or academic project file.' },
      { title: 'Render pages locally', text: 'HTML structure and headings paginate onto clean A4 sheets.' },
      { title: 'Save final PDF', text: 'Inspect margins and download a portable PDF file.' },
    ],
    faqs: [
      {
        question: 'Does this support older .doc binary files from Office 2003?',
        answer:
          'Browser unpacking requires modern OOXML .docx containers. Re-save legacy .doc files as .docx in Word or LibreOffice first.',
      },
      {
        question: 'Could custom Word fonts look slightly different?',
        answer:
          'Yes. Browsers substitute proprietary desktop fonts not installed locally with standard sans/serif faces, which can shift tight single-page resumes by a few pixels.',
      },
    ],
    comparisonTable: [
      { feature: 'Document Security', filezenith: 'Unpacked locally in browser', standardCloud: 'Uploaded to cloud Word engine' },
      { feature: 'Watermarks', filezenith: 'None added', standardCloud: 'Clean tier often paid' },
      { feature: 'Mobile Compatibility', filezenith: 'Works in mobile Chrome/Safari', standardCloud: 'Same upload workflow' },
    ],
  },

  '/pdf/to-image': {
    slug: '/pdf/to-image',
    title: 'Convert PDF Pages to JPG or PNG Images',
    metaTitle: 'PDF to JPG & PNG Image Converter',
    description:
      'Export PDF pages as crisp JPG or PNG images with selectable 72 to 300 DPI resolution in your browser and download individually or as ZIP.',
    keywords: ['pdf to jpg converter', 'pdf to png', 'extract pdf pages as images'],
    category: 'pdf',
    howToSteps: [
      { title: 'Load PDF document', text: 'Drop any multi-page or single-page PDF into the viewer.' },
      { title: 'Set DPI & format', text: 'Choose JPG for lighter uploads or lossless PNG for diagrams, from 72 to 300 DPI.' },
      { title: 'Save images or ZIP', text: 'Download individual pages directly or bundle all pages in a single ZIP archive.' },
    ],
    faqs: [
      {
        question: 'Which DPI setting should I use for email vs print?',
        answer:
          '150 DPI is crisp for screen reading and moderate KB sizes; 200-300 DPI suits print shops or high-detail diagram exports.',
      },
      {
        question: 'Why does high-DPI PNG create big files on long PDFs?',
        answer:
          'A 300 DPI full A4 PNG can exceed 3-6MB per page. Pick JPG at 85% quality or 150 DPI if uploading to web forms.',
      },
    ],
    comparisonTable: [
      { feature: 'Resolution Control', filezenith: '72 to 300 DPI selector', standardCloud: 'Fixed default resolution' },
      { feature: 'Bulk Export', filezenith: 'One-click ZIP archive', standardCloud: 'Single page or paid ZIP' },
      { feature: 'File Confidentiality', filezenith: 'Rendered via local Canvas', standardCloud: 'Uploaded to server' },
    ],
  },

  '/pdf/ocr': {
    slug: '/pdf/ocr',
    title: 'Extract Text from Scanned PDFs (OCR)',
    metaTitle: 'PDF OCR Text Extractor in Browser',
    description:
      'Read editable text from scanned PDFs and receipts locally using Tesseract WebAssembly OCR without uploading sensitive documents.',
    keywords: ['pdf ocr online', 'extract text from scanned pdf', 'browser ocr'],
    category: 'pdf',
    howToSteps: [
      { title: 'Pick language & PDF', text: 'Load a scanned PDF and choose the document script.' },
      { title: 'Run OCR recognition', text: 'Downloads the compact Tesseract traineddata file once and recognizes characters per page locally.' },
      { title: 'Copy or save text', text: 'Copy clean extracted text or export to a TXT/DOCX draft.' },
    ],
    faqs: [
      {
        question: 'Does PDF OCR make network requests during setup?',
        answer:
          'The Tesseract language model file (~4-15MB depending on script) is fetched once from a public static CDN and cached, while your PDF bytes stay inside browser memory.',
      },
      {
        question: 'What affects OCR accuracy on phone scans?',
        answer:
          'Blurred lighting, skewed camera angles, and handwritten cursive reduce accuracy. Keep pages flat under bright lighting for clean optical character recognition.',
      },
    ],
    comparisonTable: [
      { feature: 'Document Transfer', filezenith: 'PDF stays in browser RAM', standardCloud: 'Full scan sent to cloud OCR' },
      { feature: 'CDN Assets', filezenith: 'Traineddata fetched on demand', standardCloud: 'Server hosts engine & file' },
      { feature: 'Page Caps', filezenith: 'Limited only by CPU/RAM', standardCloud: 'Strict 3-page free quota' },
    ],
  },

  '/pdf/protect': {
    slug: '/pdf/protect',
    title: 'Password Protect & Encrypt a PDF',
    metaTitle: 'Password Protect & Encrypt PDF Locally',
    description:
      'Lock salary slips, financial reports, and legal PDFs with an open password inside your browser before emailing or sharing them.',
    keywords: ['password protect pdf', 'encrypt pdf online', 'lock pdf with password'],
    category: 'pdf',
    howToSteps: [
      { title: 'Select PDF document', text: 'Pick an unprotected PDF document from your computer or phone.' },
      { title: 'Set strong open password', text: 'Type your encryption passphrase cleanly (note: lost passwords cannot be recovered).' },
      { title: 'Encrypt & save', text: 'Apply standard PDF password encryption locally and save the locked file.' },
    ],
    faqs: [
      {
        question: 'Can you recover my PDF if I forget the password I set?',
        answer:
          'No. Encryption keys are never transmitted or logged anywhere, so keep a copy of both the password and original unlocked PDF.',
      },
      {
        question: 'Will standard PDF readers on iOS, Android, and Windows ask for the password?',
        answer:
          'Yes, standard Adobe Acrobat, Apple Preview, Chrome, and mobile PDF viewers enforce the open-password prompt.',
      },
    ],
    comparisonTable: [
      { feature: 'Key Exposure', filezenith: 'Password stays in browser', standardCloud: 'Plaintext PDF + key sent online' },
      { feature: 'Encryption Speed', filezenith: 'Local encryption in browser', standardCloud: 'Server upload & download cycle' },
      { feature: 'File Caps', filezenith: 'Free without registration', standardCloud: 'Monthly limit after 1-2 locks' },
    ],
  },

  '/pdf/remove-password': {
    slug: '/pdf/remove-password',
    title: 'Unlock Password-Protected PDFs You Own',
    metaTitle: 'Remove PDF Password (With Open Password)',
    description:
      'Remove open-password prompts from bank statements, invoices, and utility bills you already hold the password for—locally in your browser.',
    keywords: ['remove pdf password', 'unlock pdf statement', 'decrypt pdf locally'],
    category: 'pdf',
    howToSteps: [
      { title: 'Load locked PDF', text: 'Open your password-protected bill, payslip, or credit card statement.' },
      { title: 'Enter known password', text: 'Supply the legitimate open password required to unlock the document.' },
      { title: 'Save unlocked copy', text: 'Strip the prompt and download a standard unencrypted PDF ready for printing or merging.' },
    ],
    faqs: [
      {
        question: 'Can this tool crack or bypass an unknown PDF password?',
        answer:
          'No. You must enter the valid open password to decrypt the file streams; brute-force password cracking is neither possible nor supported.',
      },
      {
        question: 'Why unlock a bank statement before merging PDFs?',
        answer:
          'PDF mergers and online upload portals reject encrypted PDF streams automatically. Saving a clean unlocked copy prevents merge failures.',
      },
    ],
    comparisonTable: [
      { feature: 'Statement Security', filezenith: 'Decrypted inside local RAM', standardCloud: 'Sensitive PDF + password sent online' },
      { feature: 'Merge Readiness', filezenith: 'Clears upload locks safely', standardCloud: 'Upload risk for banking docs' },
      { feature: 'Usage Requirement', filezenith: 'Valid owner password required', standardCloud: 'Valid owner password required' },
    ],
  },

  '/pdf/pdf-to-azw3': {
    slug: '/pdf/pdf-to-azw3',
    title: 'Convert PDF E-Books to Kindle AZW3',
    metaTitle: 'PDF to AZW3 Kindle E-Book Converter',
    description:
      'Convert reflowable text PDFs into Amazon Kindle KF8/AZW3 files in your browser for USB sideloading without Send-to-Kindle limits.',
    keywords: ['pdf to azw3 converter', 'convert pdf to kindle azw3', 'pdf to kf8 local'],
    category: 'pdf',
    howToSteps: [
      { title: 'Open PDF book', text: 'Select a text-based PDF e-book or study manual cleanly in your browser.' },
      { title: 'Set Kindle metadata', text: 'Adjust chapter breaks, title, and author metadata if needed.' },
      { title: 'Build AZW3 file', text: 'Download the .azw3 package and copy it to your Kindle /documents folder via USB.' },
    ],
    faqs: [
      {
        question: 'Does AZW3 conversion work on image-scanned textbook PDFs?',
        answer:
          'Best results happen with selectable text PDFs so chapters reflow neatly on 6-inch screens. Image-only scans cannot reflow text sizes dynamically.',
      },
      {
        question: 'Can Amazon DRM-locked files be converted?',
        answer:
          'Only DRM-free user PDFs are supported cleanly in the browser parser.',
      },
    ],
    comparisonTable: [
      { feature: 'E-Book Privacy', filezenith: 'Compiled locally to AZW3', standardCloud: 'Entire book uploaded to servers' },
      { feature: 'Output Format', filezenith: 'Reflowable KF8 / AZW3', standardCloud: 'Requires email delivery setup' },
      { feature: 'File Size Caps', filezenith: 'Supports large study manuals', standardCloud: '50MB Send-to-Kindle cap' },
    ],
  },

  '/image/compress': {
    slug: '/image/compress',
    title: 'Compress Images to Exact KB Targets',
    metaTitle: 'Compress JPG, PNG & WebP Under Exact KB',
    description:
      'Reduce JPG, PNG, and WebP file weight in your browser with target KB feedback for passport photos, websites, and web form uploads.',
    keywords: ['compress image online', 'reduce image size in kb', 'photo size reducer'],
    category: 'image',
    howToSteps: [
      { title: 'Pick image files', text: 'Drop JPG, PNG, or WebP photos from phone or computer.' },
      { title: 'Set KB or quality level', text: 'Choose a strict KB limit or drag compression percentage with live preview.' },
      { title: 'Download lighter photo', text: 'Verify clarity and exact KB readout before saving locally.' },
    ],
    faqs: [
      {
        question: 'Does compressing PNG screenshots to JPG shrink size more?',
        answer:
          'Yes. Converting an uncompressed PNG photograph to JPG with white background fill frequently drops file weight by 60-85% while looking identical on web forms.',
      },
      {
        question: 'Does image compression strip phone GPS data automatically?',
        answer:
          'Yes, re-encoding onto an HTML5 Canvas omits EXIF location tags unless explicitly kept, protecting privacy when sharing photos.',
      },
    ],
    comparisonTable: [
      { feature: 'Privacy', filezenith: 'Re-encoded on local Canvas', standardCloud: 'Uploaded to image CDN servers' },
      { feature: 'Live KB Check', filezenith: 'Real byte count preview', standardCloud: 'Unknown output size until saved' },
      { feature: 'EXIF Scrubbing', filezenith: 'Drops hidden GPS location tags', standardCloud: 'May keep metadata' },
    ],
  },

  '/image/compress-to-20kb': {
    slug: '/image/compress-to-20kb',
    title: 'Compress Image to 20KB Online (10–20KB)',
    metaTitle: 'Compress Image to 20KB Online in Browser',
    description:
      'Shrink signatures, avatars, and application thumbnails safely under 20KB in JPG format directly inside your browser without blurry distortion.',
    keywords: ['compress image to 20kb', 'resize photo under 20kb', 'jpg size 10kb to 20kb'],
    category: 'image',
    howToSteps: [
      { title: 'Select photo or signature', text: 'Open your scanned signature, profile photo, or thumbnail image.' },
      { title: 'Auto-fit 10-20KB ceiling', text: 'Balances pixel dimensions and JPEG quality to land safely between 12KB and 19.5KB.' },
      { title: 'Inspect & save JPG', text: 'Confirm sharp lines and sub-20KB file weight before upload.' },
    ],
    faqs: [
      {
        question: 'Why does a 12MP phone photo need dimension scaling to reach 20KB?',
        answer:
          'A 4000x3000px image holds 12 million pixels; even extreme JPEG compression breaks apart before reaching 20KB. Scaling down cleanly (e.g. 200-500px wide) keeps lines sharp inside 20KB.',
      },
      {
        question: 'What if a form says minimum 10KB and my image compressed to 7KB?',
        answer:
          'Simple white-background ink lines compress tiny. Raise quality slightly or increase canvas dimensions (such as 400x200px) to stay comfortably inside 12-18KB.',
      },
    ],
    comparisonTable: [
      { feature: 'Range Control', filezenith: 'Hits 10-20KB safely', standardCloud: 'Drops under 10KB min limit' },
      { feature: 'Aspect Lock', filezenith: 'Adaptive proportional scale', standardCloud: 'Manual pixel trial and error' },
      { feature: 'Privacy', filezenith: 'Client-side browser Canvas', standardCloud: 'Personal scans stored online' },
    ],
  },

  '/image/compress-to-50kb': {
    slug: '/image/compress-to-50kb',
    title: 'Compress Image to 50KB Online (20–50KB)',
    metaTitle: 'Compress Image to 50KB Online in Browser',
    description:
      'Compress portrait photos and application uploads safely between 20KB and 50KB in baseline JPG format inside your browser with live KB preview.',
    keywords: ['compress image to 50kb', 'photo 50kb reducer', 'resize jpg 20kb to 50kb'],
    category: 'image',
    howToSteps: [
      { title: 'Upload portrait photo', text: 'Pick any JPG, PNG, or HEIC portrait photo.' },
      { title: 'Target 20-50KB', text: 'Adjust slider or auto-compress to 35-48KB while preserving facial clarity.' },
      { title: 'Download portal JPG', text: 'Save the JPEG copy and verify dimensions before upload.' },
    ],
    faqs: [
      {
        question: 'What KB range is safest when a portal says 20KB to 50KB?',
        answer:
          'Aim for 35KB to 46KB so minor filesystem KB vs KiB rounding differences never trigger "exceeds 50KB" errors.',
      },
      {
        question: 'Does it output baseline JPG for stricter web validators?',
        answer:
          'Yes, standard HTML5 Canvas export creates widely compatible baseline JPEG streams accepted by older portal upload scripts.',
      },
    ],
    comparisonTable: [
      { feature: 'Sweet Spot', filezenith: 'Targets 35-48KB ceiling', standardCloud: 'Unpredictable quality drop' },
      { feature: 'Server Upload', filezenith: 'Zero image transfer', standardCloud: 'Portrait uploaded remotely' },
      { feature: 'Format Fix', filezenith: 'Outputs clean baseline JPG', standardCloud: 'May keep WebP/PNG extension' },
    ],
  },

  '/image/passport-maker': {
    slug: '/image/passport-maker',
    title: 'Passport & Visa Photo Maker with Print Sheet',
    metaTitle: 'Passport & Visa Photo Maker (4x6 Print)',
    description:
      'Crop passport and visa photos to US/OCI (2x2 in), Schengen (35x45mm), UK, Canada, and standard studio print sheets on 4x6-inch or A4 paper.',
    keywords: ['passport photo maker online', 'us visa photo 2x2', '35x45mm schengen photo', '4x6 print sheet'],
    category: 'image',
    howToSteps: [
      { title: 'Pick country spec', text: 'Select US 2x2 inch, UK/Schengen 35x45mm, Canada, Australia, or Japan visa size.' },
      { title: 'Frame head & shoulders', text: 'Drag crop overlay cleanly inside official chin-to-crown guides.' },
      { title: 'Save single or sheet PDF', text: 'Download one digital JPG or an A4 / 4x6-inch studio print layout with cut lines.' },
    ],
    faqs: [
      {
        question: 'Can I make a 4x6 or A4 print sheet for local photo printing?',
        answer:
          'Yes. Generate multi-up A4 (up to 30 photos) or 4x6-inch (6-8 photos) printable sheets with thin cut guides to print cheaply at any shop or pharmacy kiosk.',
      },
      {
        question: 'Why does the US DS-160 visa require 2x2 inch instead of 35x45mm?',
        answer:
          'The US State Department specifies square 2x2 inch (51x51mm, commonly 600x600px at 300 DPI), whereas UK and Schengen visa portals use rectangular 35x45mm proportions.',
      },
    ],
    comparisonTable: [
      { feature: 'Global Specs', filezenith: 'US, UK, Schengen, Canada, Japan', standardCloud: 'Single square preset only' },
      { feature: 'Studio Sheet', filezenith: '4x6 & A4 PDF cut sheets', standardCloud: 'Single digital file or paid' },
      { feature: 'Biometric Privacy', filezenith: 'Local Canvas cropping', standardCloud: 'Portrait stored on server' },
    ],
  },

  '/image/pics-to-pdf': {
    slug: '/image/pics-to-pdf',
    title: 'JPG to PDF Converter Online Free',
    metaTitle: 'JPG to PDF Free Online — No Upload',
    description:
      'Convert JPG to PDF free online in your browser. Merge JPG, PNG, WebP, and camera scans into an A4 PDF with custom margins and no upload.',
    keywords: ['jpg to pdf free online', 'jpg to pdf online', 'convert jpg to pdf', 'images to pdf', 'photos to pdf'],
    category: 'image',
    howToSteps: [
      { title: 'Add JPG or PNG photos', text: 'Drop multiple JPG, PNG, WebP, or HEIC images and arrange page order.' },
      { title: 'Set page fit & scan filter', text: 'Choose A4/Letter/Fit sizing, Balanced or Compact (<1MB/<500KB) quality, and B&W Scan contrast if photographing paper.' },
      { title: 'Download PDF locally', text: 'Compile your multi-page PDF directly inside browser memory with zero watermark.' },
    ],
    faqs: [
      {
        question: 'Can I convert multiple JPG files into one PDF free online?',
        answer:
          'Yes. Drop any batch of JPG, PNG, or WebP images, reorder frames up or down, apply rotation or page margins, and download one combined PDF cleanly without page quotas.',
      },
      {
        question: 'How do I keep a JPG-to-PDF export under 500KB or 1MB?',
        answer:
          'Pick the Compact (<1MB) or Ultra Small (<500KB) preset and enable B&W Scan contrast if photographing black-text sheets so grey shadows do not bloat file size.',
      },
    ],
    comparisonTable: [
      { feature: 'Server Upload', filezenith: 'Processed locally in browser', standardCloud: 'Photos uploaded to cloud queue' },
      { feature: 'Scan Cleanup', filezenith: 'B&W contrast, Crop & Color Boost', standardCloud: 'Raw unedited camera JPGs' },
      { feature: 'Limits & Watermark', filezenith: 'Free without watermarks', standardCloud: 'Batch caps or daily paywall' },
    ],
  },

  '/image/remove-background': {
    slug: '/image/remove-background',
    title: 'Remove Image Background in Browser',
    metaTitle: 'Remove Image Background Locally in Chrome',
    description:
      'Separate portrait subjects from cluttered backgrounds inside your browser using local ONNX segmentation, then export transparent PNG or solid backdrop JPG.',
    keywords: ['remove background from image', 'white background portrait photo', 'transparent png maker'],
    category: 'image',
    howToSteps: [
      { title: 'Choose photo', text: 'Load a portrait, product shot, or ID photo cleanly into the browser workspace.' },
      { title: 'Run local cutout', text: 'Downloads compact ONNX model weights once on first use, then masks the subject locally.' },
      { title: 'Pick backdrop & save', text: 'Export as transparent PNG or apply solid white/light-blue backdrop JPG.' },
    ],
    faqs: [
      {
        question: 'Does the background remover send my photo to an API?',
        answer:
          'No. Your photo never leaves your device; the browser fetches static ONNX model weights from a public CDN on first use and computes the segmentation mask locally.',
      },
      {
        question: 'Why does the first run take 5-15 seconds before showing the cutout?',
        answer:
          'Your browser caches the segmentation model weights (~20-40MB) on the initial run; subsequent photos run noticeably faster using cached weights.',
      },
    ],
    comparisonTable: [
      { feature: 'Photo Confidentiality', filezenith: 'Local WebGPU/WASM inference', standardCloud: 'Original photo sent to API' },
      { feature: 'Full Resolution', filezenith: 'Unthrottled local download', standardCloud: 'Low-res preview unless paid' },
      { feature: 'Backdrop Fill', filezenith: 'Built-in solid white/blue fill', standardCloud: 'Transparent export only' },
    ],
  },

  '/image/convert-heic': {
    slug: '/image/convert-heic',
    title: 'Convert iPhone HEIC Photos to JPG',
    metaTitle: 'HEIC to JPG Converter Online in Browser',
    description:
      'Convert Apple iPhone .heic and .heif photos to universally compatible JPG or PNG directly in your browser without sending photos to cloud servers.',
    keywords: ['heic to jpg converter', 'convert iphone heic photo', 'heif to jpeg online'],
    category: 'image',
    howToSteps: [
      { title: 'Select HEIC files', text: 'Pick one or multiple .heic / .heif images copied from your iPhone or iPad.' },
      { title: 'Choose JPG or PNG', text: 'Pick standard JPG (lightest compatibility) or PNG for lossless graphics.' },
      { title: 'Decode & download', text: 'WASM HEIF decoding runs locally and exports ready-to-share JPG files.' },
    ],
    faqs: [
      {
        question: 'Why do Windows apps and web portals reject HEIC images?',
        answer:
          'Older Windows apps and web uploaders only inspect JPEG/PNG file headers and reject Apple HEIF containers even when renamed manually to .jpg.',
      },
      {
        question: 'Does batch conversion preserve photo rotation?',
        answer:
          'Yes, EXIF orientation flags are decoded cleanly onto upright output JPEGs so portrait photos stay vertical.',
      },
    ],
    comparisonTable: [
      { feature: 'Personal Photo Privacy', filezenith: 'Decoded via browser WASM', standardCloud: 'Uploaded to server converters' },
      { feature: 'Batch Queue', filezenith: 'Convert & ZIP multiple HEICs', standardCloud: 'Paywall after 5 files' },
      { feature: 'Windows Compatibility', filezenith: 'No HEVC codec purchase needed', standardCloud: 'Works after upload' },
    ],
  },

  '/image/webp-to-jpg': {
    slug: '/image/webp-to-jpg',
    title: 'Convert WebP Images to Standard JPG',
    metaTitle: 'WebP to JPG Converter with White Fill',
    description:
      'Convert modern .webp web images to clean baseline .jpg files (flattening transparent layers onto white) directly in your browser.',
    keywords: ['webp to jpg converter', 'convert webp to jpeg', 'transparent webp to jpg'],
    category: 'image',
    howToSteps: [
      { title: 'Open WebP images', text: 'Drop one or several .webp files downloaded from Chrome or messaging apps.' },
      { title: 'Pick JPG quality', text: 'Sets clean white fill behind transparent pixels so black boxes never appear.' },
      { title: 'Save standard JPGs', text: 'Download individual JPGs or a combined ZIP file locally.' },
    ],
    faqs: [
      {
        question: 'Why did renaming .webp to .jpg in File Explorer fail?',
        answer:
          'Changing a filename extension does not alter the internal RIFF/WebP bytes. Older applications and upload forms require genuine JPEG image encoding.',
      },
      {
        question: 'How does WebP transparency look when converted to JPG?',
        answer:
          'Because JPG does not support alpha transparency, the converter paints transparent regions onto solid white (#ffffff) first.',
      },
    ],
    comparisonTable: [
      { feature: 'Transparency Handling', filezenith: 'Clean #ffffff white fill', standardCloud: 'May turn black if mishandled' },
      { feature: 'File Transfer', filezenith: 'Zero server upload', standardCloud: 'Uploaded to remote server' },
      { feature: 'Batch Mode', filezenith: 'Multi-file ZIP output', standardCloud: 'Hourly conversion limits' },
    ],
  },

  '/image/png-to-jpg': {
    slug: '/image/png-to-jpg',
    title: 'Convert PNG Graphics to Compact JPG',
    metaTitle: 'PNG to JPG Converter Online in Browser',
    description:
      'Convert heavy PNG screenshots and transparent scans into compact standard JPG images with clean white background fill locally.',
    keywords: ['png to jpg converter', 'convert png to jpeg free', 'reduce png size to jpg'],
    category: 'image',
    howToSteps: [
      { title: 'Select PNG image', text: 'Drop screenshots, scanned signatures, or transparent logo PNGs.' },
      { title: 'Flatten background', text: 'Transparent areas automatically sit on solid white before JPEG encoding.' },
      { title: 'Save lighter JPG', text: 'Download the reduced JPG copy without server transfers.' },
    ],
    faqs: [
      {
        question: 'How much smaller is a converted JPG compared to PNG for photos?',
        answer:
          'Phone scans saved as PNG often drop from 2MB down to 180-350KB in 85% JPG with virtually zero visible softness.',
      },
      {
        question: 'What happens to alpha transparency in a PNG signature?',
        answer:
          'Transparent ink scans flatten onto crisp white (#ffffff) backgrounds cleanly before saving.',
      },
    ],
    comparisonTable: [
      { feature: 'Alpha Background', filezenith: 'Explicit solid white fill', standardCloud: 'Unpredictable dark fill bugs' },
      { feature: 'Processing Security', filezenith: 'Browser Canvas encoding', standardCloud: 'Uploaded to cloud API' },
      { feature: 'Registration', filezenith: 'None needed', standardCloud: 'Batch locks require sign-up' },
    ],
  },

  '/image/resize': {
    slug: '/image/resize',
    title: 'Resize Image Width & Height Pixels',
    metaTitle: 'Resize Image Pixels (Width x Height)',
    description:
      'Change image dimensions to exact pixels (e.g. 600x600, 1200x630, 1920x1080) or percentage scale directly inside your browser.',
    keywords: ['resize image online', 'image pixel resizer', 'change width height px'],
    category: 'image',
    howToSteps: [
      { title: 'Load photo', text: 'Drop any JPG, PNG, or WebP photo into the pixel resizer.' },
      { title: 'Enter exact px dimensions', text: 'Type exact width and height or lock aspect ratio to avoid squishing.' },
      { title: 'Save resized image', text: 'Choose output JPG/PNG/WebP format and download locally.' },
    ],
    faqs: [
      {
        question: 'How do I hit exact pixel dimensions without stretching faces?',
        answer:
          'Crop to the closest matching aspect ratio first using Image Cropper, then resize to exact target pixels cleanly without distortion.',
      },
      {
        question: 'Does enlarging a tiny 80x80 image improve sharpness?',
        answer:
          'Upscaling increases pixel count but cannot recreate lost camera detail. Start from the clearest source photo available.',
      },
    ],
    comparisonTable: [
      { feature: 'Dimension Precision', filezenith: 'Exact pixel & aspect controls', standardCloud: 'Fixed preset percentages' },
      { feature: 'Privacy', filezenith: 'Local Canvas resampling', standardCloud: 'Photos sent to remote server' },
      { feature: 'Output Format', filezenith: 'JPG, PNG, or WebP selectable', standardCloud: 'Locked to input format' },
    ],
  },

  '/image/crop': {
    slug: '/image/crop',
    title: 'Crop, Rotate & Straighten Images',
    metaTitle: 'Crop Image Online & Aspect Ratio Tool',
    description:
      'Crop photographs cleanly to 1:1, 3.5:4.5, 4:3, or 16:9 aspect ratios, rotate 90 degrees, or flip horizontally inside your browser.',
    keywords: ['crop image online', 'photo aspect ratio cropper', 'rotate flip image browser'],
    category: 'image',
    howToSteps: [
      { title: 'Load image', text: 'Pick any JPG, PNG, or WebP file from your device.' },
      { title: 'Set crop box & angle', text: 'Choose freeform drag, passport 3.5:4.5, square 1:1, or widescreen 16:9 ratios.' },
      { title: 'Export cleanly', text: 'Save the trimmed copy at original clarity in your chosen format.' },
    ],
    faqs: [
      {
        question: 'Which ratio matches standard passport and avatar crops?',
        answer:
          'Choose 1:1 square for social profiles and US 2x2 visas, or 3.5:4.5 vertical portrait for European/UK passport photos.',
      },
      {
        question: 'Does cropping re-save stripped EXIF orientation tags cleanly?',
        answer:
          'Yes, Canvas export writes the visually cropped upright pixels directly so rotated photos never flip sideways after upload.',
      },
    ],
    comparisonTable: [
      { feature: 'Aspect Presets', filezenith: 'Passport, 1:1, 4:3, 16:9, Free', standardCloud: 'Basic square crop only' },
      { feature: 'Data Privacy', filezenith: 'Stays on your device', standardCloud: 'Photo transmitted to cloud' },
      { feature: 'Watermark', filezenith: 'Clean pixel export', standardCloud: 'Branded or paid high-res' },
    ],
  },

  '/utility/word-to-pages': {
    slug: '/utility/word-to-pages',
    title: 'Word to Pages Converter (DOCX to Apple Pages)',
    metaTitle: 'Word to Pages Converter Online (.docx)',
    description:
      'Convert Microsoft Word (.docx) files to Apple Pages-compatible Rich Text (.rtf) or stripped clean DOCX in your browser without iCloud or uploads.',
    keywords: ['word to pages', 'docx to pages', 'convert word to apple pages', 'open docx in pages'],
    category: 'utility',
    howToSteps: [
      { title: 'Select .docx document', text: 'Upload a Microsoft Word (.docx) file inside browser memory.' },
      { title: 'Pick Pages RTF or Clean DOCX', text: 'Rich Text (.rtf) is recommended for clean native Apple Pages editing on macOS and iPadOS.' },
      { title: 'Download & open in Pages', text: 'Double-click or choose File -> Open in Apple Pages, then save natively as .pages if needed.' },
    ],
    faqs: [
      {
        question: 'How does Rich Text (.rtf) work inside Apple Pages?',
        answer:
          'Apple Pages natively opens and edits .rtf files while keeping headings, bold/italic styles, lists, and Unicode text intact—avoiding broken proprietary binary archive hacks.',
      },
      {
        question: 'Can I convert an Apple .pages file back into Word .docx too?',
        answer:
          'Yes. Switch directly to the Apple Pages to Word (/utility/pages-to-word) tool using the tab at the top of the workspace.',
      },
    ],
    comparisonTable: [
      { feature: 'Mac / iCloud Required', filezenith: 'Runs anywhere in browser', standardCloud: 'Often needs iCloud sign-in' },
      { feature: 'Pages Compatibility', filezenith: 'Clean .rtf / stripped .docx', standardCloud: 'Proprietary conversion risks' },
      { feature: 'Document Privacy', filezenith: 'Parsed inside local RAM', standardCloud: 'Drafts uploaded to remote host' },
    ],
  },

  '/utility/pages-to-word': {
    slug: '/utility/pages-to-word',
    title: 'Convert Apple Pages (.pages) to Word',
    metaTitle: 'Apple Pages to Word Converter (.pages)',
    description:
      'Convert Mac and iPhone .pages files into Microsoft Word (.docx) documents directly inside Windows Chrome or Edge without iCloud.',
    keywords: ['pages to word converter', 'open .pages file on windows', 'convert apple pages to docx'],
    category: 'utility',
    howToSteps: [
      { title: 'Select .pages file', text: 'Open a .pages file received from macOS or iOS on Windows, Android, or Linux.' },
      { title: 'Extract container locally', text: 'Unpacks zipped .pages XML/Preview data inside browser memory.' },
      { title: 'Download Word DOCX', text: 'Save the extracted document as standard .docx editable in Word or Google Docs.' },
    ],
    faqs: [
      {
        question: 'Why does Windows refuse to open Apple .pages attachments directly?',
        answer:
          'Apple Pages uses proprietary IWA protocol-buffer/ZIP bundles rather than Word OOXML, so Windows Word displays an unreadable file error.',
      },
      {
        question: 'What if the sender saved the .pages file on an older macOS version?',
        answer:
          'Note that zipped package folders on macOS must first be compressed as a single .pages archive or shared directly as a standard file.',
      },
    ],
    comparisonTable: [
      { feature: 'Apple Hardware', filezenith: 'Not required (browser WASM)', standardCloud: 'Uploaded to server' },
      { feature: 'Document Confidentiality', filezenith: 'Unpacked in local RAM', standardCloud: 'Uploaded to conversion farm' },
      { feature: 'Output Format', filezenith: 'Standard editable .docx', standardCloud: 'Restricted free downloads' },
    ],
  },

  '/utility/numbers-to-excel': {
    slug: '/utility/numbers-to-excel',
    title: 'Convert Apple Numbers (.numbers) to Excel',
    metaTitle: 'Apple Numbers to Excel (.xlsx) Converter',
    description:
      'Open Apple Mac/iPad .numbers spreadsheets on Windows or Android by converting sheets cleanly to .xlsx workbooks in your browser.',
    keywords: ['numbers to excel converter', 'open .numbers file windows', 'apple numbers to xlsx'],
    category: 'utility',
    howToSteps: [
      { title: 'Open .numbers file', text: 'Pick the .numbers spreadsheet received from a Mac, iPad, or iPhone user.' },
      { title: 'Parse tables in browser', text: 'Reads internal worksheet tables cleanly inside local memory.' },
      { title: 'Export Excel .xlsx', text: 'Save standard .xlsx sheets ready for Excel, Google Sheets, or LibreOffice Calc.' },
    ],
    faqs: [
      {
        question: 'Can Apple Numbers files be opened directly without signing into iCloud?',
        answer:
          'Yes. The browser unpacker extracts table rows directly from the .numbers container into an .xlsx workbook.',
      },
      {
        question: 'Are cell values and headers kept across sheets?',
        answer:
          'Raw numbers, strings, dates, and multiple tables extract cleanly into worksheet tabs; complex Apple-specific visual charts may simplify to raw table data.',
      },
    ],
    comparisonTable: [
      { feature: 'Account Requirement', filezenith: 'No iCloud ID required', standardCloud: 'Requires upload or Apple ID' },
      { feature: 'Data Privacy', filezenith: 'Parsed locally in browser', standardCloud: 'Spreadsheets sent to servers' },
      { feature: 'Output Format', filezenith: 'Native multi-sheet .xlsx', standardCloud: 'Flattened CSV on free tier' },
    ],
  },

  '/utility/metadata-remover': {
    slug: '/utility/metadata-remover',
    title: 'Remove EXIF GPS & PDF Metadata',
    metaTitle: 'Remove EXIF Location & PDF Metadata',
    description:
      'Inspect and scrub hidden GPS coordinates, phone camera details, and PDF author/producer tags inside your browser before posting files online.',
    keywords: ['remove exif metadata', 'strip gps from photo', 'scrub pdf metadata'],
    category: 'utility',
    howToSteps: [
      { title: 'Inspect tags first', text: 'Open a JPG, PNG, WebP, or PDF to view embedded EXIF GPS, camera, or author metadata.' },
      { title: 'Scrub clean copy', text: 'Re-encodes pixels cleanly or clears PDF trailer Info and XMP XML dictionaries locally.' },
      { title: 'Verify & save', text: 'Confirm zero location or software tags remain in the exported download.' },
    ],
    faqs: [
      {
        question: 'What sensitive details hide inside unedited smartphone photos?',
        answer:
          'Raw camera JPEGs routinely store exact GPS latitude/longitude coordinates, capture timestamp, phone model, and lens metadata.',
      },
      {
        question: 'What metadata can leak inside PDF documents?',
        answer:
          'Word and scanner exports frequently embed PC username, software version, original author name, creation dates, and hidden XMP XML streams.',
      },
    ],
    comparisonTable: [
      { feature: 'Before/After Audit', filezenith: 'Lists detected tags visibly', standardCloud: 'Blind scrub without preview' },
      { feature: 'Supported Formats', filezenith: 'JPG, PNG, WebP & PDF', standardCloud: 'Image EXIF or PDF only' },
      { feature: 'Location Confidentiality', filezenith: 'Inspected purely locally', standardCloud: 'Private geotagged file uploaded' },
    ],
  },

  '/utility/invoice-generator': {
    slug: '/utility/invoice-generator',
    title: 'Invoice & Rent Receipt PDF Generator',
    metaTitle: 'Proforma Invoice & Rent Receipt PDF Maker',
    description:
      'Build printable A4 tax invoices, proforma estimates, and rent receipts locally as clean vector PDFs without account creation or cloud databases.',
    keywords: ['invoice generator pdf', 'proforma invoice maker', 'rent receipt pdf generator'],
    category: 'utility',
    howToSteps: [
      { title: 'Select document type', text: 'Pick Tax Invoice, Proforma Estimate, or Rent Receipt mode.' },
      { title: 'Enter line items & totals', text: 'Add sender details, client name, line items, tax percentages, and payment notes.' },
      { title: 'Download A4 PDF', text: 'Saves clean vector text PDFs ready for client billing or bookkeeping.' },
    ],
    faqs: [
      {
        question: 'Are client names or invoice amounts saved to any database?',
        answer:
          'No. The PDF vector layout builds strictly inside browser memory and disappears when you reset or close the tab.',
      },
      {
        question: 'Does the exported PDF add FileZenith watermarks?',
        answer:
          'No. Every generated invoice, quotation, and rent receipt exports clean without watermarks.',
      },
    ],
    comparisonTable: [
      { feature: 'Invoice Modes', filezenith: 'Tax, Proforma & Rent Receipt', standardCloud: 'Basic invoice behind paywall' },
      { feature: 'Client Privacy', filezenith: 'Generated locally in PDF', standardCloud: 'Stored in cloud SaaS database' },
      { feature: 'Sign-Up', filezenith: 'No login or watermark', standardCloud: 'Requires account & monthly fee' },
    ],
  },

  '/utility/age-calculator': {
    slug: '/utility/age-calculator',
    title: 'Exact Age & Date Difference Calculator',
    metaTitle: 'Exact Age & Date Difference Calculator',
    description:
      'Calculate exact age in years, months, and days against today or any custom future or past cut-off date locally with leap-year accuracy.',
    keywords: ['age calculator', 'date difference calculator', 'exact age in months days'],
    category: 'utility',
    howToSteps: [
      { title: 'Enter Date of Birth', text: 'Pick your birth date or any starting calendar date.' },
      { title: 'Set reference date', text: 'Keep today or set any custom past or future target date.' },
      { title: 'Read Y/M/D result', text: 'View exact years, months, days, total weeks, and leap-year accurate counts.' },
    ],
    faqs: [
      {
        question: 'Why check exact age against a custom target date?',
        answer:
          'Application forms, insurance policies, school enrollment rules, and retirement plans often compute age against a fixed date rather than today.',
      },
      {
        question: 'Does the calculation account correctly for leap years like 2024 and 2028?',
        answer:
          'Yes. Calendar arithmetic uses actual month lengths (28, 29, 30, and 31 days) between exact dates rather than dividing total days by 365.',
      },
    ],
    comparisonTable: [
      { feature: 'Custom Reference Date', filezenith: 'Any custom date picker', standardCloud: 'Today date only' },
      { feature: 'Calendar Accuracy', filezenith: 'Exact month-length math', standardCloud: '365-day approximation bugs' },
      { feature: 'Privacy', filezenith: 'Calculated locally, zero log', standardCloud: 'Ad-tracked form input' },
    ],
  },
};

export function generateToolMetadata(slug: string): Metadata {
  const tool = SEO_REGISTRY[slug];
  if (!tool) {
    return {
      title: 'Tool Not Found | FileZenith',
      robots: { index: false, follow: false },
    };
  }

  const siteUrl = 'https://www.filezenith.com';
  const url = `${siteUrl}${tool.slug}`;
  const isNoindex = NOINDEX_SLUGS.has(tool.slug);
  const categoryLabel =
    tool.category === 'pdf'
      ? 'PDF Tools'
      : tool.category === 'image'
        ? 'Image Tools'
        : 'Utility Tools';

  const cleanStem = stripBrandSuffix(tool.metaTitle || tool.title);
  const ogTitle = normalizeTitle(cleanStem, true);
  const ogImageUrl = `${siteUrl}/api/og?title=${encodeURIComponent(cleanStem)}&category=${encodeURIComponent(categoryLabel)}&desc=${encodeURIComponent(tool.description)}&badge=${encodeURIComponent('Browser Tool')}`;

  return {
    title: metadataTitle(cleanStem),
    description: tool.description,
    keywords: tool.keywords,
    alternates: { canonical: url },
    robots: isNoindex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: ogTitle,
      description: tool.description,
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
      title: ogTitle,
      description: tool.description,
      images: [ogImageUrl],
    },
  };
}

export function getCompleteToolFaqs(tool: ToolSEO): Array<{ question: string; answer: string }> {
  const deepDiveFaqs = TOOL_DEEP_DIVES[tool.slug]?.faqs ?? [];
  const merged: Array<{ question: string; answer: string }> = [];
  const seen = new Set<string>();

  for (const item of [...tool.faqs, ...deepDiveFaqs]) {
    const key = item.question.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    merged.push(item);
  }

  return merged;
}

export function generateToolSchemas(slug: string): Record<string, unknown>[] {
  const tool = SEO_REGISTRY[slug];
  if (!tool) return [];

  const siteUrl = 'https://www.filezenith.com';
  const url = `${siteUrl}${tool.slug}`;
  const categoryHub =
    tool.category === 'pdf'
      ? { name: 'PDF Tools', url: `${siteUrl}/pdf-tools` }
      : tool.category === 'image'
        ? { name: 'Image Tools', url: `${siteUrl}/image-tools` }
        : { name: 'Utility Tools', url: `${siteUrl}/utility-tools` };

  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: categoryHub.name, item: categoryHub.url },
      { '@type': 'ListItem', position: 3, name: tool.title, item: url },
    ],
  };

  const appSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.title,
    url,
    description: tool.description,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any (Web Browser)',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const schemas: Record<string, unknown>[] = [breadcrumbSchema, appSchema];

  if (tool.howToSteps.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: `How to use ${tool.title}`,
      step: tool.howToSteps.map((s, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: s.title,
        itemListElement: [
          {
            '@type': 'HowToDirection',
            text: s.text,
          },
        ],
      })),
    });
  }

  const allFaqs = getCompleteToolFaqs(tool);
  if (allFaqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: allFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return schemas;
}

export { NOINDEX_SLUGS };
