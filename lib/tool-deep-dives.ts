import { HUB_AND_PRESET_DEEP_DIVES } from './hub-deep-dives';

export interface ToolDeepDiveSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface ToolDeepDiveFaq {
  question: string;
  answer: string;
}

export interface ToolDeepDive {
  slug?: string;
  badge: string;
  heading: string;
  subheading: string;
  sections: ToolDeepDiveSection[];
  faqs?: ToolDeepDiveFaq[];
}

export const TOOL_DEEP_DIVES: Record<string, ToolDeepDive> = {
  '/pdf/compress': {
    badge: 'PDF Size Calibration',
    heading: 'How Browser PDF Compression Trades DPI Against File Bytes',
    subheading:
      'Understanding when vector stream cleanup works versus when scanned pages must be downsampled to pass portal size caps.',
    sections: [
      {
        title: 'Target KB Presets Covered Here',
        paragraphs: [
          'Use the preset buttons on this page to target 100KB, 200KB, 300KB, 500KB, or 1MB caps without switching between multiple apps.',
        ],
        table: {
          headers: ['Target Cap', 'Typical Document Use', 'Recommended DPI & Color Mode'],
          rows: [
            ['100 KB', '1-2 page caste, income, or single ID certificate', '96-110 DPI, grayscale'],
            ['200 KB', '2-4 page Aadhaar/PAN, scholarship, or SSC forms', '110-140 DPI, RGB or grayscale'],
            ['300 KB - 500 KB', 'University semester marksheets, Passport Sewa docs', '130-160 DPI, color legible stamps'],
            ['1 MB', '10-20 page scanned dossiers or bank statements', '150 DPI, balanced JPEG quality'],
          ],
        },
      },
      {
        title: 'Why Digital Text PDFs Barely Shrink in Lossless Mode',
        paragraphs: [
          'A PDF exported directly from MS Word contains font definitions and vector instructions that already store text tightly. Stripping duplicate object streams saves 5-15%, whereas reaching small KB targets on image-heavy scans requires lowering bitmap DPI and chroma resolution.',
          'Always check whether an upload gate requires copy-pasteable text or accepts flattened scanned pages before applying aggressive JPEG quantization.',
        ],
      },
      {
        title: 'Common Rejection Causes & Fixes',
        paragraphs: ['Most upload failures on govt or university portals come from three avoidable file issues:'],
        bullets: [
          'Encrypted source files: Remove the open password from e-Aadhaar or bank statements first so the compressor can read page streams.',
          'Binary KiB vs Decimal KB mismatch: Windows shows 1024-byte KiB while browsers report 1000-byte KB; aim 10-15 KB below the stated maximum.',
          'Mobile RAM limits: Keep individual inputs below 60-80MB on 4GB Android phones to prevent Canvas memory exhaustion.',
        ],
      },
    ],
  },

  '/pdf/compress-to-100kb': {
    badge: 'Strict 100KB Upload Gate',
    heading: 'Hitting 100KB Without Smearing Official Stamps or QR Codes',
    subheading:
      'Practical DPI and grayscale tradeoffs when scholarship, domicile, or caste portals cap PDFs at 100KB.',
    sections: [
      {
        title: 'What Fits Comfortably Under 100KB',
        paragraphs: [
          'One A4 certificate scanned at 100-115 DPI in grayscale fits between 65KB and 95KB with clearly legible roll numbers and QR verification blocks. Trying to cram five or more full-color sheets into 100KB forces JPEG quality low enough to blur small digits.',
        ],
        bullets: [
          'Drop extra cover sheets or blank back pages using Split PDF before running compression.',
          'Switch black-ink forms (domicile, caste, income certificates) to grayscale rather than RGB color.',
          'Keep final weight around 85-95KB so rounding differences do not trip a strict 100KB validator.',
        ],
      },
      {
        title: 'Troubleshooting Blurry Output',
        paragraphs: [
          'Phone cameras shot in dim room light introduce color noise that eats KB budget. Retaking the photo in bright daylight cropped tightly around the paper borders preserves far sharper text under 100KB.',
        ],
      },
    ],
  },

  '/pdf/compress-to-200kb': {
    badge: '200KB Exam & KYC Standard',
    heading: 'Balancing Readability and File Size Below 200KB',
    subheading:
      'Settings for UPSC, State PSC, SSC, and admission verification PDFs locked to a 200KB ceiling.',
    sections: [
      {
        title: 'Page Count vs Resolution Tradeoffs',
        paragraphs: [
          'Between 1 and 3 A4 pages fit cleanly below 200KB at 120-150 DPI. Beyond 4 sheets, switch from full RGB color to grayscale or raise the target only if the portal lists separate upload slots.',
        ],
        table: {
          headers: ['Pages in PDF', 'Recommended Mode', 'Expected Readability'],
          rows: [
            ['1-2 pages', '140-150 DPI Color', 'Sharp stamps, color seal & microtext'],
            ['3-4 pages', '115-130 DPI Grayscale', 'Clear signatures and printed tables'],
            ['5+ pages', '96-110 DPI Grayscale', 'Readable headings; tight QR risk on small seals'],
          ],
        },
      },
      {
        title: 'Browser Limits',
        paragraphs: [
          'Pages render onto an HTML5 Canvas sequentially in your browser RAM so no documents touch remote servers. Close unneeded background tabs if compressing 15+ high-DPI DSLR scans on mobile.',
        ],
      },
    ],
  },

  '/pdf/merge': {
    badge: 'Local Page Assembly',
    heading: 'Combining PDFs Without Breaking Page Dimensions or Order',
    subheading:
      'How client-side PDF assembly preserves original fonts while letting you reorder chapters before export.',
    sections: [
      {
        title: 'Vector Preservation & Encrypted Inputs',
        paragraphs: [
          'Merging copies page content trees directly using pdf-lib rather than rasterizing text into images. Fonts, hyperlinks inside pages, and crisp vector diagrams stay identical to the source documents.',
          'Password-protected PDFs (including UIDAI e-Aadhaar or encrypted bank slips) cannot be parsed until decrypted with their open password in Remove PDF Password.',
        ],
        bullets: [
          'Reorder mixed documents (cover letter, marksheets, experience certificates) using card drag controls.',
          'Keep total input size within ~80-100MB on phones and ~300MB on desktops to respect browser ArrayBuffer limits.',
          'If your combined file exceeds a portal KB limit, pass the exported file straight into Compress PDF.',
        ],
      },
    ],
  },

  '/pdf/combine-marksheets': {
    badge: 'Academic Transcript Merger',
    heading: 'Standardizing Mixed Marksheets & Camera Photos for Admissions',
    subheading:
      'Solving uneven zoom levels and oversized file weights when joining semester sheets for JoSAA, CUET, or university counselling.',
    sections: [
      {
        title: 'Handling Mixed Page Sizes (A4 PDF + Phone Camera JPG)',
        paragraphs: [
          'Official DigiLocker PDFs export at standard 595 x 842pt A4 width, whereas smartphone camera scans often import as huge 4000px canvases that appear 5x wider when merged blindly. Enabling uniform A4 page normalization scales every page proportionally so verifiers scroll smoothly without zooming out.',
        ],
        bullets: [
          'Accepts Semester PDFs alongside JPG/PNG photographs in one combined queue.',
          'Use target KB compression immediately after ordering if a portal caps uploads at 500KB or 1MB.',
          'Verify upside-down scans in preview and rotate individual sheets cleanly.',
        ],
      },
    ],
  },

  '/pdf/split': {
    badge: 'Exact Range Extraction',
    heading: 'Extracting Specific Certificate Sheets From Multi-Page Bundles',
    subheading:
      'Pull individual pages or custom ranges locally without re-compressing underlying text or scans.',
    sections: [
      {
        title: 'Range Syntax & Use Cases',
        paragraphs: [
          'Instead of re-scanning a single annexure from a 40-page brochure or service book, extract exact pages cleanly by typing individual page numbers and ranges such as 1, 3, 5-8.',
        ],
        bullets: [
          'Single Merged Range: Saves your listed selection into one clean PDF file.',
          'Explode All Pages: Splits every page into numbered standalone PDFs bundled in a single ZIP download.',
          'Preserves original DPI and vector fonts identically from the source PDF.',
        ],
      },
    ],
  },

  '/pdf/organize': {
    badge: 'Visual Page Grid',
    heading: 'Reordering, Rotating & Cleaning Up PDF Page Trees',
    subheading:
      'Fix sideways scanner sheets and drop blank back pages visually before sending contracts or applications.',
    sections: [
      {
        title: 'Permanent Rotation vs Viewer Rotation',
        paragraphs: [
          'Rotating a PDF only inside Chrome viewer resets as soon as someone else opens it. Updating page rotation metadata directly inside the PDF catalog fixes upright orientation permanently across Adobe Acrobat, Apple Preview, and mobile portals.',
        ],
        bullets: [
          'Rotate single mis-scanned sheets 90 or 180 degrees independently.',
          'Remove blank reverse pages inserted by duplex office scanners.',
          'Drag thumbnails into sequence before saving a clean single copy.',
        ],
      },
    ],
  },

  '/pdf/edit': {
    badge: 'Client-Side Annotator',
    heading: 'Signing Forms, Adding Text & Applying Visual Whiteout',
    subheading:
      'Practical guidance for filling non-fillable PDFs and handling permanent vs visual redaction.',
    sections: [
      {
        title: 'Understanding Whiteout vs Irreversible Redaction',
        paragraphs: [
          'Drawing whiteout boxes covers visual elements on the rendered page. However, if the underlying file contains selectable text, copying and pasting across a visual whiteout box can still expose covered characters unless pages are rasterized.',
          'For identity numbers such as Aadhaar digits or bank account headers, prefer Mask Aadhaar or flatten the final edited pages to raster PDF images before sharing externally.',
        ],
        bullets: [
          'Place drawn or transparent PNG signatures over declaration lines.',
          'Add plain typed dates, checkboxes, and short text answers onto static government forms.',
          'Save directly in browser memory without sending agreements to external cloud editors.',
        ],
      },
    ],
  },

  '/pdf/pdf-to-excel': {
    badge: 'Table Extraction',
    heading: 'Extracting Text Coordinates From Digital Statements Into XLSX',
    subheading:
      'Why digital PDF tables convert cleanly while photographed paper receipts need OCR first.',
    sections: [
      {
        title: 'Digital Text Coordinates vs Flat Scans',
        paragraphs: [
          'Digital bank statements and GST bills generated by accounting software store X/Y coordinates for each string. By grouping items sharing horizontal baselines and aligning columns horizontally, rows convert directly into native .xlsx spreadsheets.',
          'If a PDF was created with a phone camera or flatbed scanner, zero text coordinates exist inside the file—pass it through PDF OCR first to read characters.',
        ],
        bullets: [
          'Runs PDF.js coordinate extraction and SheetJS workbook assembly entirely inside browser memory.',
          'Multi-line wrapped descriptions may occasionally split across adjacent rows; check Totals after opening.',
        ],
      },
    ],
  },

  '/pdf/pdf-to-word': {
    badge: 'DOCX Reconstruction',
    heading: 'Turning Text PDFs Into Editable Word Documents',
    subheading:
      'Knowing what converts faithfully versus where complex desktop layouts need quick touch-ups in Word.',
    sections: [
      {
        title: 'Reflowable Paragraphs vs Fixed Vector Design',
        paragraphs: [
          'PDF files specify fixed visual coordinates rather than flowing paragraphs or table borders. Reconstructing clean .docx files works best on resumes, reports, notices, and court drafts with standard top-to-bottom column flow.',
        ],
        bullets: [
          'Scanned image-only PDFs contain no selectable characters; run PDF OCR first if text cannot be highlighted in Chrome.',
          'Complex brochures with overlapping text boxes or custom desktop fonts fall back to clean standard Word styles.',
        ],
      },
    ],
  },

  '/pdf/word-to-pdf': {
    badge: 'OOXML to A4 PDF',
    heading: 'Converting DOCX Documents to Portal-Ready PDFs in Browser',
    subheading:
      'Important font substitution behavior when exporting resumes or submissions without Microsoft Word.',
    sections: [
      {
        title: 'Font Substitution & Pagination Notes',
        paragraphs: [
          'Client-side conversion parses standard OOXML .docx styles cleanly without transmitting private drafts over HTTP. Because browsers cannot legally bundle commercial proprietary fonts like Calibri or Cambria, pages use metric-equivalent system sans/serif faces.',
          'For strict 1-page resumes right against the bottom margin, inspect line wrap after conversion in preview before submitting.',
        ],
        bullets: [
          'Supports modern .docx archives (Office 2007 and later); re-save legacy binary .doc files first.',
          'Generates crisp A4 paginated PDFs ready for uploading or merging.',
        ],
      },
    ],
  },

  '/pdf/to-image': {
    badge: 'DPI Raster Export',
    heading: 'Choosing Between JPG and PNG at 72 to 300 DPI',
    subheading:
      'Export PDF pages as sharp standalone images or a zipped batch directly from your browser.',
    sections: [
      {
        title: 'DPI Guide for Web, Exam Portals & Print',
        paragraphs: [
          'Higher DPI multiplies pixel count quadratically: a 300 DPI A4 sheet measures 2480 x 3508 pixels compared to 1240 x 1754 pixels at 150 DPI.',
        ],
        table: {
          headers: ['Resolution', 'A4 Pixel Size', 'Best Use Case'],
          rows: [
            ['72-100 DPI', '~595-827 px wide', 'Quick WhatsApp previews & tiny KB thumbnails'],
            ['150 DPI', '~1240 x 1754 px', 'Online portal document JPG uploads & readable notes'],
            ['200-300 DPI', '1654-2480 px wide', 'High-detail line diagrams, charts, or print shops'],
          ],
        },
      },
      {
        title: 'Format Advice',
        paragraphs: [
          'Choose JPG for camera certificates and small portal KB uploads; choose PNG only for crisp charts or UI screenshots where JPEG ringing blurs fine lines.',
        ],
      },
    ],
  },

  '/pdf/ocr': {
    badge: 'Local WASM OCR',
    heading: 'Extracting Selectable Text From Scanned PDFs & Receipts',
    subheading:
      'Uses Tesseract WebAssembly in your browser; fetches trained language data once from CDN while keeping your PDF files local.',
    sections: [
      {
        title: 'Network & Privacy Behavior Explained Accurately',
        paragraphs: [
          'Your scanned PDF never leaves your device. When you start OCR for a chosen script (English, Hindi, or mixed regional scripts), the browser downloads the corresponding ~4-15MB Tesseract traineddata file from jsDelivr CDN and runs character recognition locally on your CPU.',
        ],
        bullets: [
          'First run pauses briefly while caching the language file in your browser.',
          'Flat, high-contrast black text on white paper yields far higher accuracy than skewed yellow-paper camera shots.',
          'Skewed stamps, heavy watermarks, or messy handwriting remain prone to character substitutions—proofread numeric IDs carefully.',
        ],
      },
    ],
  },

  '/pdf/mask-aadhaar': {
    badge: 'UIDAI KYC Redaction',
    heading: 'Safely Hiding the First 8 Digits on Aadhaar Copies',
    subheading:
      'Why flat visual overlays on digital e-Aadhaar PDFs can still leak hidden digits—and how raster flattening prevents it.',
    sections: [
      {
        title: 'Flattened Redaction vs Overlay Boxes',
        paragraphs: [
          'UIDAI permits sharing Masked Aadhaar (showing only XXXX-XXXX and the last 4 digits) for non-statutory KYC such as hotel check-ins, SIM cards, or tenant verification. Covering digits with a regular PDF black rectangle fails if the underlying text stream remains selectable.',
          'This tool draws opaque redactions over your chosen digit zones and flattens each exported sheet into clean raster pixels so covered numbers cannot be copied out or uncovered.',
        ],
        bullets: [
          'Remember to cover the small vertical/enrolment number blocks or QR barcode if a verifier only needs photo and address.',
          'If opening an encrypted UIDAI e-Aadhaar PDF, unlock it locally with your NAME4+YYYY password first.',
        ],
      },
    ],
  },

  '/pdf/protect': {
    badge: 'Local PDF Encryption',
    heading: 'Adding Open-Password Protection Before Emailing Sensitive PDFs',
    subheading:
      'Encrypt financial records, salary slips, and KYC packs locally so no plaintext document or passphrase reaches a server.',
    sections: [
      {
        title: 'Key Handling & Compatibility',
        paragraphs: [
          'Passwords are applied inside local browser crypto/WASM buffers and discarded when you close the tab. Because nothing is stored or transmitted, FileZenith cannot reset or recover lost passphrases.',
        ],
        bullets: [
          'Keep an unlocked archive copy offline before sharing the password-protected version.',
          'Share the PDF password over a separate channel (such as SMS/phone) from the email attachment.',
        ],
      },
    ],
  },

  '/pdf/remove-password': {
    badge: 'Authorized Decryption',
    heading: 'Removing Open Passwords From Statements & e-Aadhaar You Own',
    subheading:
      'Strip repeated password prompts when printing or uploading documents whose valid open password you already hold.',
    sections: [
      {
        title: 'Legitimate Password Removal Scope',
        paragraphs: [
          'Government portals, PDF mergers, and thermal print kiosks reject encrypted PDFs automatically. This tool decrypts a locked PDF inside browser memory after you supply the valid owner/open password (for example, UIDAI UPPERCASE-4-letters + Birth Year on e-Aadhaar, or PAN/DOB formats on bank slips).',
          'Unknown passwords cannot be cracked, bypassed, or brute-forced.',
        ],
      },
    ],
  },

  '/pdf/pdf-to-azw3': {
    badge: 'Kindle KF8 Container',
    heading: 'Converting Text-Based PDFs Into Reflowable AZW3 Books',
    subheading:
      'Prepare study guides and articles for Kindle USB transfer without 50MB email delivery caps.',
    sections: [
      {
        title: 'Text PDFs vs Scanned Image Textbooks',
        paragraphs: [
          'Reflowable AZW3 conversion extracts headings and text paragraphs so Kindle readers can scale font sizes cleanly on 6-inch E-Ink screens. Multi-column academic papers or image-only scanned PDFs do not reflow cleanly into single columns.',
        ],
        bullets: [
          'Sideload the exported .azw3 directly into your Kindle /documents folder over USB.',
          'DRM-encrypted commercial PDFs must be DRM-free before parsing in browser.',
        ],
      },
    ],
  },

  '/image/compress': {
    badge: 'Target KB Image Engine',
    heading: 'Shrinking JPG, PNG & WebP Photos Without Trial-and-Error Guessing',
    subheading:
      'Live byte estimation using local Canvas resampling with automatic EXIF location cleanup.',
    sections: [
      {
        title: 'Why Dimension Scaling Matters Alongside Quality',
        paragraphs: [
          'Lowering JPEG quality from 92% to 40% on a huge 4000 x 3000px phone photo still leaves hundreds of kilobytes per image and introduces ugly compression blocks. Stepping long-edge pixels down cleanly (for instance 1200px or 600px) yields sharp visuals at a fraction of the KB size.',
        ],
        bullets: [
          'Convert transparent PNG screenshots onto white JPG when targeting tight 20-100KB limits.',
          'Canvas export drops hidden phone GPS location and camera tags unless specifically excluded.',
        ],
      },
    ],
  },

  '/image/compress-to-20kb': {
    badge: 'Strict 10–20KB Range',
    heading: 'Keeping Signatures and Thumbprints Readable Inside 10–20KB',
    subheading:
      'Practical pixel and paper-contrast rules for passing NIC, SSC, UPSC, and bank signature checks.',
    sections: [
      {
        title: 'Avoiding Rejections at Both 10KB and 20KB Bounds',
        paragraphs: [
          'Clean white-paper scans shrink aggressively—sometimes falling below a portal 10KB minimum! Conversely, grey shadowed desk photos waste bytes and hit blur past 20KB. Cropping tightly around dark black-ink strokes on unlined white paper hits 12-18KB reliably.',
        ],
        bullets: [
          'Recommended starting width: 280px to 450px wide in baseline JPG format.',
          'Target 14-18KB rather than 19.9KB to leave headroom for filesystem byte-size checks.',
          'Use Signature Resizer (10-20KB) if you also need B&W contrast threshold cleanup on shadowed paper.',
        ],
      },
    ],
  },

  '/image/compress-to-50kb': {
    badge: '20–50KB Portrait Target',
    heading: 'Preparing Crisp Passport & Form Photos Between 20KB and 50KB',
    subheading:
      'Balanced JPEG subsampling so facial features, ears, and background walls stay clean under 50KB.',
    sections: [
      {
        title: 'Dimensions That Keep Portraits Sharp Under 50KB',
        paragraphs: [
          'Uploading a 12MP portrait forces severe compression artifacts when squeezed into 45KB. Scaling portrait photos cleanly to 3.5:4.5 ratio (around 350 x 450px to 413 x 531px at 300 DPI print equivalent) gives plenty of KB room per pixel for clear skin and eyes.',
        ],
        bullets: [
          'Aim safely between 32KB and 46KB when forms enforce 20KB-50KB.',
          'Always verify baseline JPEG output rather than renamed PNG or WebP extensions.',
        ],
      },
    ],
  },

  '/image/passport-maker': {
    badge: 'Official Photo & Cut Sheet',
    heading: 'Exact Dimension Standards & Printable 4x6 / A4 Sheet Layouts',
    subheading:
      'Compare India, US/OCI, UK, and Schengen requirements before cropping and printing photos.',
    sections: [
      {
        title: 'Common Country Dimensions Reference',
        paragraphs: [
          'Different visa and identity authorities expect distinct physical proportions and digital pixel sizes:',
        ],
        table: {
          headers: ['Destination / Portal', 'Physical Size', 'Common Digital Spec (300 DPI)'],
          rows: [
            ['India Passport / Schengen / UK', '35 x 45 mm', '413 x 531 px (or portal scaled ~20-50KB JPG)'],
            ['US Visa / Indian OCI / PAN', '2 x 2 inch (51 x 51 mm)', '600 x 600 px square (1:1 aspect ratio)'],
            ['Postal Stamp Size', '20 x 25 mm', '236 x 295 px'],
          ],
        },
      },
      {
        title: 'Printing Multi-Up Sheets Correctly',
        paragraphs: [
          'When taking the exported 4x6-inch or A4 PDF collage to a local photo shop or printing at home, set printer scaling to "Actual Size / 100%" instead of "Fit to Page" so finished cutouts measure exact millimeters.',
        ],
      },
    ],
  },

  '/image/pics-to-pdf': {
    badge: 'Multi-Page Photo PDF',
    heading: 'Turning Phone Document Photos Into Neat A4 Assignment & Bill PDFs',
    subheading:
      'Reorder camera frames, equalize margins, and flatten uneven grey lighting onto white PDF sheets.',
    sections: [
      {
        title: 'Clean Document Workflows',
        paragraphs: [
          'Direct smartphone JPGs often print as giant zoomed pages or carry cluttered wooden table edges. Cropping edges first and applying B&W contrast cleanup makes notes and scanned receipts light in KB size and far easier to print.',
        ],
        bullets: [
          'Combines JPG, PNG, WebP, and decoded HEIC frames cleanly in browser RAM.',
          'Exports uniform A4 portrait pages ready for email or portal PDF compression.',
        ],
      },
    ],
  },

  '/image/remove-background': {
    badge: 'Local ONNX Cutout',
    heading: 'How In-Browser Background Segmentation Protects Portrait Photos',
    subheading:
      'Model weights download from CDN once; your portrait pixels remain strictly on your device.',
    sections: [
      {
        title: 'Best Lighting for Clean Edges Around Hair & Glasses',
        paragraphs: [
          'Browser segmentation runs locally over WebGPU or WASM using cached ONNX weights (~20-40MB fetched once from static CDN). Soft even lighting facing the camera without harsh dark shadows behind your ears yields crisp cutouts ready for transparent PNG or solid white/blue ID backdrops.',
        ],
        bullets: [
          'Keep original clothing shoulders intact; avoid white shirts blended into blown-out white walls.',
          'Export direct white-background JPG if preparing an Indian exam or passport photo.',
        ],
      },
    ],
  },

  '/image/convert-heic': {
    badge: 'Apple HEIF Decoder',
    heading: 'Converting iPhone HEIC Photos Without Cloud Uploads or Paid Codecs',
    subheading:
      'Fixing file rejections on Windows PCs and Indian application portals cleanly in Chrome or Safari.',
    sections: [
      {
        title: 'Why Renaming .heic to .jpg Fails Portals',
        paragraphs: [
          'iPhones save space using HEVC compression wrapped inside `.heic` containers. Government websites, older Windows Office versions, and KYC portals inspect magic header bytes inside the file and immediately reject renamed extensions.',
          'Local WASM decoding converts pixels accurately into true JPEG/PNG headers while applying EXIF upright rotation automatically.',
        ],
      },
    ],
  },

  '/image/webp-to-jpg': {
    badge: 'Clean JPEG Compatibility',
    heading: 'Solving Black-Background Bugs & WebP Rejections on Older Apps',
    subheading:
      'Flattens WebP alpha channels cleanly onto solid white before writing baseline JPEG files.',
    sections: [
      {
        title: 'Handling Alpha Channels Safely',
        paragraphs: [
          'Images saved from modern web browsers often download as `.webp`. Many offline HR systems, MS Office templates, and bank upload validators reject WebP completely—and naive converters turn transparent WebP corners pitch black when saving JPG. Painting onto explicit #ffffff white preserves crisp edges.',
        ],
      },
    ],
  },

  '/image/png-to-jpg': {
    badge: 'Alpha-Safe PNG to JPG',
    heading: 'Cutting Heavy PNG Screenshot Size for Faster Web & Portal Uploads',
    subheading:
      'Flattens transparent layers onto pure white #ffffff backgrounds before baseline JPEG encoding.',
    sections: [
      {
        title: 'When to Keep PNG vs Convert to JPG',
        paragraphs: [
          'Keep PNG when you explicitly need alpha transparency for website logos or UI overlays. Convert to JPG whenever submitting scanned documents, ID photos, or signatures to size-limited portals, where losslessly stored camera noise makes PNG 5-10x larger than necessary.',
        ],
      },
    ],
  },

  '/image/resize': {
    badge: 'Exact Pixel Control',
    heading: 'Resizing Without Squishing Proportions or Failing Pixel Validators',
    subheading:
      'Match strict width x height requirements cleanly using aspect-locked scaling.',
    sections: [
      {
        title: 'Avoid Aspect-Ratio Distortion',
        paragraphs: [
          'Forcing a tall 3:4 portrait directly into 213 x 213 square pixels stretches ears and jaws vertically—which automated face validators often flag. Always crop cleanly to the target shape first in Image Cropper, then scale pixels here.',
        ],
        bullets: [
          'Lock aspect ratio when resizing marketing graphics or landscape banners.',
          'Uncheck lock only after confirming cropped dimensions match target orientation.',
        ],
      },
    ],
  },

  '/image/crop': {
    badge: 'Aspect Crop & Rotate',
    heading: 'Preparing Correctly Oriented Portraits & Documents Before Compression',
    subheading:
      'Crop distracting backgrounds and bake EXIF rotation permanently into upright pixels.',
    sections: [
      {
        title: 'Exam & ID Aspect Presets',
        paragraphs: [
          'Choosing 3.5:4.5 or 1:1 early prevents cropping heads too tightly after sizing down. Saving cropped pixels through Canvas strips ambiguous phone orientation tags so uploaded images never appear sideways inside portal thumbnails.',
        ],
      },
    ],
  },

  '/utility/metadata-remover': {
    badge: 'EXIF & PDF Info Scrub',
    heading: 'Checking & Clearing Hidden GPS Coordinates and Author Tags',
    subheading:
      'Inspect exactly what cameras and Word processors embed before sharing personal files publicly.',
    sections: [
      {
        title: 'Fields Commonly Left Behind in Unedited Files',
        paragraphs: [
          'Raw camera photos embed GPS latitude/longitude coordinates, exact shutter timestamp, phone model, and lens serial tags. PDF exports store username/author strings, software producers, and creation timestamps in both trailer `/Info` dictionaries and XMP XML blocks.',
        ],
        bullets: [
          'Inspect detected tags on-screen before running local scrubbing.',
          'Canvas re-encoding strips image EXIF completely; pdf-lib metadata clearing erases Info/XMP strings.',
        ],
      },
    ],
  },

  '/utility/invoice-generator': {
    badge: 'GST & HRA PDF Builder',
    heading: 'Building GST Tax Invoices, Proforma Estimates & Section 10(13A) HRA Receipts',
    subheading:
      'Clean printable A4 vector PDFs built locally without storing business turnover or tenant details online.',
    sections: [
      {
        title: 'HRA Rent Receipt Compliance Checklist (India)',
        paragraphs: [
          'When generating monthly or quarterly HRA rent receipts for Indian salaried tax proofs, verify three employer payroll checks:',
        ],
        bullets: [
          'Landlord PAN is mandatory under Section 10(13A) / CBDT circulars whenever total annual rent exceeds Rs 1,00,000.',
          'Affix a Rs 1 revenue stamp signed across by the landlord when rent paid in cash exceeds Rs 5,000 per receipt.',
          'Match tenant name, rental address, period dates, and landlord signature consistently across bank/UPI transfer logs.',
        ],
      },
    ],
  },

  '/utility/pages-to-word': {
    badge: 'Apple Pages Unpacker',
    heading: 'Reading & Converting .pages Containers on Windows Chrome & Edge',
    subheading:
      'Extract text and structure from Mac documents locally when senders forget to export as DOCX.',
    sections: [
      {
        title: 'Archive Structure Notes',
        paragraphs: [
          'Modern Apple `.pages` files store compressed ZIP packages containing `.iwa` protocol-buffer streams and quick-look data. Unpacking inside local browser buffers converts readable copy into standard `.docx` without needing macOS or iCloud sign-in.',
          'Note that `.pages` files saved inside old iWork 09 package folders (directories instead of single zip files) must be zipped on macOS first.',
        ],
      },
    ],
  },

  '/utility/numbers-to-excel': {
    badge: 'Apple Numbers Unpacker',
    heading: 'Converting Mac & iPad .numbers Workbooks Into Standard .xlsx Sheets',
    subheading:
      'Open shared accounting logs, inventories, or mark lists cleanly inside Microsoft Excel on Windows.',
    sections: [
      {
        title: 'Data & Formatting Fidelity',
        paragraphs: [
          'Browser unpacking parses sheet names, numeric values, and text tables into standard multi-tab `.xlsx` spreadsheets locally. Proprietary Apple chart visuals or cell styling simplify cleanly down to raw structured values so formulas and filtering work in Excel or Google Sheets.',
        ],
      },
    ],
  },

  '/utility/age-calculator': {
    badge: 'Exact Cut-Off Math',
    heading: 'Checking Exam Age Eligibility Against Official Notification Cut-Off Dates',
    subheading:
      'Calendar-accurate leap-year calculation for SSC, UPSC, IBPS, Railways, and State PSC circulars.',
    sections: [
      {
        title: 'Why Portal Cut-Off Dates Matter',
        paragraphs: [
          'Most Indian recruitment boards check minimum and maximum age limits on a specific reckoning date (often 01 January, 01 July, or 01 August of the advertisement year) alongside strict "born not earlier than / not later than" inclusive date windows.',
          'Always verify category-specific age relaxation clauses directly in the official exam notification PDF before applying.',
        ],
      },
    ],
  },

  '/tools/signature-resizer-10-to-20kb': {
    badge: 'Portal Signature Preset',
    heading: 'Cropping, B&W Cleaning & Sizing Ink Signatures to 10KB–20KB',
    subheading:
      'Built for portals that reject gray shadowed paper, vertical orientations, or files under 10KB.',
    sections: [
      {
        title: 'Shooting Clean Signatures With a Phone Camera',
        paragraphs: [
          'Use blank unruled white A4 paper and a black gel or ballpoint pen in uniform bright room light. Enable B&W Cleanup on gray desk shadows so background noise does not waste KB budget or fail automated contrast checks.',
        ],
        bullets: [
          'Default crop outputs 400 x 200px or 140 x 60px baseline JPG between 12KB and 18KB.',
          'Never sign entirely in capital letters—recruitment guidelines typically require running handwriting.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why was my signature rejected despite being under 20KB?',
        answer:
          'Common portal errors besides max KB are falling below the 10KB minimum, writing on lined notebook paper, sideways portrait orientation, or uploading a renamed PNG/WebP file.',
      },
      {
        question: 'Which ink color works cleanest after B&W threshold cleanup?',
        answer:
          'Black ink on plain white paper gives clean solid contrast; blue ink works too when photographed evenly without flash glare.',
      },
    ],
  },

  '/tools/ssc-photo-resizer': {
    badge: 'SSC Upload Preset',
    heading: 'SSC Photo & Signature Specifications (20–50KB & 10–20KB)',
    subheading:
      'Cropping 3.5 x 4.5cm photos and 4.0 x 2.0cm signatures for SSC OTR, CGL, CHSL, MTS, and GD.',
    sections: [
      {
        title: 'Common SSC Portal Spec Guidelines',
        paragraphs: [
          'While new SSC One-Time Registration portals increasingly use live webcam capture for photographs, signature uploads and select regional portals still expect properly cropped baseline JPG files within tight dimensions.',
        ],
        table: {
          headers: ['Upload Slot', 'Aspect / Print Ratio', 'Typical KB Range', 'Key Rule'],
          rows: [
            ['Passport Photo', '3.5 cm x 4.5 cm', '20 KB - 50 KB', 'Plain background, face forward, no spectacles glare'],
            ['Signature Scan', '4.0 cm x 2.0 cm (or 6.0 x 2.0)', '10 KB - 20 KB', 'Black/blue ink on plain white paper, horizontal'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Are spectacles allowed in SSC photographs?',
        answer:
          'SSC notifications routinely disqualify photos with reflection on eyeglasses or tinted lenses, and recent notices strongly advise removing spectacles altogether for clean facial recognition.',
      },
      {
        question: 'Why does the SSC portal say image is blurred even under 50KB?',
        answer:
          'Uploading heavily zoomed crops from group photos or small WhatsApp forwards produces pixelation. Use an original sharp camera shot cropped cleanly before sizing to 35-45KB.',
      },
    ],
  },

  '/tools/upsc-photo-resizer': {
    badge: 'UPSC OTR & DAF Preset',
    heading: 'Meeting UPSC Civil Services & NDA/CDS Pixel and KB Requirements',
    subheading:
      'Aligns square/350x350-to-1000x1000 px ranges and 20–300KB file weights cleanly in browser.',
    sections: [
      {
        title: 'UPSC Photo & Name/Date Rules',
        paragraphs: [
          'UPSC notifications specify square pixel tolerances (minimum 350 x 350 px up to 1000 x 1000 px in recent cycles, 20KB to 300KB) and note rules around printing candidate name and photo-taken date cleanly along the bottom border.',
        ],
        bullets: [
          'Check the current year UPSC notification carefully regarding Name + Date stamp wording and three-quarters face coverage.',
          'Target 60KB-180KB at 500 x 500px or 600 x 600px for crisp clarity well inside 20KB-300KB.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can UPSC accept PNG images or strictly JPG?',
        answer:
          'UPSC OTR accepts strictly `.jpg` / `.jpeg` encoding and checks image pixel bounds client- and server-side on upload.',
      },
      {
        question: 'How much of the frame should the face occupy?',
        answer:
          'Leave clean white wall margin above hair while keeping face and upper shoulders clear (~75% coverage requested in recent circulars), plus legible bottom caption if applying under that rule.',
      },
    ],
  },

  '/tools/ibps-sbi-photo-resizer': {
    badge: 'Banking Portal Preset',
    heading: 'IBPS PO, Clerk & SBI Exact Pixel Presets (200x230, 140x60, 240x240)',
    subheading:
      'Formats Photograph, Signature, Left Thumb Impression, and Handwritten Declaration cleanly.',
    sections: [
      {
        title: 'Standard IBPS & SBI Four-Document Spec Table',
        paragraphs: [
          'Bank applications validate all four scanned items separately with tight pixel and kilobyte bounds:',
        ],
        table: {
          headers: ['Document Type', 'Typical Pixel Dimensions', 'Typical KB Range'],
          rows: [
            ['Photograph', '200 x 230 px', '20 KB - 50 KB JPG'],
            ['Signature', '140 x 60 px', '10 KB - 20 KB JPG'],
            ['Left Thumb Impression', '240 x 240 px (3 x 3 cm)', '20 KB - 50 KB JPG'],
            ['Handwritten Declaration', '800 x 400 px (10 x 5 cm)', '50 KB - 100 KB JPG'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Does IBPS reject signatures written entirely in CAPITAL letters?',
        answer:
          'Yes. Both IBPS and SBI circulars explicitly state that signatures and handwritten declarations written in ALL CAPS will not be accepted.',
      },
      {
        question: 'Is blue or black stamp pad required for the Left Thumb Impression?',
        answer:
          'Banking guidelines accept black or blue stamp-pad impressions clearly pressed on plain white paper without smudging lines.',
      },
    ],
  },

  '/tools/rrb-railway-photo-resizer': {
    badge: 'RRB CEN Portal Preset',
    heading: 'RRB NTPC, Group D, ALP & Technician Photo & Signature Formatting',
    subheading:
      'Sized for 35 x 45mm (320 x 240px+ minimum) white-background portraits and clean white-paper signatures.',
    sections: [
      {
        title: 'Railway Recruitment Board Rejection Avoidances',
        paragraphs: [
          'RRB application scrutiny rejects hundreds of forms every cycle for coloured backgrounds, sunglasses/goggles, cropped foreheads, or low-contrast signatures. Keep pure plain white background lighting and check the latest CEN notification PDF before final lock.',
        ],
        bullets: [
          'Photograph: 35mm x 45mm aspect ratio, JPG, typically 30KB-70KB (verify exact CEN limits).',
          'Signature: Running handwriting on plain white paper, black/blue ink, JPG typically 30KB-70KB (check circular).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does RRB insist on a strict white background instead of studio blue?',
        answer:
          'Recent RRB CEN instructions specify a plain white background for uniform biometric verification at computer-based test centers.',
      },
      {
        question: 'Can I keep a crisp high-res photo under the CEN KB cap?',
        answer:
          'Yes—setting dimensions around 350 x 450px or 413 x 531px retains full crispness inside 35-65KB.',
      },
    ],
  },

  '/tools/neet-photo-resizer': {
    badge: 'NTA NEET UG Preset',
    heading: 'NEET Passport (35x45mm), Postcard (4x6 in) & Left+Right Finger Formatting',
    subheading:
      'Prepare passport photos, 4x6 postcard portraits, and 10-finger impression scans under NTA bulletin specs.',
    sections: [
      {
        title: 'NTA NEET UG Document Dimensions Summary',
        paragraphs: [
          'NTA bulletins typically require a white-background photograph showing 80% face with both ears clearly visible, plus optional Name and Date below in specific cycles:',
        ],
        table: {
          headers: ['Upload Item', 'Physical / Spec Format', 'Typical File Limit'],
          rows: [
            ['Passport Size Photo', 'White background, 80% face + ears visible', '10 KB - 200 KB JPG'],
            ['Postcard Photo (4 x 6 in)', 'Same portrait on 4 x 6 inch frame', '10 KB - 200 KB JPG'],
            ['Left & Right Hands (10 Fingers)', 'Full palm + fingers impression on white paper', '10 KB - 200 KB JPG'],
            ['Signature Scan', 'Running handwriting, black pen on white paper', '4 KB - 30 KB JPG'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Should both Passport and Postcard photos match identically?',
        answer:
          'Yes. NTA instructs candidates to use the same photograph for the passport slot, 4x6 postcard print, admit card pasting, and counselling attendance.',
      },
      {
        question: 'Must all 10 fingers fit on one image for NEET?',
        answer:
          'Yes—recent NTA bulletins ask for Left and Right hand fingers and thumb impressions together clearly scanned on plain white paper.',
      },
    ],
  },

  '/tools/photo-name-date-generator': {
    badge: 'Name & Date Caption Stamp',
    heading: 'Adding Clean White Strip Name + Date Text Beneath Exam Portraits',
    subheading:
      'Matches traditional SSC, NDA, UPSC, State PSC, and NEET white-banner caption requirements in browser.',
    sections: [
      {
        title: 'Formatting Clean Caption Strips',
        paragraphs: [
          'Place the candidate name cleanly in bold black text over a solid white footer strip without overlapping the chin or collar, followed by DOP (Date of Photo) in readable DD-MM-YYYY or DD/MM/YYYY format.',
        ],
        bullets: [
          'Verify current cycle exam rules: some new portals forbid edited captions while others strictly mandate them.',
          'Exports baseline JPG cleanly sized to 20KB-50KB or 50KB-100KB as selected.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does adding the text banner cover up part of my shirt?',
        answer:
          'When "Extend White Footer" is enabled cleanly, the banner sits cleanly below the neck/collar; inspect preview so chin clarity stays well clear.',
      },
      {
        question: 'What photo date should I print on the strip?',
        answer:
          'Use the recent date on which the photo was actually taken (typically within 3 months prior to application notification date).',
      },
    ],
  },

  '/tools/aadhaar-card-print': {
    badge: 'UIDAI Print Layout',
    heading: 'Setting Up Exact CR80 Smart Card Dimensions (85.6 x 54mm) on A4 Paper',
    subheading:
      'How to crop downloaded e-Aadhaar front/back panels cleanly for folding or PVC card printing.',
    sections: [
      {
        title: 'CR80 Card Dimensions & Printer Scaling',
        paragraphs: [
          'Official plastic ID cards adhere to ISO/IEC 7810 ID-1 (CR80): 85.60 mm wide by 53.98 mm tall. Rendering the unlocked e-Aadhaar PDF at 300 DPI locally inside your browser lets you crop front and back panels onto clean cut-guide boxes on A4.',
        ],
        bullets: [
          'Always unlock password-protected e-Aadhaar locally (first 4 uppercase name letters + birth year YYYY).',
          'In your print dialog, disable "Fit to Printable Area" and print at "100% / Actual Size" so the cutout matches standard lamination pouches.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is my e-Aadhaar PDF or password sent to any server when unlocking here?',
        answer:
          'No. Decryption, 300 DPI Canvas rendering, and CR80 A4 sheet assembly run completely inside browser memory.',
      },
      {
        question: 'Why did my printed cutout measure slightly smaller than a standard PVC card?',
        answer:
          'Most browsers default to "Fit to Page Margins", shrinking A4 artwork by ~4-6%. Explicitly switch Print Scale to 100% or Actual Size.',
      },
    ],
  },

  '/tools/pan-card-photo-resizer': {
    badge: 'PAN NSDL / UTIITSL Preset',
    heading: 'Exact NSDL & UTIITSL PAN Card Pixel and DPI Rules Explained',
    subheading:
      'Why generic photo compressors fail PAN portal checks—and exact dimensions accepted cleanly.',
    sections: [
      {
        title: 'Protean (NSDL) vs UTIITSL Specifications',
        paragraphs: [
          'PAN application portals reject standard 35x45mm photos because they strictly validate exact pixel dimensions alongside DPI header metadata:',
        ],
        table: {
          headers: ['Portal Authority', 'Photo Dimensions / Limit', 'Signature Dimensions / Limit'],
          rows: [
            ['Protean (NSDL e-Gov)', '213 x 213 px @ 300 DPI (< 30 KB JPG)', '1023 x 680 px or 2x4.5cm @ 600 DPI (< 60 KB JPG)'],
            ['UTIITSL Portal', '213 x 213 px @ 300 DPI (< 30 KB JPG)', '400 x 200 px / ~600 DPI black ink (< 60 KB JPG)'],
          ],
        },
      },
      {
        title: 'DPI Metadata Injection Notice',
        paragraphs: [
          'HTML5 Canvas exports JPEGs at a default 96 DPI header unless patched. This tool injects genuine 300 DPI / 600 DPI JFIF APP0 density markers into the downloaded file header so portal validators accept it immediately.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why did my 213x213 photo still fail NSDL upload checks?',
        answer:
          'Inspect two subtle culprits: missing 300 DPI JFIF metadata inside standard paint/mobile crops, or file weight just over 30KB (aim for 15-26KB JPG).',
      },
      {
        question: 'Can I resize supporting PDF documents for PAN upload here too?',
        answer:
          'Use Compress PDF (set to 200KB or 300KB as required by your PAN form checklist) alongside 213x213 photo prep.',
      },
    ],
  },

  '/tools/online-signature-maker': {
    badge: 'Draw & Extract Ink',
    heading: 'Drawing Clean Digital Signatures & Extracting Ink From Paper Photos',
    subheading:
      'Create transparent PNG signatures for documents or clean white-paper JPG scans for portal forms.',
    sections: [
      {
        title: 'Two Outputs: Transparent Overlay vs Exam White-Paper Scan',
        paragraphs: [
          'Use Transparent PNG when signing Word documents, agreements, or invoices in Edit PDF so no white rectangle hides form lines. Choose White Background JPG sized between 10KB and 20KB when uploading directly to exam registration portals.',
        ],
        bullets: [
          'Smooth Bezier stroke sampling softens jagged trackpad or touchscreen movement.',
          'Background threshold cleanup lifts grey notebook shadows into solid #ffffff white.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I upload a transparent PNG signature to SSC/UPSC/IBPS portals?',
        answer:
          'No—exam portals strictly expect opaque white-background baseline `.jpg` images rather than transparent PNGs.',
      },
      {
        question: 'Are drawn signatures stored anywhere?',
        answer:
          'No. Vector canvas paths exist only inside your browser tab until refreshed or closed.',
      },
    ],
  },

  '/tools/html-to-pdf': {
    badge: 'Webpage & Code to PDF',
    heading: 'Converting Raw HTML Code or Public Webpage Snapshots Into PDFs',
    subheading:
      'Notes on raw HTML rendering locally versus public URL fetching limits.',
    sections: [
      {
        title: 'Local HTML Code vs URL Fetch Processing',
        paragraphs: [
          'Pasting raw HTML markup renders locally inside your browser tab without touching external servers. Fetching a live public webpage URL uses our lightweight stateless fetch proxy (`/api/fetch-url`) solely to retrieve public HTML when CORS prevents direct browser reads; private intranet URLs, paywalled sessions, or cookies are never accessible.',
        ],
        bullets: [
          'Use "Paste Raw HTML" for zero network requests on confidential email templates or invoices.',
          'Choose A4 or US Letter page proportions before printing or saving.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does fetching a logged-in dashboard URL fail?',
        answer:
          'The server fetch helper runs without your browser cookies or login tokens. Save the page locally as HTML from Chrome (Ctrl+S / Cmd+S) and paste raw HTML instead.',
      },
      {
        question: 'Does it preserve print CSS stylesheets?',
        answer:
          'Standard screen/print CSS blocks apply when rendering directly into paginated print frames.',
      },
    ],
  },
};

Object.assign(TOOL_DEEP_DIVES, HUB_AND_PRESET_DEEP_DIVES);
