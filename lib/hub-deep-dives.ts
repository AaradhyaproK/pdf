import type { ToolDeepDive } from './tool-deep-dives';

export const HUB_AND_PRESET_DEEP_DIVES: Record<string, ToolDeepDive> = {
  '/pdf-tools': {
    slug: '/pdf-tools',
    badge: 'Browser PDF Pipeline',
    heading: 'Managing PDF Compression, Merging, OCR, and Password Security in Browser Memory',
    subheading: 'How client-side PDF object graphs, raster downsampling, and UIDAI masking behave across real-world documents.',
    sections: [
      {
        title: 'Keeping Text Readable Under 100KB and 200KB Limits',
        paragraphs: [
          'Indian admission, scholarship, and recruitment forms often enforce 100KB or 200KB caps on multi-page scans. Re-encoding a digital PDF as low-resolution JPEGs turns crisp roll numbers blurry; instead, /pdf/compress-to-100kb and /pdf/compress-to-200kb strip redundant object metadata and adjust embedded raster image DPI first.',
          'When merging separate Class 10, Class 12, and degree files, /pdf/combine-marksheets normalizes page dimensions to A4 so mixed portrait and mobile scans print and upload cleanly under 500KB.',
        ],
        bullets: [
          'Need 300KB, 500KB, or 1MB caps? Enter your target KB directly inside /pdf/compress.',
          'Large scan-heavy PDFs above 80–100MB may run slowly on low-RAM mobile browsers.',
        ],
      },
      {
        title: 'e-Aadhaar Unlocking and 8-Digit Masking',
        paragraphs: [
          'Downloaded UIDAI e-Aadhaar PDFs and bank statements arrive locked with owner passwords (such as 4 uppercase name letters + birth year). /pdf/remove-password decrypts the document locally inside PDF.js/pdf-lib once you enter your password and saves an unlocked copy.',
          'Before handing identity photocopies to hotels, SIM counters, or private verification desks, /pdf/mask-aadhaar masks the first 8 digits (XXXX-XXXX-1234) without uploading the Aadhaar number externally.',
        ],
        bullets: [
          'Only URL-to-PDF mode inside /tools/html-to-pdf contacts a server proxy to fetch public HTML.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which FileZenith tool handles 300KB, 500KB, or 1MB PDF limits?',
        answer: 'Use /pdf/compress and specify any custom kilobyte limit. Dedicated presets exist at /pdf/compress-to-100kb and /pdf/compress-to-200kb for strict admission and job-form ceilings.',
      },
      {
        question: 'Are unlocked bank statements or masked Aadhaar PDFs stored anywhere?',
        answer: 'No. PDF decryption, Aadhaar masking, merging, splitting, and table extraction run in browser memory and clear when you close the tab.',
      },
    ],
  },

  '/image-tools': {
    slug: '/image-tools',
    badge: 'HTML5 Canvas & Image Codecs',
    heading: 'Exact-KB JPEG Compression, HEIC Decoding, and Passport Print Layouts',
    subheading: 'Why binary-search JPEG quantization, white alpha compositing, and 300 DPI crop math prevent upload errors.',
    sections: [
      {
        title: 'Hitting Exact Kilobyte Bounds Without Trial and Error',
        paragraphs: [
          'A single percentage quality slider forces applicants to export multiple drafts to fall below 20KB or 50KB. FileZenith compresses JPEGs inside HTML5 Canvas using iterative quality search and conditional dimension scaling so output weights sit safely inside tight form brackets.',
          'For mobile files saved as iPhone HEIC or browser WebP, /image/convert-heic and /image/webp-to-jpg decode pixels locally and export plain sRGB JPEGs—flattening any transparent PNG regions onto #FFFFFF white so signatures do not invert to black.',
        ],
        bullets: [
          'Convert multi-photo certificate sets cleanly into an A4 PDF via /image/pics-to-pdf.',
        ],
      },
      {
        title: 'Passport Framing and Browser Background Removal',
        paragraphs: [
          'Official passport applications require consistent eye-level alignment and clean light backdrops. /image/passport-maker supports standard 3.5×4.5 cm (413×531 px at 300 DPI) and 2×2 inch (600×600 px) layouts, plus 4×6-inch print grids for photo lab printing.',
          'For removing cluttered home walls, /image/remove-background downloads open segmentation weights into your browser cache on first run and executes the cutout locally.',
        ],
        bullets: [
          'Initial ONNX weight download (~40MB) runs once per browser cache and stays offline afterward.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does PNG turn black or grow large when saved as JPEG in some apps?',
        answer: 'JPEG does not store transparency. FileZenith paints transparent areas onto solid white (#FFFFFF) before JPEG encoding so signatures and cutouts export cleanly.',
      },
      {
        question: 'Can Windows PCs convert iPhone HEIC shots without installing Microsoft Store codecs?',
        answer: 'Drop .heic or .heif images into /image/convert-heic to decode and export standard JPGs in Chrome, Edge, or Firefox.',
      },
    ],
  },

  '/utility-tools': {
    slug: 'utility-tools',
    badge: 'Privacy & Office Interoperability',
    heading: 'Metadata Scrubbing, Apple iWork Parsing, HRA Rent Receipts, and Exam Age Cutoffs',
    subheading: 'Practical utilities covering EXIF stripping, .pages/.numbers unpacking, payroll rent documentation, and leap-year date math.',
    sections: [
      {
        title: 'Removing EXIF GPS Tags and Converting Apple iWork Archives',
        paragraphs: [
          'Mobile photos carry latitude, longitude, lens serial details, and shoot timestamps, while exported PDFs hold author usernames and editor versions. /utility/metadata-remover strips those fields in browser memory before you upload documents to public sites.',
          'When colleagues share macOS files on Windows, /utility/pages-to-word and /utility/numbers-to-excel unpack the zipped .pages and .numbers document containers locally to export standard Word DOCX and Excel XLSX spreadsheets.',
        ],
        bullets: [
          'Supports encrypted iWork detection (password-protected Apple files must be unlocked in Pages/Numbers first).',
        ],
      },
      {
        title: 'HRA Section 10(13A) Rent Receipts and Notification Cutoff Dates',
        paragraphs: [
          'Salaried employees claiming House Rent Allowance exemption during year-end investment proof can format monthly or quarterly rent receipts inside /utility/invoice-generator with landlord PAN fields (mandatory above ₹1,00,000 annual rent per Income Tax rules) and revenue-stamp boxes.',
          'Candidates checking recruitment age limits against calendar cutoffs can compute exact years, months, and days in /utility/age-calculator.',
        ],
        bullets: [
          'All utility math and PDF generation execute locally inside browser memory.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does /utility/pages-to-word preserve complex floating Apple layouts?',
        answer: 'Text hierarchy, headings, paragraphs, and tables convert cleanly to DOCX, while multi-column magazine text boxes from Apple Pages simplify into linear sections.',
      },
      {
        question: 'When is a landlord PAN required on an HRA rent receipt?',
        answer: 'Under Indian Income Tax rules, employees paying more than ₹1,00,000 in annual rent (~₹8,333/month) must submit landlord PAN details along with receipts to their employer.',
      },
    ],
  },

  '/govt-job-tools': {
    slug: 'govt-job-tools',
    badge: 'Recruitment Upload Rules',
    heading: 'Passing Automated Photo, Signature, and Certificate Validators on Indian Portals',
    subheading: 'Understanding minimum/maximum kilobyte walls, square vs 3.5×4.5 ratios, EXIF orientation, and live-capture rules.',
    sections: [
      {
        title: 'Why Phone Photos Fail Automated Dimension & Byte Checks',
        paragraphs: [
          'SSC, UPSC OTR, IBPS, Railway RRB, and NTA portals inspect uploaded images before letting a form submit. Camera photos commonly trigger errors because smartphones save 4:3 or 16:9 pixels with an EXIF rotation tag, and overly compressed thumbnails fall below 10KB or 30KB minimums.',
          'Re-drawing images through HTML5 Canvas bakes upright orientation into raw pixels, locks portal proportions (1:1 for UPSC OTR, 200×230 for IBPS/SBI, 3.5×4.5 for SSC/NTA), and hits the safe middle of each kilobyte window.',
        ],
        bullets: [
          'RRB Railway notices enforce a 30KB lower limit—compressing to 22KB triggers rejection.',
          'Running-hand dark ink signatures on plain white paper prevent OCR rejection.',
        ],
      },
      {
        title: 'Name/Date Footers, Age Cutoffs, and Regional Portals',
        paragraphs: [
          'Notifications specify when a candidate Name and Date of Photo (DOP) bar should sit at the base of the image versus when live webcam capture applies. Read your active notification PDF carefully before stamping text.',
          'Regional instructions and exam workflows are also available in Hindi (/hi) and Marathi (/mr, including MPSC and Police Bharti).',
        ],
        bullets: [
          'Use /pdf/mask-aadhaar to conceal the first 8 digits when submitting offline ID copies.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I upload a renamed PNG or WebP saved with a .jpg filename?',
        answer: 'No. Portal scripts read internal file magic headers, not just the file extension. Always re-encode into real JPEG pixels before uploading.',
      },
      {
        question: 'How old should an uploaded exam photograph be?',
        answer: 'Most recruitment notifications ask for photos clicked within the last 3 months (or within 10 days for recent UPSC Civil Services notices). Check your active brochure.',
      },
    ],
  },

  '/csc-cyber-cafe-tools': {
    slug: 'csc-cyber-cafe-tools',
    badge: 'Counter Workflow Notes',
    heading: 'Practical Browser Workflows for CSC VLEs, Setu Offices, and Cyber Cafes',
    subheading: 'Standard ISO card scale settings, PAN 300 DPI rules, white-paper signature recovery, and 500KB certificate bundles.',
    sections: [
      {
        title: 'Actual Size Print Scaling for e-Aadhaar & PVC Cards',
        paragraphs: [
          'Printer drivers default to "Fit to Page" or "Shrink Oversized Pages", reducing printed Aadhaar dimensions by 4–6% so cards rattle inside standard 65×95 mm lamination pouches. In /tools/aadhaar-card-print, keep your browser print dialog strictly at 100% Scale (Actual Size) for accurate ISO/IEC 7810 ID-1 (85.60 × 53.98 mm) sizing.',
          'When customers email password-locked e-Aadhaar PDFs or bank statements, decrypt them directly in browser memory rather than saving third-party desktop executables.',
        ],
        bullets: [
          'For NSDL/UTIITSL PAN applications, crop portraits to 213×213 px @ 300 DPI under 50KB.',
          'Combine 10th, 12th, and domicile scans onto clean A4 sheets under 500KB via /pdf/combine-marksheets.',
        ],
      },
      {
        title: 'Cleaning Mobile Camera Signature Photos',
        paragraphs: [
          'Walk-in applicants frequently send WhatsApp photos of signatures taken under yellow tubelights. Enabling B&W Cleanup inside /tools/signature-resizer-10-to-20kb pushes shaded grey paper pixels to solid #FFFFFF white while keeping ballpoint strokes legible inside 10–20KB.',
        ],
        bullets: [
          'Close customer tabs and clear the local Downloads folder after handing over printouts on shared counter PCs.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What exact photo and signature specs do NSDL (Protean) and UTIITSL expect?',
        answer: 'PAN Form 49A requires a 213 × 213 px (2.5 × 2.5 cm at 300 DPI) color JPEG under 50KB, paired with a signature scan around 444 × 205 px (600 DPI 4.5 × 2 cm) under 60KB.',
      },
      {
        question: 'Why does the e-Aadhaar cutout shrink slightly when printed from Chrome?',
        answer: 'In Chrome print settings, open More Settings and change Scale from Default or Fit to printable area to Custom 100 (or Actual Size).',
      },
    ],
  },

  '/tools/jee-cuet-photo-resizer': {
    slug: '/tools/jee-cuet-photo-resizer',
    badge: 'NTA Framing Rules',
    heading: 'Meeting NTA 80% Face Coverage and Signature Guidelines for JEE & CUET',
    subheading: 'Why spectacles glare, beauty smoothing filters, and low-contrast signatures trigger hall-ticket scrutiny.',
    sections: [
      {
        title: 'Face Visibility vs Live Centre Matching',
        paragraphs: [
          'National Testing Agency bulletins emphasize 80% unmasked face framing against a pure white wall with both ears clearly visible. Because test centres cross-check hall tickets against live captures and DigiLocker records, avoid heavy smartphone beautification filters that soften skin texture or eyes.',
          'Targeting 80–120 KB cleanly inside NTA’s 10KB–200KB cap avoids excessive JPEG blocking on hairline and spectacle edges while keeping uploads fast on mobile networks.',
        ],
        bullets: [
          'Keep running-hand black ink signatures between 4KB and 30KB on unruled white paper.',
          'Compress EWS, OBC-NCL, or PwD certificate PDFs under 300KB using /pdf/compress.',
        ],
      },
    ],
    faqs: [],
  },
};
